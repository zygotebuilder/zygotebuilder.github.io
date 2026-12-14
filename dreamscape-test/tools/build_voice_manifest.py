#!/usr/bin/env python3
"""Run from the project folder after adding recordings:  python3 tools/build_voice_manifest.py
Lists every assets/voice/*.mp3 (or .ogg/.wav renamed to .mp3 is NOT supported) into assets/voice/manifest.json,
so the game knows which lines have a human recording and uses synthetic voice only for the rest."""
import json, pathlib
d = pathlib.Path(__file__).resolve().parent.parent / "assets" / "voice"
ids = sorted(p.stem for p in d.glob("*.mp3"))
(d / "manifest.json").write_text(json.dumps(ids, indent=1))
print(f"{len(ids)} recordings listed in {d/'manifest.json'}")
