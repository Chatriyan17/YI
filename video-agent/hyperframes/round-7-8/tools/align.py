#!/usr/bin/env python3
"""python3 tools/align.py : finds when every word of the script is spoken (free, offline; needs `pip install pocketsphinx numpy`).

Reads assets/voice/<who>.mp3|wav|m4a, one file per speaker with that speaker's lines in script order (or one file with
everybody's lines: assets/voice/all.*), and writes assets/voice/words.json: [word, start, end, beat] in recording seconds.
The beat is where the word hits the ear: its first vowel, not its first hiss. The words come from the script, never from a transcript."""
import glob, json, os, re, subprocess, sys
import numpy as np
from pocketsphinx import Decoder

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 16000
PHONES = {"pythons": "P AY TH AA N Z", "whiteboard": "W AY T B AO R D", "ri": "R IY", "chatriyan": "CH AE T R IY AH N", "whatsapp": "W AH T S AE P", "ai": "EY AY", "chatgpt": "CH AE T JH IY P IY T IY", "superpowers": "S UW P ER P AW ER Z",
          "uxplained": "Y UW EH K S P L EY N D", "swiggy": "S W IH G IY", "biryani": "B IH R Y AA N IY", "upi": "Y UW P IY AY", "customising": "K AH S T AH M AY Z IH NG", "abracadabra": "AE B R AH K AH D AE B R AH", "chatbot": "CH AE T B AA T",
          "powerpoint": "P AW ER P OY N T", "bubblegum": "B AH B AH L G AH M", "nielsen's": "N IY L S AH N Z", "undefeated": "AH N D IH F IY T IH D", "autos": "AO T OW Z", "colour": "K AH L ER", "unplug": "AH N P L AH G",
          "meows": "M IY AW Z", "sycophancy": "S IH K AH F AE N S IY", "psst": "P S T", "agentic": "EY JH EH N T IH K"}
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "- - twenty thirty forty fifty sixty seventy eighty ninety".split()


def two(n):
    return [ONES[n]] if n < 20 else [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])


def spoken(word):
    """how a written word is said: 2022 -> twenty twenty two, 1.1 -> one point one"""
    if "-" in word.strip("-"):
        return [p for q in word.split("-") if q for p in spoken(q)]
    w = re.sub(r"[^a-z0-9.']", "", word.lower().replace("’", "'")).strip(".")
    if re.fullmatch(r"(1[1-9]|20)\d\d", w):
        a, b = int(w[:2]), int(w[2:])
        return ["two", "thousand"] + (two(b) if b else []) if a == 20 and b < 10 else two(a) + (two(b) if b > 9 else ["oh", ONES[b]])
    if re.fullmatch(r"\d+(\.\d+)*", w):
        return [p for i, n in enumerate(w.split(".")) for p in (["point"] if i else []) + two(int(n))]
    return [w]


def pcm(path, af=None):
    cmd = ["ffmpeg", "-v", "error", "-i", path, *(["-af", af] if af else []), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.int16)


def decoder(words):
    d = Decoder(samprate=SR, bestpath=False)
    for w in {p for x in words for p in spoken(x)}:
        if w in PHONES:
            d.add_word(w if d.lookup_word(w) is None else w + "(9)", PHONES[w], True)
        elif d.lookup_word(w) is None:
            sys.exit(f'"{w}" is not in the dictionary: add how it sounds to PHONES in tools/align.py')
    return d


def force(d, a, words):
    """[start, end) of every word in 10 ms steps, or None"""
    said, back = [], []
    for i, w in enumerate(words):
        for p in spoken(w):
            said.append(p); back.append(i)
    d.set_align_text(" ".join(said)); d.start_utt(); d.process_raw(a.tobytes(), full_utt=True); d.end_utt()
    got = [s for s in d.seg() or [] if not s.word.startswith(("<", "[", "("))]
    if len(got) != len(said): return None
    out = [[10**9, 0] for _ in words]
    for s, i in zip(got, back):
        out[i] = [min(out[i][0], s.start_frame), max(out[i][1], s.end_frame + 1)]
    return out


