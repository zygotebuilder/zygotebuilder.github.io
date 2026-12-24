# Dreamscape Panchabhūta — Build 2026-12-24a

## Repairs
- Fixed the royal court crash caused by an undefined `X` reference in `extras.js`.
- Restored the full 3D Sabha when the ruler explicitly enters/approaches Kartavya Path Mahal; outdoor council interruptions remain secure phone calls.
- Corrected the ruler title in proceedings for both Maharaj and Maharani.
- Fixed mayor audiences and Continental Council actions by closing the administration modal before starting a 3D proceeding.
- Exposed Continental Administration and Local Government entry points for reliable access.
- Made the hospital project independent of city-plan approval, scoped construction queues per planet, and prevented completion on the wrong planet.
- Expanded the hospital site search and removed stale duplicate-building suppression.
- Added a detailed hospital command interface and a walkable 3D hospital interior with clinical staff, wards, diagnostics, maternity and emergency areas.
- Enforced the 3% minimum healthcare allocation in the hospital UI; the Finance slider remains adjustable up to 30%.
- Removed adaptive resolution downscaling that caused progressive pixelation; renderer resolution is now stable.
- Rebuilt Prāṇa Vana trees as instanced geometry: a denser forest with dramatically fewer draw calls.
- Corrected GLB manifest entries so missing files are not requested; added clearer local-file loading diagnostics and proper color-map encoding.
- Kept mouse/touch draggable, minimisable and maximisable command panels.

## Asset note
Only the Kartavya Path Mahal GLB is actually present in this archive. Astronaut and Mahamatya GLB slots are empty because those files are absent; procedural characters are used as fallbacks. To load GLBs, serve the project over HTTP/HTTPS rather than opening `index.html` directly with `file://`.

## Verification
JavaScript syntax, manifest JSON, GLB header, local script references and ZIP integrity are checked during packaging. A live browser/WebGL playthrough is still required to certify runtime behaviour on the target device.
