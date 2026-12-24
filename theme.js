(()=>{
 const root=document.documentElement,toggle=document.querySelector('.theme-toggle'),modal=document.querySelector('.account-dialog'),open=document.querySelector('.account-toggle');
 function sync(){let dark=root.dataset.theme==='dark';toggle.setAttribute('aria-pressed',String(dark));toggle.setAttribute('aria-label',dark?'Включить светлую тему':'Включить ночную тему');toggle.innerHTML=dark?'☀ <span>День</span>':'☾ <span>Ночь</span>'}
 toggle.addEventListener('click',()=>{if(root.dataset.theme==='dark')delete root.dataset.theme;else root.dataset.theme='dark';try{localStorage.setItem('pulse-theme',root.dataset.theme==='dark'?'dark':'light')}catch{}sync()});sync();
 open.addEventListener('click',()=>{if(typeof modal.showModal==='function')modal.showModal();else modal.setAttribute('open','')});function close(){if(typeof modal.close==='function'&&modal.open)modal.close();else modal.removeAttribute('open')};modal.querySelector('.dialog-close').addEventListener('click',close);modal.querySelector('.dialog-ok').addEventListener('click',close);
})();
