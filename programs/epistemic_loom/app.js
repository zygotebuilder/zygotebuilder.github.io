(() => {
  'use strict';
  const STORAGE_KEY = 'zygote-epistemic-loom-family-v2';
  const $ = (id) => document.getElementById(id);
  const state = { people: [], links: [], selectedId: null, editingId: null, relationToId: null, pendingRelation: null, scale: 1, offset: { x: 0, y: 0 }, dragging: false, dragStart: null };
  const svgNS = 'http://www.w3.org/2000/svg';
  let toastTimer;

  function uid() { return 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  function safeText(value) { return String(value ?? '').trim(); }
  function person(id) { return state.people.find(p => p.id === id); }
  function showToast(message) { const el = $('toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2400); }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, people: state.people, links: state.links, selectedId: state.selectedId })); $('save-state').innerHTML = '<i></i> Saved locally'; }
    catch (error) { $('save-state').innerHTML = '<i style="background:#e59a9a"></i> Save unavailable'; showToast('Could not save locally. Export a backup of your archive.'); }
  }
  function load() {
    try { const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; const data = JSON.parse(raw); if (data.version !== 2 || !Array.isArray(data.people) || !Array.isArray(data.links)) return; state.people = data.people; state.links = data.links; state.selectedId = person(data.selectedId) ? data.selectedId : (state.people[0]?.id ?? null); }
    catch (e) { showToast('A saved archive could not be read.'); }
  }
  function addPerson(data) { const p = { id: uid(), name: safeText(data.name), birth: safeText(data.birth), death: safeText(data.death), place: safeText(data.place), alias: safeText(data.alias), notes: safeText(data.notes), createdAt: new Date().toISOString() }; state.people.push(p); return p; }
  function hasParentSlot(childId, role) { return state.links.some(l => l.type === 'parent' && l.childId === childId && l.role === role); }
  function wouldCreateCycle(parentId, childId) {
    if (parentId === childId) return true;
    const stack = [childId], visited = new Set();
    while (stack.length) { const current = stack.pop(); if (current === parentId) return true; if (visited.has(current)) continue; visited.add(current); state.links.filter(l => l.type === 'parent' && l.childId === current).forEach(l => stack.push(l.parentId)); }
    return false;
  }
  function addParentLink(parentId, childId, role) {
    if (wouldCreateCycle(parentId, childId)) throw new Error('That connection would create a family-tree loop.');
    if (role !== 'parent' && hasParentSlot(childId, role)) throw new Error('A ' + role + ' is already recorded. Edit or remove that connection first.');
    if (state.links.some(l => l.type === 'parent' && l.parentId === parentId && l.childId === childId)) throw new Error('This parent-child connection already exists.');
    state.links.push({ id: uid(), type: 'parent', parentId, childId, role });
  }
  function openPersonDialog(editId = null) {
    state.editingId = editId; const p = editId ? person(editId) : null;
    $('dialog-eyebrow').textContent = p ? 'UPDATE ARCHIVE ENTRY' : 'NEW ARCHIVE ENTRY'; $('dialog-title').textContent = p ? 'Edit person' : 'Add a person';
    $('name-input').value = p?.name ?? ''; $('birth-input').value = p?.birth ?? ''; $('death-input').value = p?.death ?? ''; $('place-input').value = p?.place ?? ''; $('alias-input').value = p?.alias ?? ''; $('notes-input').value = p?.notes ?? '';
    $('person-dialog').showModal(); $('name-input').focus();
  }
  function closePersonDialog() { state.pendingRelation = null; $('person-dialog').close(); }
  function submitPerson(event) {
    event.preventDefault(); const data = { name: $('name-input').value, birth: $('birth-input').value, death: $('death-input').value, place: $('place-input').value, alias: $('alias-input').value, notes: $('notes-input').value };
    if (!safeText(data.name)) return;
    if (state.editingId) {
      Object.assign(person(state.editingId), data, { name: safeText(data.name) });
    } else {
      const created = addPerson(data);
      if (state.pendingRelation) {
        const { type, anchorId } = state.pendingRelation;
        try {
          if (type === 'mother' || type === 'father' || type === 'parent') addParentLink(created.id, anchorId, type);
          else if (type === 'child') addParentLink(anchorId, created.id, $('child-role').value);
          else if (type === 'partner') state.links.push({ id: uid(), type: 'partner', personA: anchorId, personB: created.id });
        } catch (error) {
          state.people = state.people.filter(p => p.id !== created.id);
          state.pendingRelation = null;
          showToast(error.message);
          return;
        }
        state.pendingRelation = null;
      }
      state.selectedId = created.id;
    }
    const wasEditing = !!state.editingId;
    closePersonDialog(); save(); render(); showToast(wasEditing ? 'Record updated.' : 'Person added to the archive.');
  }
  function openRelationDialog() {
    if (!person(state.selectedId)) { openPersonDialog(); return; }
    state.relationToId = state.selectedId; $('relation-context').textContent = 'Add a relative connected to ' + person(state.selectedId).name + '.'; $('relation-type').value = 'mother'; $('child-role-wrap').hidden = true; $('relation-dialog').showModal();
  }
  function submitRelation(event) {
    event.preventDefault();
    const type = $('relation-type').value;
    const anchor = person(state.relationToId);
    if (!anchor) return;
    state.pendingRelation = { type, anchorId: anchor.id };
    $('relation-dialog').close();
    openPersonDialog();
    $('dialog-eyebrow').textContent = 'NEW FAMILY MEMBER';
    $('dialog-title').textContent = 'Add ' + (type === 'mother' ? 'mother' : type === 'father' ? 'father' : type === 'child' ? 'child' : type === 'partner' ? 'partner' : 'parent');
  }
  function removePerson() {
    const p = person(state.selectedId); if (!p) return;
    if (!confirm('Remove ' + p.name + ' and all their recorded connections? This cannot be undone unless you have an export.')) return;
    const id = p.id; state.people = state.people.filter(x => x.id !== id); state.links = state.links.filter(l => l.parentId !== id && l.childId !== id && l.personA !== id && l.personB !== id); state.selectedId = state.people[0]?.id ?? null; save(); render(); showToast('Person removed.');
  }
  function getGraph() {
    const anchor = person(state.selectedId); if (!anchor) return { nodes: [], edges: [], generations: 0 };
    const depth = new Map([[anchor.id, 0]]), queue = [anchor.id];
    while (queue.length) { const id = queue.shift(), d = depth.get(id); state.links.forEach(l => { let next = null, nd = d; if (l.type === 'parent' && l.childId === id) { next = l.parentId; nd = d - 1; } else if (l.type === 'parent' && l.parentId === id) { next = l.childId; nd = d + 1; } else if (l.type === 'partner' && (l.personA === id || l.personB === id)) next = l.personA === id ? l.personB : l.personA; if (next && person(next) && !depth.has(next)) { depth.set(next, nd); queue.push(next); } }); }
    const nodes = [...depth.entries()].map(([id, generation]) => ({ person: person(id), generation }));
    const visible = new Set(nodes.map(n => n.person.id));
    const edges = state.links.filter(l => l.type === 'parent' ? visible.has(l.parentId) && visible.has(l.childId) : visible.has(l.personA) && visible.has(l.personB));
    return { nodes, edges, generations: new Set(nodes.map(n => n.generation)).size };
  }
  function svgEl(name, attrs = {}) { const el = document.createElementNS(svgNS, name); Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k, v)); return el; }
  function layoutGraph(graph) {
    const groups = new Map(); graph.nodes.forEach(n => { if (!groups.has(n.generation)) groups.set(n.generation, []); groups.get(n.generation).push(n); });
    const positions = new Map(); const gens = [...groups.keys()].sort((a,b) => a-b);
    gens.forEach(g => { const list = groups.get(g); list.sort((a,b) => a.person.name.localeCompare(b.person.name)); list.forEach((n,i) => positions.set(n.person.id, { x: 120 + (g - Math.min(...gens)) * 250, y: 100 + i * 128 })); });
    return { positions, width: Math.max(500, gens.length * 250 + 100), height: Math.max(360, Math.max(...[...groups.values()].map(a => a.length)) * 128 + 100) };
  }
  function renderTree() {
    const graph = getGraph(), svg = $('tree-svg'), empty = $('empty-state'); svg.replaceChildren();
    if (!graph.nodes.length) { empty.hidden = false; $('tree-title').textContent = 'Your family, taking shape'; return; }
    empty.hidden = true; $('tree-title').textContent = person(state.selectedId)?.name + ' · lineage';
    const { positions, width, height } = layoutGraph(graph); svg.setAttribute('viewBox', `0 0 ${width} ${height}`); svg.setAttribute('preserveAspectRatio','xMidYMid meet');
    const root = svgEl('g', { transform: `translate(${state.offset.x} ${state.offset.y}) scale(${state.scale})` }); svg.appendChild(root);
    graph.edges.forEach(edge => {
      if (edge.type === 'parent') { const a = positions.get(edge.parentId), b = positions.get(edge.childId); if (!a || !b) return; const path = svgEl('path', { d: `M ${a.x+80} ${a.y+28} C ${a.x+145} ${a.y+28}, ${b.x-65} ${b.y+28}, ${b.x} ${b.y+28}`, class: `tree-link ${edge.role === 'mother' ? 'mother' : edge.role === 'father' ? 'father' : ''}` }); root.appendChild(path); }
      else { const a = positions.get(edge.personA), b = positions.get(edge.personB); if (!a || !b) return; root.appendChild(svgEl('path', { d: `M ${a.x+160} ${a.y+28} Q ${(a.x+b.x)/2+80} ${(a.y+b.y)/2+5} ${b.x} ${b.y+28}`, class: 'tree-link partner' })); }
    });
    graph.nodes.forEach(n => {
      const p = n.person, pos = positions.get(p.id), g = svgEl('g', { transform: `translate(${pos.x} ${pos.y})`, class: `node-group ${p.id === state.selectedId ? 'selected' : ''}`, tabindex: '0', role: 'button', 'aria-label': p.name });
      g.appendChild(svgEl('rect', { width: 160, height: 57, class: 'node-card' }));
      const role = p.id === state.selectedId ? 'FOCAL PERSON' : n.generation < 0 ? 'ANCESTOR' : n.generation > 0 ? 'DESCENDANT' : 'SAME GENERATION';
      const dotColor = graph.edges.find(e => e.type === 'parent' && e.childId === p.id)?.role === 'mother' ? '#d5a2d8' : graph.edges.find(e => e.type === 'parent' && e.childId === p.id)?.role === 'father' ? '#79c8d8' : '#b2bdca';
      g.appendChild(svgEl('circle', { cx: 14, cy: 17, r: 4, fill: dotColor, class: 'node-dot' }));
      const name = svgEl('text', { x: 25, y: 21, class: 'node-name' }); name.textContent = p.name.length > 19 ? p.name.slice(0,18) + '…' : p.name; g.appendChild(name);
      const years = svgEl('text', { x: 14, y: 40, class: 'node-years' }); years.textContent = [p.birth || '?', p.death || (p.birth ? 'present / unknown' : '')].filter(Boolean).join(' — '); g.appendChild(years);
      const tag = svgEl('text', { x: 14, y: 51, class: 'node-role' }); tag.textContent = role; g.appendChild(tag);
      g.addEventListener('click', () => { state.selectedId = p.id; state.offset = {x:0,y:0}; save(); render(); }); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new Event('click')); } }); root.appendChild(g);
    });
  }
  function renderRecord() {
    const p = person(state.selectedId), none = $('no-selection'), record = $('person-record'); none.hidden = !!p; record.hidden = !p; $('record-index').textContent = p ? 'ID · ' + p.id.slice(-6).toUpperCase() : '—';
    if (!p) return;
    $('person-avatar').textContent = p.name.split(/\s+/).map(x => x[0]).slice(0,2).join('').toUpperCase(); $('person-name').textContent = p.name; $('person-years').textContent = [p.birth || 'Birth unknown', p.death || (p.birth ? 'Living / not recorded' : 'Death unknown')].join('  ·  ');
    $('person-tags').innerHTML = ''; if (p.alias) addTag(p.alias); if (p.place) addTag(p.place);
    $('person-details').innerHTML = ''; [['BIRTH',p.birth],['DEATH',p.death],['PLACE',p.place],['ALSO KNOWN AS',p.alias]].forEach(([label,value]) => { if (!value) return; const div = document.createElement('div'); div.className = 'detail-item'; const l = document.createElement('label'); l.textContent = label; const s = document.createElement('span'); s.textContent = value; div.append(l,s); $('person-details').appendChild(div); });
    $('person-notes').textContent = p.notes || 'No story has been added yet.';
    const connections = $('person-connections'); connections.innerHTML = ''; const related = [];
    state.links.forEach(l => { if (l.type === 'parent') { if (l.childId === p.id) related.push([person(l.parentId), l.role === 'mother' ? 'Mother' : l.role === 'father' ? 'Father' : 'Parent']); if (l.parentId === p.id) related.push([person(l.childId), 'Child']); } else if (l.personA === p.id || l.personB === p.id) related.push([person(l.personA === p.id ? l.personB : l.personA), 'Partner']); });
    if (!related.length) { const msg = document.createElement('p'); msg.className = 'person-notes'; msg.textContent = 'No family connections recorded.'; connections.appendChild(msg); }
    related.filter(x => x[0]).forEach(([relative, label]) => { const b = document.createElement('button'); b.className = 'connection'; const name = document.createElement('span'); name.textContent = relative.name; const type = document.createElement('small'); type.textContent = label.toUpperCase(); b.append(name,type); b.addEventListener('click', () => { state.selectedId = relative.id; save(); render(); }); connections.appendChild(b); });
  }
  function addTag(text) { const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = text; $('person-tags').appendChild(tag); }
  function render() {
    $('people-count').textContent = state.people.length; $('generation-count').textContent = getGraph().generations; renderTree(); renderRecord();
    $('save-state').innerHTML = '<i></i> Saved locally';
  }
  function exportArchive() {
    const payload = { application: 'The Epistemic Loom', formatVersion: 2, exportedAt: new Date().toISOString(), people: state.people, links: state.links };
    const blob = new Blob([JSON.stringify(payload,null,2)], {type:'application/json'}), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'epistemic-loom-family-archive.json'; a.click(); URL.revokeObjectURL(url); showToast('Archive exported as JSON. Keep a backup somewhere safe.');
  }
  function importArchive(file) {
    if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const data = JSON.parse(reader.result); if (!Array.isArray(data.people) || !Array.isArray(data.links)) throw new Error('This file is not a valid Loom archive.'); const ids = new Set(data.people.map(p => p.id)); if (data.people.some(p => !p.id || !p.name) || data.links.some(l => l.type === 'parent' ? !ids.has(l.parentId) || !ids.has(l.childId) : !ids.has(l.personA) || !ids.has(l.personB))) throw new Error('The archive contains incomplete or invalid connections.'); if (!confirm('Importing replaces the family archive currently saved on this device. Export your current archive first if you want a backup. Continue?')) return; state.people = data.people; state.links = data.links; state.selectedId = state.people[0]?.id ?? null; state.offset = {x:0,y:0}; state.scale = 1; save(); render(); showToast('Archive imported successfully.'); } catch (e) { showToast(e.message || 'Could not import this file.'); } }; reader.readAsText(file);
  }
  function zoom(factor) { state.scale = Math.min(2.5, Math.max(.45, state.scale * factor)); renderTree(); }
  function bindPanZoom() {
    const viewport = $('tree-viewport'); viewport.addEventListener('pointerdown', e => { if (e.target.closest('.node-group')) return; state.dragging = true; state.dragStart = { x:e.clientX, y:e.clientY, ox:state.offset.x, oy:state.offset.y }; viewport.classList.add('dragging'); viewport.setPointerCapture(e.pointerId); });
    viewport.addEventListener('pointermove', e => { if (!state.dragging) return; state.offset.x = state.dragStart.ox + (e.clientX-state.dragStart.x); state.offset.y = state.dragStart.oy + (e.clientY-state.dragStart.y); const g = $('tree-svg').querySelector('g'); if (g) g.setAttribute('transform',`translate(${state.offset.x} ${state.offset.y}) scale(${state.scale})`); });
    const stop = () => { state.dragging = false; viewport.classList.remove('dragging'); }; viewport.addEventListener('pointerup',stop); viewport.addEventListener('pointercancel',stop);
    viewport.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.08 : .92); }, {passive:false});
  }
  function init() {
    load(); render(); bindPanZoom();
    $('first-person-button').addEventListener('click', () => openPersonDialog()); $('add-first-right').addEventListener('click', () => openPersonDialog()); $('edit-person').addEventListener('click', () => openPersonDialog(state.selectedId)); $('add-relative').addEventListener('click', openRelationDialog); $('delete-person').addEventListener('click', removePerson);
    $('person-form').addEventListener('submit', submitPerson); $('close-dialog').addEventListener('click', closePersonDialog); $('cancel-dialog').addEventListener('click', closePersonDialog); $('relation-form').addEventListener('submit', submitRelation); $('relation-type').addEventListener('change', () => { $('child-role-wrap').hidden = $('relation-type').value !== 'child'; }); $('close-relation').addEventListener('click', () => $('relation-dialog').close()); $('cancel-relation').addEventListener('click', () => $('relation-dialog').close());
    $('export-button').addEventListener('click', exportArchive); $('import-button').addEventListener('click', () => $('import-file').click()); $('import-file').addEventListener('change', e => { importArchive(e.target.files[0]); e.target.value = ''; });
    $('zoom-in').addEventListener('click', () => zoom(1.2)); $('zoom-out').addEventListener('click', () => zoom(.83)); $('zoom-reset').addEventListener('click', () => { state.scale = 1; state.offset = {x:0,y:0}; renderTree(); });
  }
  document.addEventListener('DOMContentLoaded', init);
})();
