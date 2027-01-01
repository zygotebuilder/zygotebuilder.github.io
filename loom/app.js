(() => {
  'use strict';
  const STORAGE_KEY = 'zygote-epistemic-loom-family-v2';
  const $ = (id) => document.getElementById(id);
  const state = { people: [], links: [], selectedId: null, editingId: null, relationToId: null, pendingRelation: null, editingMemoryId: null, scale: 1, offset: { x: 0, y: 0 }, dragging: false, dragStart: null, activeDrag: null, justDragged: false };
  const svgNS = 'http://www.w3.org/2000/svg';
  let toastTimer;

  function uid() { return 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
  function safeText(value) { return String(value ?? '').trim(); }
  function person(id) { return state.people.find(p => p.id === id); }
  function showToast(message) { const el = $('toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2800); }
  function archivePayload() { return { application: 'Epistemic Loom', formatVersion: 4, exportedAt: new Date().toISOString(), style: state.style, people: state.people, links: state.links }; }
  function normalizePerson(p) { return { gender: 'unspecified', photo: '', ...p, memories: Array.isArray(p.memories) ? p.memories : [], photo: /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(p.photo) ? p.photo : '' }; }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 4, people: state.people, links: state.links, selectedId: state.selectedId, style: state.style })); $('save-state').innerHTML = '<i></i> Saved locally'; }
    catch (error) { $('save-state').innerHTML = '<i style="background:#e59a9a"></i> Save unavailable'; showToast('Local storage is full or unavailable. Download a lineage image backup.'); }
  }
  function load() {
    try { const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return; const data = JSON.parse(raw); if (![2,3,4].includes(data.version) || !Array.isArray(data.people) || !Array.isArray(data.links)) return; state.people = data.people.map(normalizePerson); state.links = data.links; state.style = data.style; state.selectedId = person(data.selectedId) ? data.selectedId : (state.people[0]?.id ?? null); }
    catch (e) { showToast('A saved archive could not be read.'); }
  }
  function addPerson(data) { const p = { id: uid(), name: safeText(data.name), gender: data.gender || 'unspecified', birth: safeText(data.birth), death: safeText(data.death), place: safeText(data.place), alias: safeText(data.alias), kin: safeText(data.kin), notes: safeText(data.notes), photo: data.photo || '', memories: [], createdAt: new Date().toISOString() }; state.people.push(p); return p; }
  function hasParentSlot(childId, role) { return state.links.some(l => l.type === 'parent' && l.childId === childId && l.role === role); }
  function wouldCreateCycle(parentId, childId) { if (parentId === childId) return true; const stack = [parentId], visited = new Set(); while (stack.length) { const current = stack.pop(); if (current === childId) return true; if (visited.has(current)) continue; visited.add(current); state.links.filter(l => l.type === 'parent' && l.childId === current).forEach(l => stack.push(l.parentId)); } return false; }
  function addParentLink(parentId, childId, role) { if ((role === 'mother' || role === 'father') && hasParentSlot(childId, role)) throw new Error('A ' + role + ' is already recorded. Choose adoptive parent, step-parent or parent.'); if (wouldCreateCycle(parentId, childId)) throw new Error('That connection would create a family-tree loop.'); if (state.links.some(l => l.type === 'parent' && l.parentId === parentId && l.childId === childId)) throw new Error('This parent-child connection already exists.'); state.links.push({ id: uid(), type: 'parent', parentId, childId, role }); }
  function maybeLinkCoParents(childId, enabled=true, startedAt='') { if(!enabled)return; const parents=state.links.filter(l=>l.type==='parent'&&l.childId===childId&&['mother','father','parent','adoptive'].includes(l.role)); if(parents.length<2)return; const last=parents[parents.length-1],kin=parents.filter(l=>(l.role==='adoptive')===(last.role==='adoptive'));if(kin.length<2)return;const a=person(kin[kin.length-2].parentId),b=person(last.parentId);if(!a||!b||a.id===b.id)return;if(state.links.some(l=>l.type==='partner'&&!l.endedAt&&((l.personA===a.id&&l.personB===b.id)||(l.personA===b.id&&l.personB===a.id))))return;if(activePartnerLinks(a.id).length||activePartnerLinks(b.id).length)return;state.links.push({id:uid(),type:'partner',personA:a.id,personB:b.id,startedAt:startedAt||'',endedAt:'',inferred:true}); }

  function openPersonDialog(editId = null) {
    state.editingId = editId; const p = editId ? person(editId) : null;
    $('dialog-eyebrow').textContent = p ? 'UPDATE ARCHIVE ENTRY' : 'NEW ARCHIVE ENTRY'; $('dialog-title').textContent = p ? 'Edit person' : 'Add a person';
    $('name-input').value = p?.name ?? ''; $('gender-input').value = p?.gender ?? 'unspecified'; $('birth-input').value = p?.birth ?? ''; $('photo-input').value=''; $('photo-status').textContent=p?.photo?'A portrait is already saved. Choose another image to replace it.':'No portrait selected.'; $('death-input').value = p?.death ?? ''; $('place-input').value = p?.place ?? ''; $('alias-input').value = p?.alias ?? ''; $('kin-input').value = p?.kin ?? ''; $('notes-input').value = p?.notes ?? '';
    $('person-dialog').showModal(); $('name-input').focus();
  }
  function closePersonDialog() { state.pendingRelation = null; $('person-dialog').close(); }
  function activePartnerLinks(id) { return state.links.filter(l => l.type === 'partner' && !l.endedAt && (l.personA === id || l.personB === id)); }
  function genderLabel(g) { return g === 'woman' ? 'woman' : g === 'man' ? 'man' : g === 'nonbinary' ? 'person' : ''; }
  function partnerLabel(a,b) {
    const ga=person(a)?.gender, gb=person(b)?.gender;
    if(ga==='woman'&&gb==='woman') return 'Wife';
    if(ga==='man'&&gb==='man') return 'Husband';
    if(ga==='woman'&&gb==='man') return 'Husband';
    if(ga==='man'&&gb==='woman') return 'Wife';
    return 'Spouse / partner';
  }
  function inferGenderForRole(role) { return role==='mother'?'woman':role==='father'?'man':'unspecified'; }
  function imageToDataUrl(file) {
    return new Promise((resolve,reject)=>{ if(!file){resolve('');return;} if(!file.type.startsWith('image/')){reject(new Error('Choose an image file for the portrait.'));return;} const reader=new FileReader(); reader.onerror=()=>reject(new Error('Could not read that photograph.')); reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error('That image could not be opened.'));img.onload=()=>{const max=480,scale=Math.min(1,max/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.78));};img.src=reader.result;};reader.readAsDataURL(file); });
  }
  async function submitPerson(event) {
    event.preventDefault(); const data={name:$('name-input').value,gender:$('gender-input').value,birth:$('birth-input').value,death:$('death-input').value,place:$('place-input').value,alias:$('alias-input').value,kin:$('kin-input').value,notes:$('notes-input').value}; if(!safeText(data.name))return; const yr=s=>Number((s.match(/\d{4}/)||[])[0]); if(yr(data.birth)&&yr(data.death)&&yr(data.death)<yr(data.birth)){alert('The year of death is before the year of birth.');return;}
    try { const chosen=$('photo-input').files[0], existing=state.editingId?person(state.editingId)?.photo:''; data.photo=chosen?await imageToDataUrl(chosen):existing;
      if(state.editingId) Object.assign(person(state.editingId),data,{name:safeText(data.name)});
      else { const created=addPerson(data); if(state.pendingRelation){const {type,anchorId}=state.pendingRelation;try{
        if(['mother','father','parent','adoptive-parent','step-parent','guardian'].includes(type)){const role=type==='adoptive-parent'?'adoptive':type;addParentLink(created.id,anchorId,role);if(type==='mother'||type==='father'){if(created.gender==='unspecified')created.gender=inferGenderForRole(type);}if(['mother','father','parent','adoptive-parent'].includes(type))maybeLinkCoParents(anchorId,$('co-parent-auto').checked,$('partner-start-date').value);}
        else if(type==='child')addParentLink(anchorId,created.id,$('child-role').value);
        else if(type==='partner'){const ended=$('previous-partner-end').value,previous=activePartnerLinks(anchorId);if(previous.length&&!ended)throw new Error('Add the end date of the previous relationship before adding another partner.');previous.forEach(l=>{l.endedAt=ended;l.endReason='ended';});state.links.push({id:uid(),type:'partner',personA:anchorId,personB:created.id,startedAt:$('partner-start-date').value||'',endedAt:''});}
        else if(type==='sibling')state.links.push({id:uid(),type:'relative',personA:anchorId,personB:created.id,relation:'sibling'});
        else state.links.push({id:uid(),type:'relative',personA:anchorId,personB:created.id,relation:type});
      }catch(error){state.people=state.people.filter(p=>p.id!==created.id);closePersonDialog();showToast(error.message);return;} state.pendingRelation=null;} state.selectedId=created.id; }
      const wasEditing=!!state.editingId;closePersonDialog();save();render();showToast(wasEditing?'Record updated.':'Person added to the Loom.');
    } catch(error){showToast(error.message||'Could not save this record.');}
  }
  function openRelationDialog(){if(!person(state.selectedId)){openPersonDialog();return;}state.relationToId=state.selectedId;$('relation-context').textContent='Add a relative connected to '+person(state.selectedId).name+'.';$('relation-type').value='mother';$('child-role').value={woman:'mother',man:'father'}[person(state.selectedId).gender]||'parent';$('child-role-wrap').hidden=true;$('partner-date-fields').hidden=true;$('previous-partner-wrap').hidden=true;$('co-parent-wrap').hidden=false;$('co-parent-wrap').hidden=true;$('co-parent-auto').checked=true;$('previous-partner-end').value='';$('partner-start-date').value='';updateRelationFields();$('relation-dialog').showModal();}
  function updateRelationFields(){const type=$('relation-type').value,anchor=person(state.relationToId),parentType=['mother','father','parent','adoptive-parent'].includes(type),existingParents=anchor?state.links.filter(l=>l.type==='parent'&&l.childId===anchor.id).length:0;$('child-role-wrap').hidden=type!=='child';$('co-parent-wrap').hidden=!parentType;$('partner-date-fields').hidden=type!=='partner'&&!(parentType&&existingParents>0&&$('co-parent-auto').checked);const active=anchor?activePartnerLinks(anchor.id):[];$('previous-partner-wrap').hidden=type!=='partner'||active.length===0;$('previous-partner-end').required=type==='partner'&&active.length>0;}
  function submitRelation(event){event.preventDefault();const type=$('relation-type').value,anchor=person(state.relationToId);if(!anchor)return;if((type==='mother'||type==='father')&&hasParentSlot(anchor.id,type)){$('relation-dialog').close();alert('A '+type+' is already recorded. Choose adoptive parent, step-parent or parent instead.');return;}state.pendingRelation={type,anchorId:anchor.id};$('relation-dialog').close();openPersonDialog();$('dialog-eyebrow').textContent='NEW FAMILY MEMBER';$('dialog-title').textContent='Add '+({mother:'mother',father:'father',child:'child',partner:'partner',sibling:'sibling','adoptive-parent':'adoptive parent','step-parent':'step-parent',guardian:'guardian',grandparent:'grandparent',grandchild:'grandchild','aunt-uncle':'aunt / uncle','niece-nephew':'niece / nephew',cousin:'cousin'}[type]||'parent');if(type==='mother'||type==='father')$('gender-input').value=inferGenderForRole(type);}
  function removePerson() { const p = person(state.selectedId); if (!p) return; if (!confirm('Remove ' + p.name + ' and all their recorded connections and memories? This cannot be undone unless you have a backup.')) return; const id = p.id; state.people = state.people.filter(x => x.id !== id); state.links = state.links.filter(l => l.parentId !== id && l.childId !== id && l.personA !== id && l.personB !== id); state.selectedId = state.people[0]?.id ?? null; save(); render(); showToast('Person removed.'); }

  function openMemoryDialog(memoryId = null) {
    const p = person(state.selectedId); if (!p) return;
    state.editingMemoryId = memoryId; const m = memoryId ? p.memories.find(x => x.id === memoryId) : null;
    $('memory-dialog-title').textContent = m ? 'Revisit this memory' : 'Add a memory'; $('memory-person-context').textContent = 'A fragment connected to ' + p.name + '.'; $('memory-input').value = m?.text ?? ''; $('memory-dialog').showModal(); $('memory-input').focus();
  }
  function submitMemory(event) { event.preventDefault(); const p = person(state.selectedId), value = safeText($('memory-input').value); if (!p || !value) return; p.memories ||= []; if (state.editingMemoryId) { const m = p.memories.find(x => x.id === state.editingMemoryId); if (m) { m.text = value; m.updatedAt = new Date().toISOString(); } } else p.memories.push({ id: uid(), text: value, createdAt: new Date().toISOString() }); $('memory-dialog').close(); state.editingMemoryId = null; save(); render(); showToast('Memory woven into the archive.'); }
  function deleteMemory(memoryId) { const p = person(state.selectedId); if (!p || !confirm('Remove this memory?')) return; p.memories = (p.memories || []).filter(m => m.id !== memoryId); save(); render(); showToast('Memory removed.'); }

  function computeDepths() {
    const STEP={grandparent:-2,grandchild:2,'aunt-uncle':-1,'niece-nephew':1}, next=new Map(state.people.map(p=>[p.id,[]])), depth=new Map();
    state.links.forEach(l=>{const a=l.type==='parent'?l.parentId:l.personA,b=l.type==='parent'?l.childId:l.personB,d=l.type==='parent'?1:STEP[l.relation]||0;next.get(a)?.push([b,d]);next.get(b)?.push([a,-d]);});
    state.people.forEach(p=>{if(depth.has(p.id))return;depth.set(p.id,0);const group=[p.id];for(let i=0;i<group.length;i++)(next.get(group[i])||[]).forEach(([id,d])=>{if(next.has(id)&&!depth.has(id)){depth.set(id,depth.get(group[i])+d);group.push(id);}});const low=Math.min(...group.map(id=>depth.get(id)));group.forEach(id=>depth.set(id,depth.get(id)-low));});
    return depth;
  }
  function getGraph() {
    if (!state.people.length) return { nodes: [], edges: [], generations: 0 };
    // Generations flow downward: ancestors first, descendants later.
    const incoming = new Set(state.links.filter(l => l.type === 'parent').map(l => l.childId));
    const depth = new Map();
    state.people.filter(p => !incoming.has(p.id)).forEach(p => depth.set(p.id, 0));
    if (!depth.size && state.people[0]) depth.set(state.people[0].id, 0);
    for (let pass = 0; pass < state.people.length + 1; pass++) {
      let changed = false;
      state.links.forEach(l => {
        if (l.type === 'parent' && depth.has(l.parentId)) {
          const next = depth.get(l.parentId) + 1;
          if (!depth.has(l.childId) || next > depth.get(l.childId)) { depth.set(l.childId, next); changed = true; }
        } else if (l.type === 'partner') {
          if (depth.has(l.personA) && !depth.has(l.personB)) { depth.set(l.personB, depth.get(l.personA)); changed = true; }
          else if (depth.has(l.personB) && !depth.has(l.personA)) { depth.set(l.personA, depth.get(l.personB)); changed = true; }
        }
      });
      if (!changed) break;
    }
    state.people.forEach(p => { if (!depth.has(p.id)) depth.set(p.id, 0); });
    const min = 0; computeDepths().forEach((v, k) => depth.set(k, v));
    const nodes = state.people.map(p => ({ person: p, generation: depth.get(p.id) - min }));
    const visible = new Set(nodes.map(n => n.person.id));
    const edges = state.links.filter(l => l.type === 'parent' ? visible.has(l.parentId) && visible.has(l.childId) : visible.has(l.personA) && visible.has(l.personB));
    return { nodes, edges, generations: new Set(nodes.map(n => n.generation)).size };
  }
  function svgEl(name, attrs = {}) { const el = document.createElementNS(svgNS, name); Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k, v)); return el; }
  function hash(str) { let h=2166136261; for(let i=0;i<str.length;i++) h=Math.imul(h^str.charCodeAt(i),16777619); return h>>>0; }
  const CARD_W = 210, CARD_H = 82, NODE_GAP_X = 330, GENERATION_GAP_Y = 260;
  function layoutGraph(graph) {
    const groups = new Map();
    graph.nodes.forEach(n => { if (!groups.has(n.generation)) groups.set(n.generation, []); groups.get(n.generation).push(n); });
    const gens = [...groups.keys()].sort((a,b) => a-b), maxCount = Math.max(1, ...[...groups.values()].map(a => a.length));
    const width = Math.max(760, maxCount * NODE_GAP_X + 100), positions = new Map();
    gens.forEach(gen => {
      const list = groups.get(gen).sort((a,b) => a.person.name.localeCompare(b.person.name));
      const rowWidth = (list.length - 1) * NODE_GAP_X + CARD_W;
      list.forEach((n,i) => {
        const defaultPos = { x: (width - rowWidth) / 2 + i * NODE_GAP_X, y: 100 + gen * GENERATION_GAP_Y };
        const saved = n.person.position;
        positions.set(n.person.id, saved && Number.isFinite(saved.x) && Number.isFinite(saved.y) ? {x:saved.x,y:saved.y} : defaultPos);
      });
    });
    const maxGen = Math.max(0, ...gens);
    return { positions, width, height: Math.max(460, 230 + (maxGen + 1) * GENERATION_GAP_Y) };
  }
  function memoryPosition(personRecord, memory, index, total, nodePos) {
    if (memory.position && Number.isFinite(memory.position.x) && Number.isFinite(memory.position.y)) return memory.position;
    const angle = (-Math.PI / 2) + (index / Math.max(1,total)) * Math.PI * 2;
    return { x: nodePos.x + CARD_W/2 + Math.cos(angle)*145, y: nodePos.y + CARD_H/2 + Math.sin(angle)*108 };
  }
  function curveBetween(a,b) {
    const vertical = Math.abs(b.y-a.y) >= Math.abs(b.x-a.x);
    if (vertical) { const mid=(a.y+b.y)/2; return `M ${a.x+CARD_W/2} ${a.y+CARD_H} C ${a.x+CARD_W/2} ${mid}, ${b.x+CARD_W/2} ${mid}, ${b.x+CARD_W/2} ${b.y}`; }
    const mid=(a.x+b.x)/2; return `M ${a.x+CARD_W} ${a.y+CARD_H/2} C ${mid} ${a.y+CARD_H/2}, ${mid} ${b.y+CARD_H/2}, ${b.x} ${b.y+CARD_H/2}`;
  }
  function refreshConnectors() {
    const root=$('tree-svg').querySelector('.tree-root'); if(!root)return;
    const graph=getGraph(), positions=layoutGraph(graph).positions;
    root.querySelectorAll('.tree-link').forEach(path=>{
      const from=positions.get(path.dataset.from),to=positions.get(path.dataset.to); if(from&&to)path.setAttribute('d',curveBetween(from,to));
    });
    root.querySelectorAll('.memory-tether').forEach(path=>{
      const owner=positions.get(path.dataset.owner),record=person(path.dataset.owner),memory=record?.memories?.find(m=>m.id===path.dataset.memoryId);
      if(owner&&memory){const m=memoryPosition(record,memory,record.memories.indexOf(memory),record.memories.length,owner);path.setAttribute('d',`M ${owner.x+CARD_W/2} ${owner.y+CARD_H/2} Q ${(owner.x+CARD_W/2+m.x)/2} ${(owner.y+CARD_H/2+m.y)/2-12} ${m.x} ${m.y}`);}
    });
  }
  function pointerToRoot(event, width, height) {
    const svg=$('tree-svg'),point=svg.createSVGPoint();point.x=event.clientX;point.y=event.clientY;
    const local=point.matrixTransform(svg.getScreenCTM().inverse());
    return {x:(local.x-state.offset.x)/state.scale,y:(local.y-state.offset.y)/state.scale};
  }
  function beginObjectDrag(event, type, id, ownerId, element, position, width, height) {
    if(event.button!==0)return; event.preventDefault(); event.stopPropagation();
    if(type==='person'){state.selectedId=id;save();renderRecord();$('tree-svg').querySelectorAll('.node-group').forEach(n=>n.classList.toggle('selected',n.dataset.id===id));}
    else {state.selectedId=ownerId;save();renderRecord();}
    if(type==='person'){const owner=person(id);(owner?.memories||[]).forEach((m,i)=>{if(!m.position)m.position=memoryPosition(owner,m,i,owner.memories.length,position);});}
    const point=pointerToRoot(event,width,height);
    state.activeDrag={type,id,ownerId,element,startPoint:point,startPosition:{x:position.x,y:position.y},moved:false};
    $('tree-viewport').setPointerCapture(event.pointerId);
  }
  function renderTree() {
    const graph=getGraph(), svg=$('tree-svg'), empty=$('empty-state'); svg.replaceChildren();
    if (!graph.nodes.length) { empty.hidden=false; $('tree-title').textContent='Your family, taking shape'; return; }
    empty.hidden=true; $('tree-title').textContent=(person(state.selectedId)?.name || 'Family constellation')+' · lineage';
    const {positions,width,height}=layoutGraph(graph); svg.setAttribute('viewBox',`0 0 ${width} ${height}`); svg.setAttribute('preserveAspectRatio','xMidYMid meet');
    const defs=svgEl('defs'); const glow=svgEl('filter',{id:'nodeGlow',x:'-80%',y:'-80%',width:'260%',height:'260%'}); glow.appendChild(svgEl('feGaussianBlur',{stdDeviation:'5',result:'blur'})); const merge=svgEl('feMerge'); merge.appendChild(svgEl('feMergeNode',{in:'blur'})); merge.appendChild(svgEl('feMergeNode',{in:'SourceGraphic'})); glow.appendChild(merge); defs.appendChild(glow); svg.appendChild(defs);
    const root=svgEl('g',{transform:`translate(${state.offset.x} ${state.offset.y}) scale(${state.scale})`,class:'tree-root'}); svg.appendChild(root);
    graph.edges.forEach(edge=>{
      const fromId=edge.type==='parent'?edge.parentId:edge.personA, toId=edge.type==='parent'?edge.childId:edge.personB;
      const a=positions.get(fromId),b=positions.get(toId); if(!a||!b)return;
      const path=svgEl('path',{d:curveBetween(a,b),class:`tree-link ${edge.type==='partner'?'partner':edge.role==='mother'?'mother':edge.role==='father'?'father':''}`,'data-from':fromId,'data-to':toId}); root.appendChild(path);
    });
    graph.nodes.forEach(n=>{
      const p=n.person,pos=positions.get(p.id),memories=p.memories||[];
      memories.forEach((m,i)=>{
        const mp=memoryPosition(p,m,i,memories.length,pos);
        const tether=svgEl('path',{d:`M ${pos.x+CARD_W/2} ${pos.y+CARD_H/2} Q ${(pos.x+CARD_W/2+mp.x)/2} ${(pos.y+CARD_H/2+mp.y)/2-12} ${mp.x} ${mp.y}`,class:'memory-tether','data-owner':p.id,'data-memory-id':m.id}); root.appendChild(tether);
        const mg=svgEl('g',{transform:`translate(${mp.x} ${mp.y})`,class:'memory-node',tabindex:'0',role:'button','aria-label':'Memory: '+m.text,'data-memory-id':m.id});
        mg.appendChild(svgEl('circle',{cx:0,cy:0,r:9,class:'memory-orb'}));
        const title=svgEl('title'); title.textContent=m.text; mg.appendChild(title);
        mg.addEventListener('pointerdown',e=>beginObjectDrag(e,'memory',m.id,p.id,mg,mp,width,height));
        mg.addEventListener('click',e=>{e.stopPropagation();if(state.justDragged){state.justDragged=false;return;}state.selectedId=p.id;render();openMemoryDialog(m.id);});
        mg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();state.selectedId=p.id;render();openMemoryDialog(m.id);}});
        root.appendChild(mg);
      });
    });
    graph.nodes.forEach(n=>{
      const p=n.person,pos=positions.get(p.id),g=svgEl('g',{transform:`translate(${pos.x} ${pos.y})`,class:`node-group ${p.id===state.selectedId?'selected':''}`,tabindex:'0',role:'button','aria-label':'Select '+p.name,'data-id':p.id});
      g.appendChild(svgEl('circle',{cx:CARD_W/2,cy:CARD_H/2,r:53,class:'node-halo'})); g.appendChild(svgEl('rect',{width:CARD_W,height:CARD_H,rx:16,class:'node-card'}));
      const hue=hash(p.id)%2?'#d5a2d8':'#79c8d8'; if(p.photo){const clipId='clip-'+p.id.replace(/[^a-zA-Z0-9]/g,'');const defs=svg.querySelector('defs');const clip=svgEl('clipPath',{id:clipId});clip.appendChild(svgEl('circle',{cx:25,cy:41,r:17}));defs.appendChild(clip);g.appendChild(svgEl('image',{href:p.photo,x:8,y:24,width:34,height:34,preserveAspectRatio:'xMidYMid slice', 'clip-path':`url(#${clipId})`}));}else g.appendChild(svgEl('circle',{cx:20,cy:23,r:5,fill:hue,class:'node-dot'}));
      const name=svgEl('text',{x:p.photo?50:34,y:28,class:'node-name','pointer-events':'all'}); name.textContent=p.name.length>27?p.name.slice(0,26)+'…':p.name; const fullName=svgEl('title');fullName.textContent=p.name;name.appendChild(fullName);g.appendChild(name);
      const years=svgEl('text',{x:16,y:61,class:'node-years'}); years.textContent=[p.birth||'date unknown',p.death||''].filter(Boolean).join('  ·  '); g.appendChild(years);
      if(p.kin){const k=svgEl('text',{x:p.photo?50:34,y:45,class:'node-role'});k.textContent=p.kin.slice(0,26);g.appendChild(k);} if(p.death){const r=svgEl('text',{x:CARD_W-16,y:74,class:'node-role','text-anchor':'end'});r.textContent='✦ remembered';g.appendChild(r);}
      const count=(p.memories||[]).length; if(count){const badge=svgEl('circle',{cx:CARD_W-16,cy:13,r:9,class:'memory-count'});g.appendChild(badge);const t=svgEl('text',{x:CARD_W-16,y:16,class:'memory-count-text'});t.textContent=count;g.appendChild(t);}
      g.addEventListener('pointerdown',e=>beginObjectDrag(e,'person',p.id,null,g,pos,width,height));
      g.addEventListener('click',e=>{e.stopPropagation();if(state.justDragged){state.justDragged=false;return;}state.selectedId=p.id;save();render();});
      g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();state.selectedId=p.id;save();render();}});
      root.appendChild(g);
    });
  }
  function memoriesCount(p){return (p.memories||[]).length;}
  function kinLabel(relative, relation) { const g=relative?.gender; if(relation==='grandparent')return g==='woman'?'Grandmother':g==='man'?'Grandfather':'Grandparent';if(relation==='grandchild')return g==='woman'?'Granddaughter':g==='man'?'Grandson':'Grandchild';if(relation==='aunt-uncle')return g==='woman'?'Aunt':g==='man'?'Uncle':'Aunt / uncle';if(relation==='niece-nephew')return g==='woman'?'Niece':g==='man'?'Nephew':'Niece / nephew';if(relation==='sibling')return g==='woman'?'Sister':g==='man'?'Brother':'Sibling';if(relation==='cousin')return 'Cousin';return relation.replaceAll('-',' '); }
  function parentLabel(parent, role) { const g=parent?.gender; if(role==='mother')return 'Mother';if(role==='father')return 'Father';if(role==='adoptive')return g==='woman'?'Adoptive mother':g==='man'?'Adoptive father':'Adoptive parent';if(role==='step-parent')return g==='woman'?'Stepmother':g==='man'?'Stepfather':'Step-parent';if(role==='guardian')return 'Guardian';return g==='woman'?'Mother':g==='man'?'Father':'Parent'; }
  function renderRecord() {
    const p=person(state.selectedId),none=$('no-selection'),record=$('person-record'); none.hidden=!!p;record.hidden=!p;$('record-index').textContent=p?'ID · '+p.id.slice(-6).toUpperCase():'—';if(!p)return;
    $('person-avatar').textContent=p.photo?'':p.name.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase();$('person-avatar').style.backgroundImage=p.photo?`url(${p.photo})`:'';$('person-avatar').classList.toggle('has-photo',!!p.photo);$('person-name').textContent=p.name;$('person-years').textContent=[p.birth||'Birth unknown',p.death||'Living / not recorded'].join('  ·  ');
    $('person-tags').innerHTML='';if(p.kin)addTag('We call them “'+p.kin+'”');if(p.death)addTag('✦ Remembered');if(p.alias)addTag(p.alias);if(p.place)addTag(p.place);$('person-details').innerHTML='';[['GENDER',p.gender==='woman'?'Woman':p.gender==='man'?'Man':p.gender==='nonbinary'?'Non-binary':'Not specified'],['BIRTH',p.birth],['DEATH',p.death],['PLACE',p.place],['ALSO KNOWN AS',p.alias]].forEach(([label,value])=>{if(!value)return;const div=document.createElement('div');div.className='detail-item';const l=document.createElement('label');l.textContent=label;const s=document.createElement('span');s.textContent=value;div.append(l,s);$('person-details').appendChild(div);});
    $('person-notes').textContent=p.notes||'No life story has been added yet.';
    const memories=$('memory-list');memories.innerHTML='';if(!(p.memories||[]).length){const empty=document.createElement('p');empty.className='memory-empty';empty.textContent='No fragments preserved yet. A small detail can be worth keeping.';memories.appendChild(empty);}else p.memories.forEach(m=>{const item=document.createElement('div');item.className='memory-item';const text=document.createElement('button');text.className='memory-text';text.textContent=m.text;text.addEventListener('click',()=>openMemoryDialog(m.id));const del=document.createElement('button');del.className='memory-delete';del.textContent='×';del.title='Remove memory';del.addEventListener('click',()=>deleteMemory(m.id));item.append(text,del);memories.appendChild(item);});
    const connections=$('person-connections');connections.innerHTML='';const related=[];state.links.forEach(l=>{if(l.type==='parent'){if(l.childId===p.id)related.push([person(l.parentId),parentLabel(person(l.parentId),l.role)]);if(l.parentId===p.id){const child=person(l.childId);related.push([child,child?.gender==='woman'?'Daughter':child?.gender==='man'?'Son':'Child']);}}else if(l.type==='partner'&&(l.personA===p.id||l.personB===p.id)){const other=l.personA===p.id?l.personB:l.personA;related.push([person(other),l.endedAt?'Former '+partnerLabel(p.id,other).toLowerCase():partnerLabel(p.id,other),l]);}else if(l.type==='relative'&&(l.personA===p.id||l.personB===p.id)){const other=l.personA===p.id?l.personB:l.personA;const flip={grandparent:'grandchild',grandchild:'grandparent','aunt-uncle':'niece-nephew','niece-nephew':'aunt-uncle'};const rel=kinLabel(person(other),l.personA===p.id?l.relation:flip[l.relation]||l.relation);related.push([person(other),rel]);}});
    const parentIds=state.links.filter(l=>l.type==='parent'&&l.childId===p.id&&!['step-parent','guardian'].includes(l.role)).map(l=>l.parentId);state.people.filter(other=>other.id!==p.id).forEach(other=>{const shared=state.links.filter(l=>l.type==='parent'&&l.childId===other.id&&!['step-parent','guardian'].includes(l.role)).some(l=>parentIds.includes(l.parentId));if(shared&&!related.some(r=>r[0]?.id===other.id))related.push([other,kinLabel(other,'sibling')]);});
    if(!related.length){const msg=document.createElement('p');msg.className='person-notes';msg.textContent='No family connections recorded.';connections.appendChild(msg);}related.filter(x=>x[0]).forEach(([relative,label,link])=>{const b=document.createElement('button');b.className='connection';const name=document.createElement('span');name.textContent=relative.name;const type=document.createElement('small');type.textContent=(label+(link?.startedAt?' · since '+link.startedAt:'')+(link?.endedAt?' · ended '+link.endedAt:'')).toUpperCase();b.append(name,type);b.addEventListener('click',()=>{state.selectedId=relative.id;save();render();});connections.appendChild(b);});
  }
  function addTag(text){const tag=document.createElement('span');tag.className='tag';tag.textContent=text;$('person-tags').appendChild(tag);}
  function render(){ $('people-count').textContent=state.people.length;$('generation-count').textContent=getGraph().generations;renderTree();renderRecord();$('save-state').innerHTML='<i></i> Saved locally'; }

  function exportArchive(){const blob=new Blob([JSON.stringify(archivePayload(),null,2)],{type:'application/json'});downloadBlob(blob,'epistemic-loom-family-archive.json');showToast('JSON archive exported.');}
  function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
  function validateArchive(data){if(!Array.isArray(data.people)||!Array.isArray(data.links))throw new Error('This file does not contain a valid Loom archive.');const ids=new Set(data.people.map(p=>p.id));if(data.people.some(p=>!p.id||!p.name)||data.links.some(l=>l.type==='parent'? !ids.has(l.parentId)||!ids.has(l.childId):!ids.has(l.personA)||!ids.has(l.personB)))throw new Error('The archive contains incomplete or invalid connections.');const active=new Map();data.links.filter(l=>l.type==='partner'&&!l.endedAt).forEach(l=>[l.personA,l.personB].forEach(id=>active.set(id,(active.get(id)||0)+1)));if([...active.values()].some(n=>n>1))throw new Error('This archive contains more than one current partner for a person. Resolve those relationships before importing.');return {people:data.people.map(normalizePerson),links:data.links};}
  function applyArchive(data){const valid=validateArchive(data);state.people=valid.people;state.links=valid.links;setStyle(data.style);state.selectedId=state.people[0]?.id??null;state.offset={x:0,y:0};state.scale=1;save();render();}
  function importArchive(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(!confirm('Importing replaces the family archive currently saved on this device. Continue?'))return;applyArchive(data);showToast('Archive restored successfully.');}catch(e){showToast(e.message||'Could not import this file.');}};reader.readAsText(file);}

  // PNG metadata: the visible image is also a portable, self-contained archive.
  const encoder=new TextEncoder(),decoder=new TextDecoder();
  function crc32(bytes){let c=-1;for(let i=0;i<bytes.length;i++){c^=bytes[i];for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^-1)>>>0;}
  function u32(n){return new Uint8Array([(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255]);}
  function concat(parts){const size=parts.reduce((n,p)=>n+p.length,0),out=new Uint8Array(size);let offset=0;parts.forEach(p=>{out.set(p,offset);offset+=p.length;});return out;}
  function pngChunk(type,data){const t=encoder.encode(type),body=concat([t,data]),crc=u32(crc32(body));return concat([u32(data.length),body,crc]);}
  function addArchiveToPng(pngBytes){const signature=pngBytes.slice(0,8),parts=[signature];let offset=8,inserted=false;while(offset<pngBytes.length){const len=(pngBytes[offset]<<24)|(pngBytes[offset+1]<<16)|(pngBytes[offset+2]<<8)|pngBytes[offset+3],end=offset+12+len,type=decoder.decode(pngBytes.slice(offset+4,offset+8));if(type==='IEND'&&!inserted){const payload=encoder.encode('EpistemicLoom\0'+btoa(unescape(encodeURIComponent(JSON.stringify(archivePayload())))));parts.push(pngChunk('tEXt',payload));inserted=true;}parts.push(pngBytes.slice(offset,end));offset=end;}if(!inserted)throw new Error('Could not package the archive into the PNG image.');return concat(parts);}
  function extractArchiveFromPng(buffer){const bytes=new Uint8Array(buffer);if(bytes.length<8||decoder.decode(bytes.slice(1,4))!=='PNG')throw new Error('Please choose a PNG exported by Epistemic Loom.');let offset=8;while(offset+12<=bytes.length){const len=(bytes[offset]<<24)|(bytes[offset+1]<<16)|(bytes[offset+2]<<8)|bytes[offset+3],type=decoder.decode(bytes.slice(offset+4,offset+8)),data=bytes.slice(offset+8,offset+8+len);if(type==='tEXt'){const zero=data.indexOf(0);if(zero>0&&decoder.decode(data.slice(0,zero))==='EpistemicLoom'){const encoded=decoder.decode(data.slice(zero+1));return JSON.parse(decodeURIComponent(escape(atob(encoded))));}}offset+=12+len;if(type==='IEND')break;}throw new Error('This PNG has no embedded Loom archive. Use a lineage image downloaded from this application.');}
  function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));}
  function makeExportSvg(){
    const graph=getGraph(),{positions,width,height}=layoutGraph(graph);
    const parts=[`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><radialGradient id="bg"><stop stop-color="#14283a"/><stop offset="1" stop-color="#060b14"/></radialGradient><filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="100%" height="100%" fill="url(#bg)"/><g opacity=".16" fill="#8bc8d5">`];
    for(let i=0;i<220;i++){const x=hash('x'+i)%width,y=hash('y'+i)%height;parts.push(`<circle cx="${x}" cy="${y}" r="${(i%3)+.5}"/>`);}parts.push('</g>');
    graph.edges.forEach(e=>{const a=positions.get(e.type==='parent'?e.parentId:e.personA),b=positions.get(e.type==='parent'?e.childId:e.personB);if(!a||!b)return;const color=e.type==='partner'?'#e6c98a':e.role==='mother'?'#d5a2d8':e.role==='father'?'#79c8d8':'#8396aa';parts.push(`<path d="${curveBetween(a,b)}" fill="none" stroke="${color}" stroke-width="2" opacity=".65" ${e.type==='partner'?'stroke-dasharray="5 7"':''}/>`);});
    graph.nodes.forEach(n=>{const p=n.person,pos=positions.get(p.id);(p.memories||[]).forEach((m,i)=>{const mp=memoryPosition(p,m,i,p.memories.length,pos);parts.push(`<path d="M ${pos.x+CARD_W/2} ${pos.y+CARD_H/2} Q ${(pos.x+CARD_W/2+mp.x)/2} ${(pos.y+CARD_H/2+mp.y)/2-12} ${mp.x} ${mp.y}" fill="none" stroke="#a4d8d4" opacity=".4"/><circle cx="${mp.x}" cy="${mp.y}" r="8" fill="#d6b9e8" stroke="#f0dff9"/>`);});});
    graph.nodes.forEach(n=>{const p=n.person,pos=positions.get(p.id);parts.push(`<g transform="translate(${pos.x} ${pos.y})"><circle cx="${CARD_W/2}" cy="${CARD_H/2}" r="53" fill="none" stroke="#6eb6c3" opacity=".12"/><rect width="${CARD_W}" height="${CARD_H}" rx="17" fill="#142538" stroke="${p.id===state.selectedId?'#d8e7d9':'#527184'}" stroke-width="${p.id===state.selectedId?2.5:1.3}"/>${p.photo?`<defs><clipPath id="clip-${esc(p.id)}"><circle cx="25" cy="41" r="17"/></clipPath></defs><image href="${p.photo}" x="8" y="24" width="34" height="34" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-${esc(p.id)})"/>`:`<circle cx="21" cy="23" r="5" fill="${hash(p.id)%2?'#d5a2d8':'#79c8d8'}"/>`}<text x="${p.photo?50:35}" y="30" fill="#f1f5f8" font-family="Arial,sans-serif" font-size="12" font-weight="bold">${esc(p.name.length>27?p.name.slice(0,26)+'…':p.name)}</text><text x="16" y="61" fill="#a5b8c8" font-family="Arial,sans-serif" font-size="9">${esc([p.kin,p.birth||'date unknown',p.death||''].filter(Boolean).join(' · '))}</text></g>`);});
    parts.push(`<text x="32" y="${height-34}" fill="#d7e5e9" font-family="Georgia,serif" font-size="19">Epistemic Loom</text><text x="32" y="${height-16}" fill="#8299a8" font-family="Arial,sans-serif" font-size="9" letter-spacing="2">A RECORD OF WHERE WE COME FROM · ${state.people.length} PEOPLE · ${state.people.reduce((n,p)=>n+(p.memories||[]).length,0)} MEMORIES</text></svg>`);return parts.join('');
  }
  async function downloadLineageImage(){if(!state.people.length){showToast('Add at least one person before saving the lineage image.');return;}try{const svg=themed(makeExportSvg()),blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob);const img=new Image();img.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=img.naturalWidth*2;canvas.height=img.naturalHeight*2;const ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.drawImage(img,0,0);canvas.toBlob(async png=>{try{const raw=new Uint8Array(await png.arrayBuffer()),packed=addArchiveToPng(raw);downloadBlob(new Blob([packed],{type:'image/png'}),'epistemic-loom-lineage.png');showToast('Lineage image saved with its editable archive inside.');}catch(e){showToast(e.message||'Could not package image backup.');}},'image/png');}finally{URL.revokeObjectURL(url);}};img.onerror=()=>{URL.revokeObjectURL(url);showToast('Could not render the lineage image.');};img.src=url;}catch(e){showToast(e.message||'Could not create lineage image.');}}
  function importLineageImage(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=extractArchiveFromPng(reader.result);if(!confirm('Restore '+data.people.length+' people and their memories from this lineage image? This replaces the archive currently on this device.'))return;applyArchive(data);showToast('Family constellation restored from image. Keep growing it.');}catch(e){showToast(e.message||'Could not restore from this image.');}};reader.readAsArrayBuffer(file);}

  function zoom(factor){state.scale=Math.min(2.5,Math.max(.45,state.scale*factor));renderTree();}
  function bindPanZoom(){
    const viewport=$('tree-viewport');
    viewport.addEventListener('pointerdown',e=>{
      if(e.target.closest('.node-group,.memory-node'))return;
      state.dragging=true;state.dragStart={x:e.clientX,y:e.clientY,ox:state.offset.x,oy:state.offset.y};viewport.classList.add('dragging');viewport.setPointerCapture(e.pointerId);
    });
    viewport.addEventListener('pointermove',e=>{
      if(state.activeDrag){
        const svg=$('tree-svg'),vb=svg.viewBox.baseVal,point=pointerToRoot(e,vb.width,vb.height),drag=state.activeDrag;
        const dx=point.x-drag.startPoint.x,dy=point.y-drag.startPoint.y;
        if(Math.abs(dx)+Math.abs(dy)>2)drag.moved=true;
        const next={x:Math.max(18,Math.min(vb.width-CARD_W-18,drag.startPosition.x+dx)),y:Math.max(18,Math.min(vb.height-CARD_H-18,drag.startPosition.y+dy))};drag.element.setAttribute('transform',`translate(${next.x} ${next.y})`);
        if(drag.type==='person'){const p=person(drag.id);if(p)p.position=next;}else{const owner=person(drag.ownerId),m=owner?.memories?.find(x=>x.id===drag.id);if(m)m.position=next;}
        refreshConnectors();return;
      }
      if(!state.dragging)return;
      state.offset.x=state.dragStart.ox+(e.clientX-state.dragStart.x);state.offset.y=state.dragStart.oy+(e.clientY-state.dragStart.y);
      const g=$('tree-svg').querySelector('.tree-root');if(g)g.setAttribute('transform',`translate(${state.offset.x} ${state.offset.y}) scale(${state.scale})`);
    });
    const stop=(e)=>{
      if(state.activeDrag){const d=state.activeDrag;state.activeDrag=null;if(d.moved)save();else if(e.type==='pointerup'){if(d.type==='person')render();else openMemoryDialog(d.id);}}
      state.dragging=false;viewport.classList.remove('dragging');
    };
    viewport.addEventListener('pointerup',stop);viewport.addEventListener('pointercancel',stop);
    viewport.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.08:.92);},{passive:false});
  }
  function setStyle(key){
    const MOTTO={banyan:'Every branch remembers its root.',ink:'Drink the water, remember the source.',baobab:'Those who came before still shade us.',shajara:'A tree is known by its roots.',heirloom:'Keep their names by the fire.',marigold:'Remembered is never gone.'};
    state.style=MOTTO[key]?key:'banyan';document.documentElement.dataset.style=state.style;$('style-select').value=state.style;$('motto').textContent=MOTTO[state.style];
  }
  function themed(svg){const css=getComputedStyle(document.documentElement);[['bg','#14283a'],['bg','#060b14'],['card','#142538'],['ink','#f1f5f8'],['ink','#d7e5e9'],['mut','#a5b8c8'],['mut','#8299a8']].forEach(([v,hex])=>svg=svg.split(hex).join(css.getPropertyValue('--'+v).trim()));return svg;}
  function init(){load();setStyle(state.style);render();bindPanZoom();$('style-select').onchange=e=>{setStyle(e.target.value);save();};
    $('person-dialog').addEventListener('cancel',()=>state.pendingRelation=null);
    $('first-person-button').addEventListener('click',()=>openPersonDialog());$('guide-button').addEventListener('click',()=>$('guide-dialog').showModal());$('empty-guide-button').addEventListener('click',()=>$('guide-dialog').showModal());$('close-guide').addEventListener('click',()=>$('guide-dialog').close());$('add-first-right').addEventListener('click',()=>openPersonDialog());$('edit-person').addEventListener('click',()=>openPersonDialog(state.selectedId));$('add-relative').addEventListener('click',openRelationDialog);$('delete-person').addEventListener('click',removePerson);
    $('photo-input').addEventListener('change',e=>$('photo-status').textContent=e.target.files[0]?'Selected: '+e.target.files[0].name:'No new photograph selected.');$('person-form').addEventListener('submit',submitPerson);$('close-dialog').addEventListener('click',closePersonDialog);$('cancel-dialog').addEventListener('click',closePersonDialog);$('relation-form').addEventListener('submit',submitRelation);$('relation-type').addEventListener('change',updateRelationFields);$('co-parent-auto').addEventListener('change',updateRelationFields);$('close-relation').addEventListener('click',()=>$('relation-dialog').close());$('cancel-relation').addEventListener('click',()=>$('relation-dialog').close());
    $('memory-form').addEventListener('submit',submitMemory);$('close-memory').addEventListener('click',()=>$('memory-dialog').close());$('cancel-memory').addEventListener('click',()=>$('memory-dialog').close());$('add-memory').addEventListener('click',()=>openMemoryDialog());$('seed-memory').addEventListener('click',()=>openMemoryDialog());
    $('export-button').addEventListener('click',exportArchive);$('import-button').addEventListener('click',()=>$('import-file').click());$('import-file').addEventListener('change',e=>{importArchive(e.target.files[0]);e.target.value='';});$('download-image-button').addEventListener('click',downloadLineageImage);$('import-image-button').addEventListener('click',()=>$('import-image-file').click());$('import-image-file').addEventListener('change',e=>{importLineageImage(e.target.files[0]);e.target.value='';});
    $('zoom-in').addEventListener('click',()=>zoom(1.2));$('zoom-out').addEventListener('click',()=>zoom(.83));$('zoom-reset').addEventListener('click',()=>{state.scale=1;state.offset={x:0,y:0};renderTree();});
  }
  document.addEventListener('DOMContentLoaded',init);
})();
