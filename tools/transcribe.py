# Phrase-by-phrase Hindi transcription for scene timing.
# pip install sherpa-onnx soundfile ; download sherpa-onnx-whisper-small from the k2-fsa/sherpa-onnx GitHub releases (asr-models).
# usage: python3 tools/transcribe.py vo.mp3 "0 4.9 15.2 ..."   (boundaries from: ffmpeg -i vo.mp3 -af silencedetect=n=-38dB:d=0.45 -f null -)
import os, sys, subprocess, tempfile, sherpa_onnx, soundfile as sf
wav = os.path.join(tempfile.gettempdir(), '_vo.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-ac', '1', '-ar', '16000', wav], check=True)
d = 'sherpa-onnx-whisper-small/'
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d + 'small-encoder.int8.onnx', decoder=d + 'small-decoder.int8.onnx', tokens=d + 'small-tokens.txt', language='hi', task='transcribe', num_threads=2, tail_paddings=2000)
y, sr = sf.read(wav); b = [float(x) for x in sys.argv[2].split()]
for a, c in zip(b[:-1], b[1:]):
    s = rec.create_stream(); s.accept_waveform(sr, y[int(a * sr):int(c * sr)]); rec.decode_stream(s); print(f'{a:6.2f}-{c:6.2f} {s.result.text}')
