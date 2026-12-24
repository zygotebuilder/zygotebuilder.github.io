# Dreamscape — Asset Guide (what to fetch, where to put it, how the game uses it)

## How it works
1. Put a `.glb` file in `assets/models/...`
2. Open `assets/manifest.json`, find the id, write the file path in `"file"` (e.g. `"file": "models/ships/ferry.glb"`).
3. Reload. The game swaps the placeholder shape for your model automatically. **Anything you leave empty keeps its placeholder**, so add assets one at a time.
4. Sizing is automatic: `"fit": {"h": 1.8}` scales the model to that height (or `w` width / `d` length) and puts its feet on the ground. `"yaw": 90` turns it if it faces the wrong way.
5. Run the game from a web server (GitHub Pages, or `python3 -m http.server`). Opening `index.html` directly from disk blocks loading assets.

Characters may carry animation clips named like **Idle**, **Walk**, **Talk** (any case/prefix). Without clips they stand still.

## Models wired right now (ids in manifest.json)
| id | what it replaces | target size |
|---|---|---|
| `ruler_king`, `ruler_queen` | the Maharaja / Maharani | 1.85 / 1.75 m tall |
| `citizen_male_1..4`, `citizen_female_1..4` | every citizen, minister, student, teacher | ~1.7 m tall (variants rotate) |
| `astronaut` | suited characters on moons | 1.8 m |
| `shop_1..3` | roadside bazaar shops | 9 m wide, front faces +Z |
| `tree_neem`, `tree_banyan` | green-belt trees | 6 m / 8 m tall |
| `gurukul_exterior` | the Gurukul building in the world | 44 m wide, entrance toward +Z |
| `ship_ferry` | ferries (voyage scene and harbour) | 24 m long, bow toward +Z |

