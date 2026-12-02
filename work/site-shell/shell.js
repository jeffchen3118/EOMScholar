(() => {
 'use strict';
 const routes={
  forms:{label:'表單',api:'ScholarForms',files:['calculator/aaos.js','forms/clinical.js','forms/midas.js','forms/guide-forms.js','forms/forms.js'],css:['forms/forms.css']},
  certificates:{label:'診斷書',api:'ScholarCertificates',files:['certificates/certificates.js'],css:['certificates/certificates.css']},
  laws:{label:'法規',api:'ScholarLaws',files:['laws/numerals.js','laws/effective.js','laws/laws.js','laws/search.js'],css:['laws/laws.css','laws/search.css'],class:'lx-app'},
  guides:{label:'指引',api:'ScholarGuides',files:['guides/table-layout.js','guides/guides.js'],css:['guides/guides.css'],class:'gx-app'},
  checkup:{label:'健檢報告',api:'ScholarCheckup',files:['checkup/engine.js','checkup/parser.js','checkup/checkup.js'],css:['checkup/checkup.css']},
  health:{label:'特做',api:'ScholarHealth',files:['health/health.js'],css:['health/health.css'],class:'hx-app'},
  iarc:{label:'IARC',api:'ScholarIARC',files:['iarc/iarc.js'],css:['iarc/iarc.css']},
  study:{label:'職專'},
  review:{label:'每日複習信',api:'ScholarReview',files:['review/review.js'],css:['review/review.css'],class:'rv-app',study:true},
  notes:{label:'職專共筆',api:'ScholarNotes',files:['notes/notes.js'],css:['notes/notes.css'],class:'nt-app',study:true},
  ilo:{label:'ILO',api:'ScholarILO',files:['ilo/ilo.js'],css:['ilo/ilo.css'],study:true},
  ladou:{label:'LaDou',api:'ScholarLadou',files:['ladou/ladou.js'],css:['ladou/ladou.css'],class:'ladou-app',study:true},
  fitness:{label:'Fitness for Work',api:'ScholarFitness',files:['fitness/fitness.js'],css:['fitness/fitness.css'],class:'fitness-app',study:true},
  maternal:{label:'母保罐頭',api:'ScholarMaternalSnippets',files:['cases/maternal-snippets.js'],css:['cases/cases.css']},
  games:{label:'互動練習'},
  iarcquiz:{label:'IARC 分級',game:true},lawmatch:{label:'法規條次',game:true},connect:{label:'職醫 Connections',game:true},lawcloze:{label:'條文填空',game:true},mistakes:{label:'錯題本',game:true},daily:{label:'每日一題',game:true},
  customize:{label:'自訂',api:'ScholarCustomize',files:['customize.js'],css:['customize.css']},
  calendar:{label:'行事曆',api:'ScholarCalendar',files:['calculator/calculator.js','calendar/calendar.js'],css:['calendar/calendar.css']}
 };
 const loaded=new Map(),styles=new Set(),nav=document.getElementById('scholar-game-tabs'),study=document.getElementById('study-nav'),panels=document.getElementById('panels'),status=document.getElementById('route-status');let active=null,ticket=0;
 const panelOf=id=>routes[id].game?'minigames':id;
 const gamesNav=document.getElementById('games-nav');
 for(const [id,r]of Object.entries(routes)){
  const a=document.createElement('a');a.href='#'+id;a.textContent=r.label;a.id=(r.study?'study-section-':'game-tab-')+id;a.dataset.gameTab=id;
  (r.study?study:r.game?gamesNav:nav).append(a);
  if(id==='study'||id==='games'||(r.game&&document.getElementById('minigames-panel')))continue;
  const p=document.createElement('main');p.id=panelOf(id)+'-panel';p.className='sg-app '+(r.class||'');p.hidden=true;p.setAttribute('aria-label',r.game?'職醫練習':r.label);panels.append(p);
 }
 function css(file){if(styles.has(file))return;styles.add(file);const l=document.createElement('link');l.rel='stylesheet';l.href=file;document.head.append(l);}
 function script(file){if(!loaded.has(file))loaded.set(file,new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=file;s.onload=resolve;s.onerror=()=>{loaded.delete(file);s.remove();reject(Error('無法載入 '+file));};document.head.append(s);}));return loaded.get(file);}
 async function open(){
  let id=location.hash.slice(1)||'forms';if(id==='study')id='review';if(id==='games')id='iarcquiz';if(!Object.hasOwn(routes,id))id='forms';
  const turn=++ticket,r=routes[id];
  if(active&&routes[active]){const old=routes[active];window[old.game?'ScholarMiniGames':old.api]?.hide?.();}
  active=id;document.body.dataset.game=id;document.title=r.label+' · Scholar 職醫精選';
  study.hidden=!r.study;gamesNav.hidden=!r.game;document.querySelectorAll('#panels>main').forEach(p=>p.hidden=p.id!==panelOf(id)+'-panel');
  document.querySelectorAll('[data-game-tab]').forEach(a=>{const selected=a.dataset.gameTab===id||(a.dataset.gameTab==='study'&&r.study)||(a.dataset.gameTab==='games'&&r.game);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  const p=document.getElementById(panelOf(id)+'-panel');p.setAttribute('aria-labelledby',(r.study?'study-section-':'game-tab-')+id);
  status.textContent='';status.replaceChildren();
  try{
   for(const f of r.css||[])css(f);
   if(r.game){css('games/minigames.css');await script('games/logic.js');await script('games/minigames.js');if(turn!==ticket)return;await window.ScholarMiniGames.show(id);}
   else{for(const f of r.files||[])await script(f);if(turn!==ticket)return;await window[r.api].show();}
  }catch(e){if(turn!==ticket)return;status.textContent=e.message+'。';const b=document.createElement('button');b.textContent='重試';b.onclick=open;status.append(b);console.error(e);}
 }
 async function start(){
  for(const f of ['reader-top.css','reader-layout.css','peek-glass.css'])css(f);
  for(const f of ['reader-tables.js','reader-wide-tables.js','reader-performance.js','reader-top.js','glass-layer.js','peek-glass.js'])await script(f);
  window.addEventListener('hashchange',open);await open();
 }
 start().catch(e=>{status.textContent='啟動失敗：'+e.message;console.error(e);});
})();
