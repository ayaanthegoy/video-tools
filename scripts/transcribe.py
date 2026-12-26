"""Transcribe the speech in video/audio files with faster-whisper.

Usage: python transcribe.py <file-or-folder> [more ...]
Audio is decoded with ffmpeg (not PyAV, which has a version clash).
"""
import glob
import os
import subprocess
import sys

import numpy as np
from faster_whisper import WhisperModel

FFMPEG = glob.glob(os.path.expandvars(
    r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\ffmpeg-*\bin\ffmpeg.exe"))[0]
EXTS = {".mp4", ".mov", ".m4v", ".mkv", ".avi", ".3gp", ".webm", ".wav", ".mp3", ".m4a"}


def load_audio(path):
    out = subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-i", path,
         "-f", "s16le", "-ac", "1", "-ar", "16000", "-"],
        capture_output=True, check=True).stdout
    return np.frombuffer(out, np.int16).astype(np.float32) / 32768.0


def files(args):
    for a in args:
        if os.path.isdir(a):
            for f in sorted(os.listdir(a)):
                if os.path.splitext(f)[1].lower() in EXTS:
                    yield os.path.join(a, f)
        else:
            yield a


def main():
    model = WhisperModel("small.en", device="cpu", compute_type="int8")
    for path in files(sys.argv[1:]):
        try:
            audio = load_audio(path)
        except subprocess.CalledProcessError:
            print(f"### {os.path.basename(path)}\n  (no audio)\n")
            continue
        segs, info = model.transcribe(audio, vad_filter=True)
        print(f"### {os.path.basename(path)}  ({info.duration:.1f}s)")
        any_seg = False
        for s in segs:
            any_seg = True
            print(f"  [{s.start:5.1f}-{s.end:5.1f}] {s.text.strip()}")
        if not any_seg:
            print("  (no speech)")
        print(flush=True)


if __name__ == "__main__":
    main()
