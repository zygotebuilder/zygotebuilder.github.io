# Tools
Install once: `npm install @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp`

- `node tools/optimize_glb.mjs in.glb out.glb <triangleRatio> <textureSize>` — shrinks a model. Example: a 400k-triangle statue to about 25k triangles: ratio 0.06, textures 1024. Use ratio 1 to keep the geometry and only shrink textures.
- `node tools/make_walk_map.mjs model.glb model.walk.json <widthInMetres> <yawDegrees> 0.5` — bakes where the ruler can walk on a building (steps, terraces) and where its walls stop them. Use the same width and yaw as the manifest's `fit.w` and `yaw`, then add `"walk": "models/.../model.walk.json"` to the model's entry in `assets/manifest.json`.
- `python3 tools/build_voice_manifest.py` — lists your recorded voice files.
