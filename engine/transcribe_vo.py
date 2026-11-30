import whisper, os
os.chdir(os.path.dirname(__file__))
src = 'vo.m4a' if os.path.exists('vo.m4a') else 'vo.mp3'
m = whisper.load_model('small')
r = m.transcribe(src, language='hi', verbose=False)
out = os.path.join('..', 'output', 'shivling_vo_transcript.txt')
with open(out, 'w', encoding='utf-8') as f:
    f.write(r['text'].strip() + '\n\n')
    for s in r['segments']:
        f.write(f"{s['start']:7.2f}-{s['end']:7.2f} {s['text'].strip()}\n")
print('end', r['segments'][-1]['end'] if r['segments'] else 0)
print(r['text'][:600])
