# Video tools

Scripts used to make and edit videos.

| Path | What it does |
|---|---|
| `report-edit/` | A motion-graphics video built in HTML and GSAP (`index.html`, `scenes.js`, `src/`), rendered frame by frame in Edge with Playwright (`render.py`), and mixed with voice and music (`mix.py`). Voice, music, the text-to-speech model and `report.png` (a sample health report stitched from the source video by `src/stitch.py`) are not included; see `report-edit/CREDITS.md` for the fonts, emoji and GSAP licences. |
| `webinar-bot/` | `webinar_bot.py` joins a Zoom webinar in Edge, records its audio and screenshots the slides when they change. |
| `ncma-rebrand/rebrand.py` | Rebrands a video by drawing new text and graphics over frames (OpenCV and ffmpeg). |
| `scripts/transcribe.py` | Transcribes video or audio with faster-whisper. |
| `scripts/roughcut.sh` | Assembles a rough cut from clips with ffmpeg. |
| `scripts/lowprio.ps1` | Runs a command at low CPU priority on Windows. |

Needs Python 3, ffmpeg and (for rendering) Playwright with Microsoft Edge. Some scripts contain Windows paths from the
machine they were written on; change them before running.

---
MIT licence (see `LICENSE`); bundled third-party libraries keep their own licences.
