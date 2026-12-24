# Epistemic Loom — Family Constellation (v2.2)

Epistemic Loom is a local-first family-history archive. It preserves maternal and paternal lineage while retaining the original project's interconnected-node, cluster and constellation spirit. People are principal nodes; short memories are smaller satellite internodes.

## Files
- `index.html` — interface, forms and dialogs
- `styles.css` — responsive visual system and constellation styling
- `app.js` — genealogy model, memory records, rendering, local storage and portable image archive

## Run
Open `index.html` in a modern browser. No backend or account is required. The application uses browser local storage for convenience, but local storage is not treated as a durable backup.

## Portable lineage image (important)
Use **Save lineage image** to download a PNG. The PNG contains:
1. A high-resolution visual rendering of the family constellation.
2. The complete editable archive embedded in a PNG text metadata chunk, including people, relationships, biography fields and memory internodes.

On a new device or after browser data is cleared, choose **Restore from image** and select that original PNG. The application reads its embedded archive and restores the editable tree. A normal screenshot, compressed/re-saved image, social-media copy or image that has had metadata stripped cannot restore the archive. Keep the original downloaded PNG unchanged. JSON export/import remains available as an additional backup format.

## Features
- Record people, dates, places, aliases and life stories.
- Add maternal, paternal, unspecified parent, child and partner relationships.
- Add short memory fragments to a person; memories appear as clickable satellite nodes.
- Explore a top-to-bottom lineage map, with elders above younger generations.
- Freely drag person nodes and memory internodes; custom positions are saved with the archive.
- Select a person by clicking anywhere on their card, including their name label.
- Pan the canvas by dragging empty space and zoom with the wheel or controls.
- Automatically save to local storage when available.
- Export/import JSON archives.
- Download a PNG lineage image with the full archive embedded; restore the archive from that PNG on another device.
- Basic duplicate parent-slot and circular-ancestry safeguards.

## Privacy and limitations
Data remains in the browser unless the user chooses to download or share a file. The PNG archive contains the full family data in its metadata; anyone who receives the original PNG can potentially extract that information. Be especially thoughtful about living relatives' privacy and consent. Do not treat the image as encrypted or access-controlled. The image import is intended for unchanged PNG files produced by this application, not ordinary screenshots.

The relationship model is intentionally a starting point. Future work should add adoptive, step, guardian, uncertain and other family relationships without assuming every family has one fixed structure.