## Fetch list, in priority order
**Free / CC0 sources:** Poly Haven (polyhaven.com: models, HDRIs, PBR textures, all CC0), ambientCG (CC0 textures), Kenney.nl and Quaternius (CC0 low-poly packs), Sketchfab (filter "Downloadable" + CC0 or CC-BY; keep the credit text), Mixamo (free characters + Idle/Walk/Talk animations; check Adobe's terms), Freesound.org (filter CC0), Free Music Archive / Incompetech (check licence).

**Phase 1 (wired now):** 4 male + 4 female Indian citizens in everyday clothes, a king and a queen in royal dress, an astronaut, 3 shopfronts (Indian bazaar style), a neem and a banyan tree, a university building in Nalanda style (red brick, arches, stupa dome), a passenger ferry.
**Phase 2 (tell me when uploaded and I will wire them):** the Mahal, treasury, ministers' residence, defence quarters, space port and launch pad, solar-field panels and fence, houses and apartment blocks, office towers, cars, buses, auto-rickshaws, bicycles, traffic lights, street lamps, benches, signage, a lighthouse and harbour crane, cargo ship, rockets and the Chandrayaan lander, books and library furniture, a globe/orrery/lab equipment for the lecture halls.
**Textures (PBR, 1K–2K):** asphalt, pavement, red brick, marble, sandstone, grass, sand, regolith, water normal map. **HDRI skies:** one soft-day sky, one dusk, one star field.

## Technical limits (so it runs on phones)
- Format: **GLB** (glTF binary). Draco compression is supported. Meshopt-compressed GLBs are supported through the Meshopt decoder module loaded from jsDelivr when an asset requires `EXT_meshopt_compression`; the browser needs an internet connection for that decoder.
- Triangles: characters ≤ 15 k, shops/houses ≤ 12 k, the Gurukul ≤ 60 k, ferry ≤ 25 k, trees ≤ 6 k. Whole scene should stay under about 1.5 M triangles.
- Textures: 1024 px for props and characters, 2048 px for hero buildings. WebP/JPEG inside the GLB keeps files small.
- One model per file, origin anywhere (the loader re-centres it). Real-world metre scale is best.
- Shrink models with `npx gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp`.

## Human voices (replacing the synthetic ones)
The game never needs a script file by hand. Every spoken line is logged:
1. Play, or use the tester (`tester.html`, 🧪 → 🎙 Voice pack). Open **🎙 Voice Pack** in the menu and tap **Export recording script (CSV)**. Each row has an `id`, the speaker, the exact text and the file name to use.
2. Record each line (a mono 44.1 kHz recording, trimmed, normalised to about −16 LUFS). Save as `assets/voice/<id>.mp3` (128 kbps).
3. Run `python3 tools/build_voice_manifest.py`. It lists your recordings in `assets/voice/manifest.json`.
4. In the game, **🎙 Voice Pack** chooses the mode: recordings first with synthetic backup (default), recordings only, synthetic only, or voices off.
Ruler lines are different for Maharaj and Maharani (the title is in the text), so record both versions where you want both.
Voice lines with a changing number or name are separate ids; the CSV shows each version that was spoken.

## Ambience and effects (Phase 2)
`assets/audio/ambience/` city, sea, wind, birds · `assets/audio/sfx/` door, gate, ship horn, footsteps, traffic · `assets/audio/music/` Indian classical instrumental and calm sci-fi pads. Tell me the file names and I will wire them.


## Character model scale (automatic)

Any model stored under `assets/models/characters/` is treated as a character
asset and normalized to a human-scale height of 1.75 world units by default.
You can also set `"kind": "character"` for a character model stored elsewhere.
Set `"fit": {"h": 1.8}` to override the default height for a particular model.
This rule applies only to character assets; shops, buildings, vehicles and
infrastructure retain their own explicit fit settings.

For rigged characters, the loader measures the skinned vertices after applying
bone transforms (including normalized integer vertex data), rather than using
the undeformed mesh bounding box. This matters for GLBs with separate skeletons,
quantized positions, or an internal root scale such as `0.01`.


## Mahamatya character

The royal-court Mahamatya uses the `mahamatya` character asset when it is available. Add the Guru character GLB at:

`assets/models/characters/mahamatya/mahamatya.glb`

The manifest entry is already registered with `kind: "character"` and a target height of 1.75 world units. The shared character fitting pipeline normalizes its scale. If the GLB is missing or fails to load, the existing procedural character remains as a fallback. Animation clips named Idle/Walk/Talk (or equivalent names recognized by the loader) are used automatically where available.


## Mahal structure

The Mahal can use a GLB model instead of the built-in procedural structure. Add the model at:

`assets/models/buildings/kartavya-path-mahal.glb`

The manifest registers it as `mahal` with `fit.w: 38` (38 world units wide). The model is centred and grounded by the shared non-character asset fitter. If its doorway faces the wrong direction in-game, adjust the `yaw` value in `assets/manifest.json` (degrees). If its overall proportions need adjustment, change `fit.w`.

If the GLB is absent or fails to load, the existing procedural Mahal remains as the fallback. The exterior Mahamatya uses the shared `mahamatya` character asset when loaded and stands just outside the Mahal's front platform.


## Adding a new 3D model (the easy way)

One command, no code:

```
node tools/add-model.mjs my-fountain.glb --id fountain --folder props --h 3 --planet bhumi --at 10,25
```

It copies the file into `assets/models/props/`, registers it in `assets/manifest.json` and places it on Bhumi at x=10, z=25. Reload the game.
By hand: add the model under `"models"`, then a line under `"placements"`:
`{"model":"fountain","planet":"bhumi","at":[10,25],"yaw":0,"scale":1}` (`planet` can be an id, a list, a number or `"*"` for every world).

Solid models are collidable automatically, and anything with steps, plinths or low platforms can be climbed (up to 0.6 m per step). Set `"solid": false` to walk through a model.
Very heavy enterable buildings: bake a walk map with `tools/make_walk_map.mjs` and add `"walk": "models/buildings/x.walk.json"` to the placement.

## Releasing without old and new files mixing

`boot-loader.js` is the only list of game files. Every file, style, model and manifest is requested with the build id in `build.json`.
Before every push to GitHub run `node tools/bump-build.mjs` (or edit the number in `build.json`). Browsers then drop old caches and load a matching set. New script? Add its name to `FILES` in `boot-loader.js` (index.html and tester.html never change).

## One Mahamatya

Every Mahamatya (court, Mahal front, story scenes, interiors) is created with the `mahamatya` asset. If the model is still downloading, the stand-in swaps itself for the real model in place.
