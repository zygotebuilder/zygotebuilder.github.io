(() => {
 const root=document.getElementById('collection');
 fetch('manifest.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('manifest unavailable');return r.json()}).then(items=>{
  if(!Array.isArray(items)||!items.length)return; root.replaceChildren();
  items.slice().sort((a,b)=>(b.published_at||'').localeCompare(a.published_at||'')).forEach(item=>{
   if(!item || !/^[a-f0-9-]{36}$/i.test(item.id||'')) return;
   const card=document.createElement('article');card.className='card';
   const tag=document.createElement('div');tag.className='tag';tag.textContent=item.domain||'Community experiment';
   const title=document.createElement('h2');title.textContent=item.title||'Community experiment';
   const description=document.createElement('p');description.textContent=item.objective||'An interactive experiment made from a community idea.';
   const link=document.createElement('a');link.href=`./idea-${item.id}/`;link.textContent='Explore experiment ↗';
   card.append(tag,title,description,link);root.append(card);
  });
 }).catch(()=>{root.textContent='The collection could not be loaded right now.'});
})();
