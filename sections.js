(()=>{
 document.addEventListener('keydown',event=>{if(event.key==='Tab')document.documentElement.classList.add('keyboard-nav')},true);
 document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('keyboard-nav'),true);
 const ids=['scenes','procedures','sources'];
 const controls=new Map();
 ids.forEach(id=>{
  const section=document.getElementById(id),head=section.querySelector(':scope > .sectionhead');
  const content=document.createElement('div');content.id='content-'+id;content.className='section-content';content.hidden=true;
  const search=head.querySelector('input');if(search)content.append(search);
  while(head.nextSibling)content.append(head.nextSibling);
  const heading=head.querySelector('h2'),title=heading.textContent;
  const button=document.createElement('button');button.type='button';button.className='section-heading-toggle';button.setAttribute('aria-controls',content.id);button.setAttribute('aria-expanded','false');button.textContent=title;
  heading.replaceChildren(button);head.classList.add('collapsible-heading');
  const icon=document.createElement('span');icon.className='section-indicator';icon.setAttribute('aria-hidden','true');icon.textContent='+';head.append(icon);
  section.append(content);controls.set(id,{button,content,icon});
  button.addEventListener('click',event=>{setOpen(id,content.hidden);if(event.detail>0)button.blur()});
 });
 function setOpen(id,open){const item=controls.get(id);if(!item)return;item.content.hidden=!open;item.button.setAttribute('aria-expanded',String(open));item.button.closest('.collapsible-heading').classList.toggle('is-expanded',open);item.icon.textContent=open?'−':'+'}
 document.addEventListener('click',event=>{const link=event.target.closest('a[href^="#"]');if(!link)return;const id=link.getAttribute('href').slice(1);if(controls.has(id))setOpen(id,true)});
 function openHash(){const id=decodeURIComponent(location.hash.slice(1));if(controls.has(id))setOpen(id,true)}
 window.addEventListener('hashchange',openHash);openHash();
})();
