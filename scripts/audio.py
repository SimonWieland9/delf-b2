"""Erzeugt die Audiodateien der Plattform mit offenen Sprachmodellen.

Aufruf: python scripts/audio.py liste.json modellordner
Im Modellordner liegen die Sprachmodelle aus den sherpa-onnx-Releases (Tag tts-models):
kokoro-multi-lang-v1_0, vits-piper-fr_FR-upmc-medium und sherpa-onnx-supertonic-3-tts-int8-2026-05-11. Benötigt sherpa-onnx 1.x, numpy und ffmpeg.
Vorhandene Dateien bleiben unverändert, nicht mehr gebrauchte werden gelöscht.
"""

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx

entries = json.loads(Path(sys.argv[1]).read_text())
models = Path(sys.argv[2])
target = Path(__file__).parent.parent / "public" / "audio"
manifest = Path(__file__).parent.parent / "src" / "content" / "audio.json"


def kokoro():
    folder = models / "kokoro-multi-lang-v1_0"
    config = sherpa_onnx.OfflineTtsKokoroModelConfig(
        model=str(folder / "model.onnx"),
        voices=str(folder / "voices.bin"),
        tokens=str(folder / "tokens.txt"),
        data_dir=str(folder / "espeak-ng-data"),
        lang="fr",
    )
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=config, num_threads=4)))


def piper():
    folder = models / "vits-piper-fr_FR-upmc-medium"
    config = sherpa_onnx.OfflineTtsVitsModelConfig(
        model=str(next(folder.glob("*.onnx"))),
        tokens=str(folder / "tokens.txt"),
        data_dir=str(folder / "espeak-ng-data"),
    )
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=config, num_threads=4)))


def supertonic():
    folder = models / "sherpa-onnx-supertonic-3-tts-int8-2026-05-11"
    config = sherpa_onnx.OfflineTtsSupertonicModelConfig(
        duration_predictor=str(folder / "duration_predictor.int8.onnx"),
        text_encoder=str(folder / "text_encoder.int8.onnx"),
        vector_estimator=str(folder / "vector_estimator.int8.onnx"),
        vocoder=str(folder / "vocoder.int8.onnx"),
        tts_json=str(folder / "tts.json"),
        unicode_indexer=str(folder / "unicode_indexer.bin"),
        voice_style=str(folder / "voice.bin"),
    )
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=config, num_threads=4)))


# Stimme: Modell, Sprecher, Tonhöhe. «paul» ist die tiefer gelegte Stimme von «marc».
voices = {"claire": (kokoro, 30, 1.0), "julie": (piper, 0, 1.0), "marc": (piper, 1, 1.0), "paul": (piper, 1, 0.88)}
# Einzelne Wörter sprechen Kokoro und Piper unverständlich («poisson» klang wie «boisson»), Supertonic spricht sie sauber.
# Ebenso Sätze, die allein stehen, und die Antworten der männlichen Figur («own»). In Gesprächen bleiben die vier Stimmen, damit niemand mitten im Dialog anders klingt.
clear_speakers = {"claire": 1, "julie": 3, "marc": 7}
engines = {}

for number, entry in enumerate(entries):
    path = target / f"{entry['key']}.mp3"
    if path.exists():
        continue
    word = entry["group"] == "word"
    clear = word or entry["group"] in ("debate", "own") or (entry["group"] == "atelier" and entry["voice"] == "julie")
    make, speaker, pitch = (supertonic, clear_speakers[entry["voice"]], 1.0) if clear else voices[entry["voice"]]
    if make not in engines:
        engines[make] = make()
    engine = engines[make]
    spoken = entry["text"].replace("’", "'").replace("…", ", ").replace("«", "").replace("»", "")
    # Eine Lücke hinter dem Apostroph («d’ abeilles») sprechen die Modelle als Pause.
    spoken = spoken.replace("' ", "'")
    if clear:
        settings = sherpa_onnx.GenerationConfig()
        settings.sid, settings.speed, settings.num_steps, settings.extra = speaker, 0.9 if word else 0.95, 8, {"lang": "fr"}
        audio = engine.generate(spoken, settings)
    else:
        audio = engine.generate(spoken, sid=speaker, speed=1.0)
    samples = np.array(audio.samples, dtype=np.float32)
    if len(samples) < 1000:
        raise SystemExit(f"Kein Ton für: {entry['text']}")
    shift = "" if pitch == 1 else f"asetrate={int(audio.sample_rate * pitch)},aresample={audio.sample_rate},atempo={1 / pitch:.4f},"
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(audio.sample_rate), "-ac", "1", "-i", "-"]
        + ["-af", f"{shift}loudnorm=I=-18:TP=-2:LRA=11,aresample=22050,adelay=60,apad=pad_dur=0.12", "-b:a", "40k", str(path)],
        input=samples.tobytes(),
        check=True,
    )
    if number % 100 == 0:
        print(number, len(entries), flush=True)

keys = {entry["key"] for entry in entries}
for path in target.glob("*.mp3"):
    if path.stem not in keys:
        path.unlink()
manifest.write_text(json.dumps(sorted(keys)) + "\n")
