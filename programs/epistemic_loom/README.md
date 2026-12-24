# The Epistemic Loom — Family Archive (v2.0)

The Epistemic Loom has been reoriented from an abstract node-clicking sandbox into a practical genealogy and family-history archive. Its central purpose is to help people preserve both maternal and paternal lineages, along with names, dates, places and family memories.

## Files

- `index.html` — application structure and dialogs
- `styles.css` — visual design and responsive layout
- `app.js` — genealogy data model, tree rendering, local persistence and archive import/export

## Run

Open `index.html` in a modern browser. An internet connection is currently needed to load the Three.js library reference is no longer required for the family-tree view, but Google Fonts are loaded online; the app itself works without a backend. (The family tree is rendered as SVG for clarity and accessibility.)

## Current features

- Add and edit people with names, birth/death information, places, aliases and notes.
- Record mother, father, unspecified parent, child and partner connections.
- View maternal and paternal relationships as separate visual branches.
- Select people and navigate between their family connections.
- Pan and zoom the lineage map.
- Automatically save to browser local storage.
- Export the archive as JSON and import it on another device/browser.
- Basic safeguards against duplicate parent links, duplicate mother/father slots and circular ancestry.

## Important limitations

- Data is stored only in the current browser on the current device. Clearing browser data can erase it; export backups regularly.
- No cloud sync, accounts, collaboration, photographs, document attachments, GEDCOM import/export or source citations yet.
- A child connection asks which parent role the selected person has. For a more complete model, the next iteration should support multiple guardians, adoptive/step relationships, uncertain links, and family units without assuming every family has exactly two parents.
- This is a private family archive, not a public people-search service. Be thoughtful about living relatives' privacy and consent.
