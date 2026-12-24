# Dreamscape: Panchabhūta — Build 2026-12-24a

## Hospital placement and access
- Fixed the hospital landmark placement sequence so it runs after the capital's road network and structures are registered.
- Hospital site selection now checks the complete campus footprint, terrain/water, river and sea buffers, existing structures, nearby landmarks and road clearances.
- Removed unsafe fallback placement. If no safe plot exists, the system waits rather than placing a hospital on a road.
- Added a late-build watcher so a hospital purchased after entering the 3D world appears without requiring a reload.
- Added a dedicated, enterable futuristic hospital campus with a medical forecourt, glass treatment wings, rooftop medevac/helipad and a clear Universal Free Care identity.
- Added a dedicated hospital interior operations panel, advanced diagnostics, trauma/ICU, maternity/neonatal care, mobile clinics and capacity upgrades.

## Architect and public healthcare
- Added a futuristic Planetary Hospital to the City Architect's build catalogue with a large placement preview and stricter road/building clearance.
- Hospital construction updates the planet's hospital level and population-health simulation; demolition reverses the level.
- Added a Chief Architect hospital master-plan project and hospital-specific dialogue.
- Healthcare is funded from the public budget, with a 3% minimum allocation and a player-adjustable allocation up to 30%.
- Treatment, medicines, maternity care, surgery and emergency services are free at the point of care.
- Healthcare allocation now improves maternal support and reduces avoidable deaths in the population simulation.

## Governance and city planning
- New-city expansion now opens detailed Mahal Sabha proceedings with the Mahamatya, Finance Minister, Science Minister, Senapati and Chief Architect before the planning commission is authorised or deferred.
- Added a Continental Administration panel. Every mapped continent receives a distinct city name, a named mayor, a decentralisation setting and a local development-budget distribution.
- Added individual royal audiences with mayors and a full Continental Council with local planning priorities.
- Local budget plans cover healthcare, education, ecology, transport and infrastructure.

## Build and validation
- Updated cache-busting identifiers to 2026-12-24a.
- All root JavaScript files pass `node --check`.
- ZIP archive integrity is checked before delivery.
- A live browser/WebGL playthrough has not been performed; please test the hospital entry, architect placement, finance slider and council scenes in the browser.
