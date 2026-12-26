"""Join a Zoom webinar in Edge, record its audio, screenshot the slides.

Usage: python webinar_bot.py <zoom-url> <out-dir> [max-minutes] [--test]

- Opens the Zoom web client in Edge (installed Edge via Playwright, own profile).
- Clicks through the usual join prompts (Join, Agree, Join Audio by Computer).
- Records system audio (WASAPI loopback) to audio.wav.
- Screenshots the page every 15 s, keeping only frames that changed.
- Keeps Windows awake while it runs.
- Stops at max-minutes, when the page says the webinar ended, or after
  15 minutes of silence once 45 minutes have passed.
"""
import ctypes
import datetime as dt
import os
import re
import sys
import threading
import time
import wave
from io import BytesIO

import numpy as np
import soundcard as sc
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

URL = sys.argv[1]
OUT = sys.argv[2]
MAX_MIN = float(sys.argv[3]) if len(sys.argv) > 3 and not sys.argv[3].startswith("--") else 180
TEST = "--test" in sys.argv
os.makedirs(os.path.join(OUT, "shots"), exist_ok=True)
LOG = open(os.path.join(OUT, "log.txt"), "a", encoding="utf-8")
stop = threading.Event()
last_sound = [time.time()]
START = time.time()


def log(msg):
    line = f"{dt.datetime.now():%H:%M:%S} {msg}"
    print(line, flush=True)
    LOG.write(line + "\n")
    LOG.flush()


def keep_awake():
    # ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000 | 0x1 | 0x2)


def to_join_url(url):
    """zoom.us/w/<id>?tk=..  ->  zoom.us/wc/join/<id>?tk=..  (browser client)."""
    m = re.match(r"(https://[^/]+)/w/(\d+)\?(.*)", url)
    return f"{m.group(1)}/wc/join/{m.group(2)}?{m.group(3)}" if m else url


def record_audio():
    rate = 16000
    spk = sc.default_speaker()
    mic = sc.get_microphone(id=str(spk.name), include_loopback=True)
    log(f"audio: loopback from '{spk.name}'")
    with wave.open(os.path.join(OUT, "audio.wav"), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        with mic.recorder(samplerate=rate, channels=1) as rec:
            while not stop.is_set():
                data = rec.record(numframes=rate)  # 1 s
                mono = data[:, 0] if data.ndim > 1 else data
                if np.abs(mono).max() > 0.01:
                    last_sound[0] = time.time()
                wf.writeframes((np.clip(mono, -1, 1) * 32767).astype(np.int16).tobytes())


CLICK_TEXTS = ["Join from your browser", "join from your browser", "I Agree", "Agree",
               "Accept Cookies", "Accept", "Join Audio by Computer", "Join Audio",
               "Join Webinar", "Join"]


def click_prompts(page):
    for frame in page.frames:
        for t in CLICK_TEXTS:
            try:
                loc = frame.get_by_role("button", name=t, exact=False)
                if loc.count() and loc.first.is_visible():
                    loc.first.click(timeout=2000)
                    log(f"clicked '{t}'")
                    time.sleep(2)
            except Exception:
                pass


def page_text(page):
    try:
        return page.inner_text("body", timeout=3000).lower()
    except Exception:
        return ""


def main():
    keep_awake()
    log(f"start; max {MAX_MIN} min; url {URL[:60]}...")
    threading.Thread(target=record_audio, daemon=True).start()
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(
            os.path.join(OUT, "edge-profile"), channel="msedge", headless=False,
            no_viewport=True,
            args=["--start-maximized", "--autoplay-policy=no-user-gesture-required",
                  "--use-fake-ui-for-media-stream"],
            permissions=[])
        page = ctx.pages[0] if ctx.pages else ctx.new_page()
        page.goto(URL, wait_until="domcontentloaded", timeout=60000)  # follows redirect
        time.sleep(3)
        log(f"landed on {page.url[:80]}")
        if to_join_url(page.url) != page.url:
            page.goto(to_join_url(page.url), wait_until="domcontentloaded", timeout=60000)
            log(f"switched to browser client {page.url[:80]}")
        prev, n, last_click = None, 0, 0
        while True:
            keep_awake()
            mins = (time.time() - START) / 60
            if time.time() - last_click > 20 and mins < 40:
                click_prompts(page)
                last_click = time.time()
            try:
                img = Image.open(BytesIO(page.screenshot(timeout=15000)))
                small = img.convert("L").resize((160, 90))
                if prev is None or np.asarray(ImageChops.difference(small, prev)).mean() > 4:
                    n += 1
                    img.save(os.path.join(OUT, "shots", f"{n:03d}_{mins:05.1f}min.png"))
                    prev = small
            except Exception as e:
                log(f"screenshot failed: {e}")
            text = page_text(page)
            if any(s in text for s in ["webinar has ended", "meeting has ended",
                                       "this webinar has been ended", "ended by host"]):
                log("page says webinar ended")
                break
            if mins > MAX_MIN:
                log("max time reached")
                break
            if mins > 45 and time.time() - last_sound[0] > 15 * 60:
                log("15 min of silence, stopping")
                break
            if TEST and mins > 1.5:
                break
            time.sleep(15)
        stop.set()
        time.sleep(2)
        ctx.close()
    log(f"done; {n} screenshots kept")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        log(f"FATAL: {e!r}")
        stop.set()
        raise
