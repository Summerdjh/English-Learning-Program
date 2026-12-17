"""Render each lesson's English examples with Kokoro, then encode a local MP3."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
from types import SimpleNamespace

import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro
from misaki.espeak import EspeakFallback

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / 'src/static/voice'
MANIFEST = Path(__file__).with_name('manifest.json')
CUES = ROOT / 'src/data/dialogue-cues.json'
RATE = 24000
BITRATES = {'life': 32, 'cet': 32, 'global': 32, 'daily': 32}
MODEL = 'kokoro-v1.0.int8.onnx'
VOICES = 'voices-v1.0.bin'


def lessons(track):
    # Read course modules directly so the spoken text stays in sync.
    if track == 'daily':
        script = "import quotes from './src/data/daily.js'; console.log(JSON.stringify(quotes))"
        data = subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=ROOT)
        for index, (english, _) in enumerate(json.loads(data), 1):
            yield f'daily-{index}', [english]
        return
    script = f"""
        import weeks from './src/data/{track}.js'
        console.log(JSON.stringify(weeks.map(week =>
          week.lessons.map(lesson => lesson.examples.map(([english]) => english))
        )))
    """
    data = subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=ROOT)
    for week_num, week in enumerate(json.loads(data), 1):
        for lesson_num, lines in enumerate(week, 1):
            yield f'{track}-{week_num}-{lesson_num}', lines


def normalize(text):
    text = text.replace('’', "'")
    text = text.replace('Lin Wei', 'Lin Way').replace('SIM card', 'sim card')
    for number, words in {'204': 'two oh four', '302': 'three oh two', '305': 'three oh five'}.items():
        text = text.replace('Room ' + number, 'Room ' + words)
    text = text.replace('2015 and 2020', 'twenty fifteen and twenty twenty')
    return text.replace('in 2019', 'in twenty nineteen')


def render(tts, pronounce, cache, lines, track):
    parts = [np.zeros(int(RATE * .1), dtype='float32')]
    cues = []
    for index, line in enumerate(lines):
        start = sum(map(len, parts)) / RATE
        # The everyday English examples are dialogues between two people.
        reply = index % 2 or (lines[0] == "How's the report going?" and index > 0)
        dialogue = track == 'life' or lines[0].startswith((
            'Is the study group still meeting', 'Would you mind moving your bag',
            'I tried to register for the workshop'
        ))
        voice = 'am_michael' if dialogue and reply else 'af_heart'
        speed = .92 if track == 'life' else .98
        # In the spelling exercise leave a gap between individual letters.
        spelling = line.endswith('L, I, N.')
        text = normalize(line.removesuffix('L, I, N.').strip())
        phonemes = pronounce(SimpleNamespace(text=text))[0] if text else ''
        # Context-sensitive words and contrasts taught in the lessons.
        phonemes = phonemes.replace('ɛkskjˈus m', 'ɪkskjˈuz m').replace('ɹˈɛbʊk', 'ɹibˈʊk')
        phonemes = phonemes.replace('fˈɪftin', 'fɪftˈin')
        if 'simply reread their notes' in line:
            phonemes = phonemes.replace('ɹᵻɹˈid', 'ɹiɹˈɛd')
        chunks = [phonemes] if phonemes else []
        if spelling:
            chunks.extend(['ˈɛl.', 'ˈI.', 'ˈɛn.'])
        for i, phonemes in enumerate(chunks):
            if i:
                parts.append(np.zeros(int(RATE * .2), dtype='float32'))
            digest = hashlib.sha256(f'{MODEL}/{voice}/{speed}/{phonemes}'.encode()).hexdigest()
            file = cache / f'{digest}.npy'
            if not file.exists():
                audio, rate = tts.create(phonemes, voice=voice, speed=speed, is_phonemes=True)
                if rate != RATE or len(audio) < RATE * .2 or not np.isfinite(audio).all() or np.max(abs(audio)) < .001:
                    raise ValueError(f'Invalid speech for {line!r}')
                np.save(file, audio)
            audio = np.load(file, allow_pickle=False)
            parts.append(audio * (.84 / np.max(abs(audio))))
        # Leave room for MP3 encoder delay and the playback time-update interval.
        end = sum(map(len, parts)) / RATE
        cues.append([round(max(0, start - .1), 3), round(end + .09, 3)])
        pause = .48 if index + 1 < len(lines) else .15
        parts.append(np.zeros(int(RATE * pause), dtype='float32'))
    return np.concatenate(parts), cues


def encode(samples, bitrate):
    return subprocess.check_output([
        'ffmpeg', '-nostdin', '-loglevel', 'error', '-f', 'f32le', '-ar', str(RATE),
        '-ac', '1', '-i', 'pipe:0', '-c:a', 'libmp3lame', '-b:a', f'{bitrate}k',
        '-write_xing', '0', '-map_metadata', '-1', '-f', 'mp3', 'pipe:1'
    ], input=samples.astype('<f4').tobytes())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('model_dir', type=Path, help='Directory with ONNX model and voice files')
    parser.add_argument('--track', choices=list(BITRATES), action='append')
    args = parser.parse_args()
    cache = args.model_dir / 'cache'
    cache.mkdir(exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 2
    opts.inter_op_num_threads = 1
    session = ort.InferenceSession(str(args.model_dir / MODEL), sess_options=opts,
                                   providers=['CPUExecutionProvider'])
    tts = Kokoro.from_session(session, str(args.model_dir / VOICES))
    pronounce = EspeakFallback(british=False)
    manifest = json.loads(MANIFEST.read_text('utf8')) if MANIFEST.exists() else {}
    for track in args.track or BITRATES:
        manifest = {k: v for k, v in manifest.items() if not k.startswith(track + '-')}
        dialogue_cues = {}
        size = 0
        for name, lines in lessons(track):
            speech, cues = render(tts, pronounce, cache, lines, track)
            if track == 'life':
                dialogue_cues[name] = cues
            mp3 = encode(speech, BITRATES[track])
            dest = OUTPUT / (name + '.mp3')
            if not dest.exists() or dest.read_bytes() != mp3:
                dest.write_bytes(mp3)
            source = json.dumps(lines, ensure_ascii=False, separators=(',', ':')).encode()
            manifest[dest.name] = hashlib.sha256(source + b'\0' + mp3).hexdigest()
            size += len(mp3)
            print(f'{name}  {len(speech) / RATE:.2f}s   {len(mp3)} bytes', flush=True)
        if dialogue_cues:
            CUES.write_text(json.dumps(dialogue_cues, sort_keys=True) + '\n', 'utf8')
        MANIFEST.write_text(json.dumps(manifest, indent=2, sort_keys=True) + '\n', 'utf8')
        print(f'{track} total  {size} bytes', flush=True)


if __name__ == '__main__':
    main()
