# usage: python transcribe_sherpa.py <wav16k> <out.txt> "<boundaries seconds>"
import os, sys, sherpa_onnx, soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)))
wav, out, bounds = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3].split()]
y, sr = sf.read(wav, dtype='float32')
if y.ndim > 1:
    y = y.mean(axis=1)
d = os.path.join('..', 'tools', 'sherpa-onnx-whisper-small') + os.sep
rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=d + 'small-encoder.int8.onnx', decoder=d + 'small-decoder.int8.onnx', tokens=d + 'small-tokens.txt',
    language='hi', task='transcribe', num_threads=4, tail_paddings=800)
lines = []
for a, b in zip(bounds[:-1], bounds[1:]):
    pieces, t = [], a
    while t < b - 0.1:
        e = min(t + 8.0, b)
        s = rec.create_stream()
        s.set_option('max_tokens_per_second', '30')
        s.accept_waveform(sr, y[int(t * sr):int(e * sr)])
        rec.decode_stream(s)
        pieces.append(s.result.text.strip())
        t = e
    line = f'{a:7.2f}-{b:7.2f} {" ".join(pieces)}'
    print(line, flush=True)
    lines.append(line)
with open(out, 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines) + '\n')
print('DONE', flush=True)
