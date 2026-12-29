import {chromium} from 'playwright';import fs from 'fs';import {srv} from './server.mjs';
const out=process.argv[2];fs.mkdirSync(out+'/screenshots',{recursive:true});
await new Promise(r=>srv.listen(8123,r));
const b=await chromium.launch();
const errs=[];const res=[];let live;const only=process.argv[3]?.split(',');let next=0;
async function worker(){const cx=await b.newContext({viewport:{width:1700,height:950}});const pg=await cx.newPage();pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('http://localhost:8123/');await pg.waitForTimeout(1500);
await pg.addScriptTag({content:fs.readFileSync('cases.js','utf8')});
const n=await pg.evaluate(()=>CASES.length);
live=await pg.evaluate(()=>liveInputs());
for(let i;(i=next++)<n;){const op=await pg.evaluate(i=>({id:CASES[i][0],sw:CASES[i][4]}),i);if(only&&!only.includes(op.id))continue;
 const r=await pg.evaluate(i=>loadCase(i),i);r.snaps=[];
 const toggle=on=>pg.evaluate(([t,on])=>{const p=parts.find(p=>p.type===t);if(t==='micro')p.props.latched=on;else p.props.pos=on?1:0;commit();},[op.sw,on]);
 r.snaps.push(await pg.evaluate(()=>snap('before run')));
 if(r.code){await pg.evaluate(()=>{setPane('code');runCode();});await pg.waitForTimeout(2200);r.runStarted=await pg.evaluate(()=>!!mpRun);r.snaps.push(await pg.evaluate(()=>snap('running')));}
 await pg.screenshot({path:`${out}/screenshots/${op.id}.png`});
 if(op.sw){await toggle(true);await pg.waitForTimeout(600);r.snaps.push(await pg.evaluate(()=>snap('switch operated')));await toggle(false);await pg.waitForTimeout(300);r.snaps.push(await pg.evaluate(()=>snap('switch back')));}
 if(r.code){if(await pg.evaluate(()=>!!mpRun)){await pg.waitForFunction(()=>!mpRun,null,{timeout:15000}).catch(()=>{});}
  await pg.evaluate(()=>setPane('code'));r.console=await pg.evaluate(()=>[...con.children].map(d=>d.classList.contains('ccard')?'[CARD] '+d.textContent:d.textContent));r.editorMark=await pg.evaluate(()=>errLine?`line ${errLine}: ${errMsg}`:'');
  const seen={};r.console=r.console.filter(t=>(seen[t]=(seen[t]||0)+1)<=1);if(r.console.length>25)r.console=[...r.console.slice(0,20),'…',...r.console.slice(-3)];
  await pg.screenshot({path:`${out}/screenshots/${op.id}-code.png`});}
 r.statusLog=await pg.evaluate(()=>statusLog);r.i=i;res.push(r);}}
await Promise.all([1,2,3,4,5].map(worker));res.sort((a,b)=>a.i-b.i);
fs.writeFileSync(out+'/raw.json',JSON.stringify({errs,live,res},null,1));
await b.close();srv.close();console.log('errors',errs);
