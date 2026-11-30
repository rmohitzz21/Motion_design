import os, subprocess, whisper, numpy as np, soundfile as sf
os.chdir(os.path.dirname(__file__))
ff = r"C:\Users\Survey Pacific\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.0.2-full_build\bin\ffmpeg.exe"
wav = os.path.join(os.environ.get('TEMP', '.'), 'hanuman_vo.wav')
subprocess.run([ff, '-v', 'error', '-y', '-i', 'vo.m4a', '-ac', '1', '-ar', '16000', wav], check=True)
y, sr = sf.read(wav, dtype='float32')
if y.ndim > 1:
    y = y.mean(axis=1)
m = whisper.load_model('small')
r = m.transcribe(y, language='hi', verbose=True, word_timestamps=False)
out = os.path.join('..', 'output', 'hanuman_ramayan_vo_transcript.txt')
with open(out, 'w', encoding='utf-8') as f:
    f.write(r['text'].strip() + '\n\n')
    for s in r['segments']:
        f.write(f"{s['start']:7.2f}-{s['end']:7.2f} {s['text'].strip()}\n")
print('SEGMENTS', len(r['segments']))
print(r['text'])
