(() => {
 'use strict';
 const KEY='eomscholar-appearance-v1',themes={dark:'#0c1524',sage:'#edf3ee',blue:'#edf2f7',stone:'#f2f0eb'};
 function apply(value,persist=false){
  const id=Object.hasOwn(themes,value)?value:'dark';
  document.documentElement.dataset.appearance=id;
  document.documentElement.classList.toggle('dark',id==='dark');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',themes[id]);
  document.querySelectorAll('[data-appearance-picker]').forEach(select=>select.value=id);
  if(persist)try{localStorage.setItem(KEY,id);}catch(_){}
 }
 let initial='dark';try{initial=localStorage.getItem(KEY)||initial;}catch(_){}apply(initial);
 document.addEventListener('DOMContentLoaded',()=>apply(document.documentElement.dataset.appearance),{once:true});
 document.addEventListener('change',event=>{if(event.target.matches('[data-appearance-picker]'))apply(event.target.value,true);});
 document.addEventListener('click',event=>{if(event.target.closest('#customize-panel button[data-group="theme"]'))apply('dark',true);});
 window.addEventListener('storage',event=>{if(event.key===KEY)apply(event.newValue||'dark');});
})();
