# Epistemic Loom v2.3

A local-first family history constellation.

## Features
- Top-to-bottom ancestry, with both maternal and paternal branches.
- People records with optional gender, dates, notes, and one compressed portrait photograph.
- Parents, children, siblings, grandparents, grandchildren, adoptive/step-parents, guardians, aunts/uncles, nieces/nephews, cousins and partners.
- Siblings are recognised when two people share a recorded parent.
- Adding a mother and father can automatically record them as spouses/partners (toggle available in the relation flow).
- Same-gender partnerships are supported. Gender is optional.
- One active spouse/partner per person. To add a subsequent partner, the previous relationship must have an end date. Relationship anniversaries are recorded when provided.
- Memory internodes, free movement of people and memories, PNG archive export/import, and JSON backup.
- Guide explains the workflow, especially adding both sides of ancestry.

## Run
Extract the ZIP and open `index.html` in a modern browser. No build step or server is required.

## Privacy and portability
Data is stored in browser local storage. The lineage PNG embeds the editable archive in PNG metadata; keep the original file intact. JSON export is an additional backup. Portrait images are resized and stored in the archive.

## Important note
The Loom records family relationships as entered by its users. Automatic sibling recognition is based on shared recorded parent links; co-parent partner links are a convenience and can be disabled.
