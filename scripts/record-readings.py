"""Records what the app reads aloud, once, with an open synthetic voice. Nothing is called when someone listens.

This is a tool for whoever looks after the app. It is not part of the build, and the app never needs it.

    node scripts/list-readings.mjs readings.json
    python scripts/record-readings.py readings.json MODEL_FOLDER OUT_FOLDER [--groups daily,kids] [--workers 4]

It writes OUT_FOLDER/<voice>/<name>.mp3 and skips what is already there, so it can be stopped and
started again. A reading whose words change gets a new name, and only that one is recorded again.

The voice is Kokoro-82M (Apache-2.0, https://huggingface.co/hexgrad/Kokoro-82M). MODEL_FOLDER holds
onnx/model.onnx, tokenizer.json, voices/am_michael.bin, and voices/af_heart.bin from
https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX.
Needs: pip install misaki==0.7.4 num2words spacy phonemizer-fork onnxruntime espeakng-loader lameenc numpy, and spaCy's
en_core_web_sm. Recorded with Python 3.13.
"""
import argparse
import json
import multiprocessing
import os
import re

VOICES = {'michael': 'am_michael', 'heart': 'af_heart'}
SPEED = 0.92
RATE = 24000
KBPS = 48
LONGEST_BREATH = 300

# Words that the voice would otherwise get wrong, in misaki's phonetic alphabet. Found by comparing
# misaki with espeak for every word in the readings, and by listening back with a speech recogniser.
SAY = {
    # Names
    'Absalom': 'ˈæbsələm', 'Amalek': 'ˈæməlˌɛk', 'Colossians': 'kəlˈɑʃənz', 'Ebenezer': 'ˌɛbənˈizəɹ',
    'Ephraim': 'ˈifɹiəm', 'Gethsemane': 'ɡɛθsˈɛməni', 'Immanuel': 'ɪmˈænjuəl', 'Jeshurun': 'ʤˈɛʃəɹən',
    'Job': 'ʤˈOb', 'Laodicea': 'lAˌɑdəsˈiə', 'Lazarus': 'lˈæzəɹəs', 'Midianites': 'mˈɪdiənˌIts',
    'Rabboni': 'ɹəbˈOnI', 'Roi': 'ɹOˈi', 'Silas': 'sˈIləs', 'Sira': 'sˈIɹə', 'Sirach': 'sˈIɹæk',
    'Thessalonica': 'θˌɛsələnˈIkə', 'Zacchaeus': 'zækˈiəs', 'Zerubbabel': 'zəɹˈʌbəbᵊl',
    # Everyday words
    'Blessed': 'blˈɛsəd', 'beloved': 'bəlˈʌvəd', 'bow': 'bˈW', 'bowed': 'bˈWd', 'breathed': 'bɹˈiðd',
    'calm': 'kˈɑm', 'calms': 'kˈɑmz', 'conjure': 'kˈɑnʤəɹ', 'content': 'kəntˈɛnt', 'defect': 'dˈifɛkt',
    'drawing': 'dɹˈɔɪŋ', 'houses': 'hˈWzᵻz', 'imagines': 'ɪmˈæʤənz', 'mercies': 'mˈɜɹsiz', 'palm': 'pˈɑm',
    'palms': 'pˈɑmz', 'poorest': 'pˈʊɹəst', 'produce': 'pɹədˈus', 'psalm': 'sˈɑm', 'psalmist': 'sˈɑmɪst', 'psalms': 'sˈɑmz',
    'skies': 'skˈIz', 'wormwood': 'wˈɜɹmwˌʊd', 'wound': 'wˈund',
    # Greek and Hebrew
    'agape': 'əɡˈɑpA', 'ahavat': 'ˌɑhɑvˈɑt', 'anatole': 'ˌænətOlˈA', 'eimi': 'Amˈi', 'ekbasis': 'ˈɛkbəsɪs',
    'elenchos': 'ɛlˈɛŋkOs', 'elpida': 'ɛlpˈidə', 'emet': 'ɛmˈɛt', 'episkenoo': 'ˌɛpɪskənˈO', 'heleq': 'hˈɛlɛk',
    'hesed': 'hˈɛsɛd', 'hymon': 'humˈOn', 'hypomone': 'hˌupOmOnˈA', 'kaine': 'kInˈA', 'katartizo': 'kˌætɑɹtˈizO',
    'ktisis': 'kətˈɪsɪs', 'ner': 'nˈɛɹ', 'noam': 'nˈOəm', 'olam': 'Olˈɑm', 'parrhesia': 'pˌæɹəsˈiə',
    'pistos': 'pɪstˈOs', 'poiema': 'pˈOiəmə', 'shuvah': 'ʃuvˈɑ', 'theos': 'θɛˈOs', 'zosan': 'zˈOsən',
}
# The same word said two ways, where the sentence decides and the voice decides wrongly.
SAY_HERE = [
    (r'\bpress close\b', 'press [close](/klˈOs/)'), (r'\band used to set\b', 'and [used](/jˈuzd/) to set'),
    (r'^Live today not\b', '[Live](/lˈɪv/) today not'), (r'\ba little while, perfect,', 'a little while, [perfect](/pəɹfˈɛkt/),'),
    (r'\bprayed or read or\b', 'prayed or [read](/ɹˈɛd/) or'), (r'\byou read (this|today)\b', r'you [read](/ɹˈid/) \1'),
]


