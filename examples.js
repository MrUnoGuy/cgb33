(()=>{
 const grid=document.querySelector('.examples-grid');if(!grid)return;
 grid.addEventListener('click',event=>{
  const button=event.target.closest('.example-item');if(!button||!grid.contains(button))return;
  const panel=document.getElementById(button.getAttribute('aria-controls'));if(!panel)return;
  const opening=panel.hidden;panel.hidden=!opening;button.setAttribute('aria-expanded',String(opening));button.querySelector('span').textContent=opening?'−':'+';
 });
})();