def align(path, lines):
    a = pcm(path); words = [w for l in lines for w in l]
    f = a[: len(a) // 160 * 160].reshape(-1, 160).astype(float)
    db = 20 * np.log10(np.sqrt((f**2).mean(1)) / 32768 + 1e-6)
    on = db > np.percentile(db, 95) - 38  # is there any sound at all, in 10 ms steps
    d = decoder(words); rough = force(d, a, words)
    if not rough: sys.exit(f"{path}: not every word was found. Are all lines there, in script order?")
    # cut the recording in the longest silence between one line and the next, then align each line on its own
    cuts, k = [0], 0
    for l in lines[:-1]:
        k += len(l); lo, hi = rough[k - 1][0] + 5, rough[k + 1][0] if k + 1 < len(rough) and len(l) else rough[k][1]
        best, i = (0, (lo + hi) // 2), lo
        while i < hi:
            j = i
            while j < hi and not on[j]: j += 1
            if j - i > best[0]: best = (j - i, (i + j) // 2)
            i = j + 1
        cuts.append(best[1])
    cuts.append(len(on)); out = []
    for n, l in enumerate(lines):
        o = cuts[n]; got = force(d, a[o * 160:cuts[n + 1] * 160], l)
        if not got: sys.exit(f'{path}: could not find "{" ".join(l)}"')
        for w, (s, e) in zip(l, got):
            s += o; e = min(e + o, cuts[n + 1])
            i = s  # what comes before a real silence is the tail of the word before
            while i < e:
                j = i
                while j < e and not on[j]: j += 1
                if j - i >= 12 and e - j >= 5:
                    if out and i > s: out[-1][2] = i
                    s = j
                i = max(j, i) + 1
            while s < e - 4 and not on[s]: s += 1
            while e > s + 4 and not on[e - 1]: e -= 1
            out.append([w, s, e, n])
    # the ear's beat: the first steep rise of the voice band inside the word
    band = pcm(path, "highpass=f=250,lowpass=f=2600").astype(float); win = np.hanning(7) / np.hanning(7).sum()
    env = np.convolve(np.sqrt((band[: len(band) // 160 * 160].reshape(-1, 160) ** 2).mean(1)), win, "same"); res = []
    for i, (w, s, e, n) in enumerate(out):
        lim = min(out[i + 1][1] if i + 1 < len(out) else len(on), cuts[n + 1])
        while e < lim and on[min(e, len(on) - 1)]: e += 1  # the sound carries on until the next word or silence
        hi = min(e, s + 28); rise = env[s + 1:hi + 1] - env[max(s - 1, 0):hi - 1] if s else env[1:hi + 1] - env[0:hi]
        rise = rise[: hi - s]; peak = env[s:hi].max()
        k = next((i for i, x in enumerate(rise) if x >= 0.6 * rise.max() and env[min(s + i + 2, len(env) - 1)] > 0.25 * peak), 0)
        res.append([w, round(s / 100, 2), round(e / 100, 2), round((s + k) / 100, 2)])
    return res


js = "import('./src/script.js').then(m=>console.log(JSON.stringify(m.LINES.map(l=>[l[1],l[2].replace(/\\|/g,' ').trim().split(/\\s+/)]))))"
lines = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
find = lambda who: next(iter(sorted(glob.glob(f"{ROOT}/assets/voice/{who}.*") , key=lambda p: not p.endswith((".wav", ".flac", ".m4a", ".mp3")))), None)
result, everyone = {}, find("all")
for who in ["all"] if everyone else dict.fromkeys(w for w, _ in lines):
    path = everyone or find(who)
    if not path: sys.exit(f"no recording for {who}: put it in assets/voice/{who}.mp3")
    result[who] = {"file": os.path.basename(path), "words": align(path, [t for w, t in lines if who in (w, "all")])}
    print(f"{who}: {len(result[who]['words'])} words in {os.path.basename(path)}")
with open(f"{ROOT}/assets/voice/words.json", "w") as f:
    f.write("{\n" + ",\n".join(f' {json.dumps(k)}: {{"file": {json.dumps(v["file"])}, "words": [\n' + ",\n".join("  " + json.dumps(w, ensure_ascii=False) for w in v["words"]) + "\n ]}" for k, v in result.items()) + "\n}\n")