def spoken(words):
    """The words with a pronunciation written in wherever one is needed."""
    for pattern, said in SAY_HERE:
        words = re.sub(pattern, said, words)

    def mark(match):
        word, owner = match[1], match[2]
        said = SAY.get(word) or SAY.get(word.lower())
        if said and owner:
            said += 's' if said[-1] in 'ptkfθ' else 'ᵻz' if said[-1] in 'szʃʒʧʤ' else 'z'
        return f'[{match[0]}](/{said}/)' if said else match[0]

    # What stands in brackets already has its pronunciation.
    return ''.join(part if part.startswith('[') else re.sub(r"([A-Za-z]+)(['\u2019]s\b)?", mark, part) for part in re.split(r'(\[[^]]*\]\([^)]*\))', words))


class Voice:
    """Turns words into sound. One is made in each worker, because the model cannot be shared."""

    def __init__(self, folder):
        import espeakng_loader
        import onnxruntime
        from phonemizer.backend.espeak.wrapper import EspeakWrapper
        EspeakWrapper.set_library(espeakng_loader.get_library_path())
        EspeakWrapper.data_path = espeakng_loader.get_data_path()
        from misaki import en, espeak
        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = 1
        self.model = onnxruntime.InferenceSession(f'{folder}/onnx/model.onnx', options, providers=['CPUExecutionProvider'])
        with open(f'{folder}/tokenizer.json', encoding='utf-8') as file:
            self.symbols = json.load(file)['model']['vocab']
        self.phonetic = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
        self.folder = folder
        self.styles = {}

    def say(self, words, voice):
        import numpy as np
        if voice not in self.styles:
            self.styles[voice] = np.fromfile(f'{self.folder}/voices/{voice}.bin', dtype=np.float32).reshape(-1, 1, 256)
        sounds, _ = self.phonetic(spoken(words))
        ids = [self.symbols[s] for s in sounds if s in self.symbols]
        if not 0 < len(ids) <= 508:
            raise ValueError(f'{len(ids)} sounds in: {words}')
        audio = self.model.run(None, {
            'input_ids': np.array([[0, *ids, 0]], dtype=np.int64),
            'style': self.styles[voice][len(ids)],
            'speed': np.array([SPEED], dtype=np.float32),
        })[0].reshape(-1).astype(np.float32)
        heard = np.where(np.abs(audio) > 0.01)[0]
        return audio[max(0, heard[0] - 600):heard[-1] + 1800]


def breaths(sentences):
    """Short sentences are read together, so that the voice carries on through a thought."""
    joined = []
    for sentence in sentences:
        # An excerpt can end without a full stop. The voice should still come to rest.
        text = sentence if re.search(r'[.!?,;:]$', sentence) else f'{sentence}.'
        if joined and len(joined[-1]) + len(text) < LONGEST_BREATH:
            joined[-1] += f' {text}'
        else:
            joined.append(text)
    return joined


def record(reading, voice, engine):
    import lameenc
    import numpy as np
    sound = []
    for thought in reading['sections']:
        for words in breaths(thought):
            sound += [engine.say(words, voice), np.zeros(int(RATE * 0.32), np.float32)]
        sound.append(np.zeros(int(RATE * 0.65), np.float32))
    audio = np.concatenate(sound)
    audio *= 0.89 / np.abs(audio).max()
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(KBPS)
    encoder.set_in_sample_rate(RATE)
    encoder.set_channels(1)
    encoder.set_quality(2)
    encoder.silence()
    return encoder.encode((audio * 32767).astype(np.int16).tobytes()) + encoder.flush(), len(audio) / RATE


engine = None


def start(folder):
    global engine
    engine = Voice(folder)


def work(job):
    reading, name, out = job
    path = f"{out}/{name}/{reading['name']}.mp3"
    mp3, seconds = record(reading, VOICES[name], engine)
    with open(f'{path}.part', 'wb') as file:
        file.write(mp3)
    os.replace(f'{path}.part', path)
    return seconds


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('readings')
    parser.add_argument('models')
    parser.add_argument('out')
    parser.add_argument('--groups', default='daily,kids,sermons')
    parser.add_argument('--workers', type=int, default=os.cpu_count())
    args = parser.parse_args()
    with open(args.readings, encoding='utf-8') as file:
        readings = json.load(file)
    jobs = []
    for name in VOICES:
        os.makedirs(f'{args.out}/{name}', exist_ok=True)
    for group in args.groups.split(','):
        for reading in readings:
            for name in VOICES:
                if reading['group'] == group and not os.path.exists(f"{args.out}/{name}/{reading['name']}.mp3"):
                    jobs.append((reading, name, args.out))
    print(f'{len(jobs)} to record', flush=True)
    total = 0
    with multiprocessing.get_context('spawn').Pool(args.workers, start, (args.models,)) as pool:
        for done, seconds in enumerate(pool.imap_unordered(work, jobs), 1):
            total += seconds
            if done % 25 == 0 or done == len(jobs):
                print(f'{done} of {len(jobs)}, {total / 60:.0f} minutes of sound', flush=True)


if __name__ == '__main__':
    main()
