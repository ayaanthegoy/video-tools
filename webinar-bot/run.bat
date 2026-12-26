@echo off
rem Records the Decentralized Masters webinar, then transcribes it.
cd /d C:\Users\ayaan\tools
set "URL=https://joinevent.link/acfIuPWPJOgDDtE/mY-DnOxEOJH0WBGFRfHvMg"
set "OUT=C:\Users\ayaan\tools\webinar-bot\recording"
whisper-env\Scripts\python.exe webinar-bot\webinar_bot.py "%URL%" "%OUT%" 180 >> "%OUT%-console.txt" 2>&1
whisper-env\Scripts\python.exe transcribe.py "%OUT%\audio.wav" > "%OUT%\transcript.txt" 2>&1
echo finished %date% %time% >> "%OUT%\log.txt"
