import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const root=process.cwd(),src=path.join(root,'work/source'),out=path.join(root,'outputs/scholar-distilled'),dist=path.join(out,'dist');
const tree=JSON.parse(fs.readFileSync('work/site-assessment/source-tree.json','utf8'));
const write=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s);};
const copy=p=>{const target=path.join(dist,p);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(path.join(src,p),target);};
const retained=new Set(['calendar','certificates','checkup','epi-pbl','fitness','forms','games','guides','health','iarc','ilo','ladou','laws','notes','review']);
const shared=new Set(['cases/maternal-snippets.js','cases/maternal-snippets.json','cases/cases.css','calculator/aaos.js','calculator/aaos.json','calculator/calculator.js','calculator/taiwan-calendar.json','calculator/overload.js','calculator/california.js','calculator/impairment.js','calculator/calculator.css','calculator/aaos.css','calculator/overload.css','calculator/california.css','calculator/impairment.css','sync/store.js','reader-tables.js','reader-wide-tables.js','reader-performance.js','reader-top.js','reader-top.css','reader-layout.css','peek-glass.js','peek-glass.css','customize.js','customize.css','assets/tailwind.css']);
shared.add('glass-layer.js');
const files=tree.tree.filter(x=>retained.has(x.path.split('/')[0])||shared.has(x.path));
const verified=[];
for(const entry of tree.tree){
 const p=path.join(src,entry.path);if(!fs.existsSync(p))throw Error('快照缺檔 '+entry.path);
 const b=fs.readFileSync(p),sha=crypto.createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');
 if(sha!==entry.sha)throw Error('來源校驗失敗 '+entry.path);
}
for(const f of files){copy(f.path);verified.push({...f,role:shared.has(f.path)?'shared-dependency':'retained-module'});}
// Remove pure entertainment from the shared professional exercise router.
const mini=path.join(dist,'games/minigames.js');let game=fs.readFileSync(mini,'utf8');
game=game.replace("g2048:'2048',mines:'踩地雷',",'').replace('g2048:play2048,mines:playMines,','').replace("if(!PLAY[id])id='g2048';","if(!PLAY[id])id='iarcquiz';");
const start=game.indexOf(' function play2048('),end=game.indexOf(' /* ---------- 共用：選擇題 ---------- */');
if(start<0||end<start)throw Error('無法定位純遊戲區塊');game=game.slice(0,start)+game.slice(end);game=game.replace(' function show(id){',' async function show(id){').replace('const r=PLAY[id]();','const r=await PLAY[id]();');write(mini,game);
const customize=path.join(dist,'customize.js');write(customize,fs.readFileSync(customize,'utf8').replace('所有設定會跟著帳號同步到其他裝置；上傳的圖片只存在這台裝置。','設定與上傳的圖片僅保留於本次頁面，重新整理後清空。'));
const calendar=path.join(dist,'calendar/calendar.js');let cal=fs.readFileSync(calendar,'utf8');
cal=cal.replace('<section class="cal-patient-section" aria-labelledby="cal-patients-title">','<section class="cal-patient-section" aria-labelledby="cal-patients-title" hidden>').replace('<a href="#cases">個案追蹤</a>','');write(calendar,cal);
const original=fs.readFileSync(path.join(src,'index.html'),'utf8');
write(path.join(dist,'original-base.css'),[...original.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n'));
for(const name of ['index.html','shell.css','shell.js','knowledge.html','knowledge.js','appearance.css','appearance.js','favicon.svg'])copyGenerated(name);
function copyGenerated(name){write(path.join(dist,name),fs.readFileSync(path.join(root,'work/site-shell',name),'utf8'));}
const manifest={source:'https://github.com/binusa101106159-oss/workspace_blank',sourceCommit:tree.sha,date:'2026-12-02',sourceFilesVerified:tree.tree.length,retainedFiles:verified.length,excluded:['Wordle','Crossword','Sudoku','2048','踩地雷','計算機頁面','個案追蹤','AMA'],storage:'page-memory-only',files:verified};
for(const f of verified)f.outputSha256=crypto.createHash('sha256').update(fs.readFileSync(path.join(dist,f.path))).digest('hex');
write(path.join(dist,'knowledge/source-manifest.json'),JSON.stringify(manifest,null,2));
write(path.join(out,'source-manifest.json'),JSON.stringify(manifest,null,2));
// Knowledge exports are deterministic representations of source JSON, not invented summaries.
const mdDir=path.join(out,'knowledge'),groups=new Map();let records=0;
const cleanHtml=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
function strings(value,result=[],key=''){
 if(typeof value==='string'&&value.trim()){result.push((key?key+': ':'')+cleanHtml(value));}
 else if(Array.isArray(value))value.forEach((v,i)=>strings(v,result,'['+(i+1)+']'));
 else if(value&&typeof value==='object')Object.entries(value).forEach(([k,v])=>strings(v,result,k));
 else if(value!==null&&value!==undefined)result.push(key+': '+value);
 return result;
}
function titleOf(data,f){return data.title||data.name||data.label||data.heading||f;}
for(const f of files.filter(f=>f.path.endsWith('.json'))){
 if(/(?:import-manifest|roster|taiwan-calendar)\.json$/.test(f.path))continue;
 const data=JSON.parse(fs.readFileSync(path.join(src,f.path),'utf8')),module=f.path.startsWith('cases/')?'maternal':f.path.split('/')[0];
 const text=strings(data).join('\n'),title=String(titleOf(data,f.path));
 const url=`https://github.com/binusa101106159-oss/workspace_blank/blob/${tree.sha}/${f.path}`;
 const parts=(module==='notes'||module==='review')?data.items:module==='iarc'?data.entries:module==='forms'?data.forms:module==='certificates'?data.templates:null;
 const rows=parts||[data];if(!groups.has(module))groups.set(module,[]);
 rows.forEach((item,i)=>{const itemTitle=String(item.title||item.name||item.text?.slice(0,100)||title);const record={id:f.path+(parts?'#'+(item.id||i+1):''),module,title:itemTitle,source:url,sha:f.sha,text:parts?strings(item).join('\n'):text};groups.get(module).push(record);records++;});
 const doc='# '+title+'\n\n來源：'+url+'\n\n原始 JSON：'+f.path+'\n\n以下為來源欄位的文字抽取；結構化原文以網站所附 JSON 為準。\n\n```text\n'+text.replaceAll('```','ˋˋˋ')+'\n```\n';
 write(path.join(mdDir,f.path.replace(/\.json$/,'.md')),doc);
}
for(const f of files.filter(f=>f.path.startsWith('epi-pbl/')&&f.path.endsWith('.html'))){const raw=fs.readFileSync(path.join(src,f.path),'utf8'),title=cleanHtml(raw.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||f.path),record={id:f.path,module:'epi-pbl',title,source:`https://github.com/binusa101106159-oss/workspace_blank/blob/${tree.sha}/${f.path}`,sha:f.sha,text:cleanHtml(raw)};if(!groups.has(record.module))groups.set(record.module,[]);groups.get(record.module).push(record);records++;write(path.join(mdDir,f.path.replace('.html','.md')),'# '+title+'\n\n來源：'+record.source+'\n\n'+record.text+'\n');}
const clinical=require(path.join(src,'forms/clinical.js')),midas=require(path.join(src,'forms/midas.js')),engine=require(path.join(src,'checkup/engine.js'));
const derived=[['forms/clinical.js','MMSE 與 MSE 欄位定義',{mmseItems:clinical.mmseItems,mseSections:clinical.sections}],['forms/midas.js','MIDAS 題目定義',{items:midas.items}],['checkup/engine.js','健檢引擎參考值與規則快照',{version:engine.VERSION,referenceProfile:engine.referenceProfile,urineNames:engine.urineNames,groupLists:engine.groupLists}]];
for(const [sourceFile,title,data]of derived){const name=sourceFile.replaceAll('/','-').replace('.js','.json'),record={id:'derived/'+name,module:sourceFile.split('/')[0],title,source:`https://github.com/binusa101106159-oss/workspace_blank/blob/${tree.sha}/${sourceFile}`,sha:tree.tree.find(x=>x.path===sourceFile).sha,text:strings(data).join('\n')};groups.get(record.module).push(record);records++;write(path.join(dist,'knowledge/derived',name),JSON.stringify(data,null,2));write(path.join(mdDir,'derived',name.replace('.json','.md')),'# '+title+'\n\n來源：'+record.source+'\n\n```json\n'+JSON.stringify(data,null,2)+'\n```\n');}
const index=[];for(const [module,rows]of groups){write(path.join(dist,'knowledge',module+'.json'),JSON.stringify(rows));index.push({module,count:rows.length,bytes:Buffer.byteLength(JSON.stringify(rows)),file:module+'.json'});}
write(path.join(dist,'knowledge/index.json'),JSON.stringify({commit:tree.sha,records,groups:index},null,2));
write(path.join(out,'knowledge-records.jsonl'),[...groups.values()].flat().map(x=>JSON.stringify(x)).join('\n')+'\n');
const counts=Object.fromEntries(index.map(x=>[x.module,x.count]));
write(path.join(out,'inventory.json'),JSON.stringify({counts,records,files:verified.length,commit:tree.sha},null,2));
console.log(JSON.stringify({verified:tree.tree.length,retained:files.length,records,counts}));
