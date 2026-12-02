const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve('outputs/scholar-distilled/dist');let checks=0;const check=fn=>{fn();checks++;};
const forms=require(root+'/forms/forms.js'),scores=require(root+'/calculator/aaos.js'),clinical=require(root+'/forms/clinical.js'),midas=require(root+'/forms/midas.js'),guide=require(root+'/forms/guide-forms.js'),iarc=require(root+'/iarc/iarc.js'),games=require(root+'/games/logic.js');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
check(()=>assert.equal(forms.scoreBSRS([1,1,1,1,1,4]).total,5));
for(const [sum,level]of [[0,'身心適應狀況良好'],[6,'輕度情緒困擾'],[10,'中度情緒困擾'],[15,'重度情緒困擾']])check(()=>{const a=Array(5).fill(0);for(let i=0,n=sum;i<5;i++){a[i]=Math.min(4,n);n-=a[i];}assert.equal(forms.scoreBSRS([...a,0]).level,level);});
check(()=>assert.equal(forms.scoreBSRS([null,1,1,1,1,0]).ready,false));
check(()=>assert.throws(()=>forms.scoreBSRS([5,0,0,0,0,0])));
check(()=>assert.equal(scores.scoreQuickDASH(Array(11).fill(1)).score,0));
check(()=>assert.equal(scores.scoreQuickDASH([...Array(10).fill(5),null]).score,100));
check(()=>assert.equal(scores.scoreQuickDASH([...Array(9).fill(1),null,null]).ready,false));
check(()=>assert.equal(scores.scoreAAOS(Array(7).fill(1),read('calculator/aaos.json')).displayScore,100));
check(()=>assert.equal(forms.scorePDQ(Array(15).fill(10)).level,'Extreme'));
check(()=>assert.equal(clinical.scoreMMSE(Object.fromEntries(clinical.mmseItems.map(i=>[i.id,i.max]))).total,30));
check(()=>assert.equal(clinical.scoreMMSE({}).ready,false));
for(const [total,grade]of [[5,'I'],[6,'II'],[11,'III'],[21,'IV']])check(()=>assert.equal(midas.scoreMIDAS([total,0,0,0,0,null,null]).grade,grade));
check(()=>assert.equal(midas.scoreMIDAS([0,0,0,0,0,20,10]).total,0));
const burnout=read('forms/guide-forms.json').forms.find(f=>f.id==='burnout');
check(()=>{const v=Object.fromEntries([...Array.from({length:6},(_,i)=>['p'+(i+1),1]),...Array.from({length:7},(_,i)=>['w'+(i+1),i===6?5:1])]);assert.equal(guide.scoreBurnout(burnout,v).personal.score,100);assert.equal(guide.scoreBurnout(burnout,v).work.score,100);});
check(()=>{const rows=iarc.createIndex(read('iarc/data.json'))('asbestos','1');assert(rows.length>0);assert(rows.every(r=>r.group==='1'));});
check(()=>assert.equal(games.taipeiDate(new Date('2026-12-01T16:01:00Z')),'2026-12-02'));
check(()=>assert.equal(games.previousDate('2026-03-01'),'2026-02-28'));
check(()=>{const a=games.addMistake([], 'iarcquiz','x');assert.equal(games.dropMistake(a,'iarcquiz','x').length,0);});
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(path.join(dir,d.name)):[path.join(dir,d.name)]);}
const files=walk(root),missing=[];let jsonFiles=0,jsFiles=0;
for(const f of files){if(f.endsWith('.js')){cp.execFileSync(process.execPath,['--check',f],{stdio:'pipe'});jsFiles++;}if(!f.endsWith('.json')||f.includes('/knowledge/'))continue;const raw=fs.readFileSync(f,'utf8');JSON.parse(raw);jsonFiles++;
 for(const m of raw.matchAll(/(?:src|file)\\?"?\s*[:=]\s*\\?"([^"\\]+\.(?:png|jpg|jpeg|webp|svg|json))/g)){const ref=m[1];if(/^(https?:|data:|#)/.test(ref))continue;const candidates=[path.join(root,ref),path.resolve(path.dirname(f),ref),path.join(root,path.relative(root,f).split(path.sep)[0],"attach/img",ref),path.join(root,"laws/annex/img",ref),path.join(root,"ilo/images",ref)];if(!candidates.some(p=>fs.existsSync(p)))missing.push({file:path.relative(root,f),ref});}
}
const report={checks,jsonFiles,jsFiles,missingAssetReferences:missing,sourceCommit:read('knowledge/source-manifest.json').sourceCommit};
fs.writeFileSync('outputs/scholar-distilled/verification.json',JSON.stringify(report,null,2));console.log(JSON.stringify({...report,missingAssetReferences:missing.slice(0,10),missingCount:missing.length},null,2));assert.equal(missing.length,0,'Missing source assets');
