import sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K=Kokoro('tts/kokoro.onnx','tts/voices.bin')
S=["Let me show you how to receive and open your personalized health report.",
"NCMA stands for Neuro Cardio Metabolic Assessment. It helps you understand your heart, brain, and metabolic health risks.",
"Your report also includes personalized recommendations to help you take the next steps towards better health.",
"Once your assessment is completed, the software automatically sends your NCMA report through WhatsApp or email.",
"Check the WhatsApp number or email address you provided during registration for the message containing your report.",
"Open the message, then tap the report attachment or link to view your personalized health report.",
"You can download and save your report to read later.",
"The software also sends your report to your doctor.",
"If you haven't received your report, or need help opening it, please contact our team."]
for i,t in enumerate(S):
    x,r=K.create(t,voice=sys.argv[1],speed=1.0,lang='en-us');sf.write(f'w/r{i}.wav',x,r);print(i,round(len(x)/r,2))
