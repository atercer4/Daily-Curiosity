const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{
 const [v,mode]=process.argv.slice(2); const fps=30, dur=12.5;
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
 await p.goto('file://'+path.resolve('render.html')+'?v='+v); await p.evaluate(()=>document.fonts.ready);
 if(mode==='snap'){ for(const t of [2.6,3.4,5.0,8.5,10.4,12]){await p.evaluate(t=>render(t),t);await p.screenshot({path:`snap_${v}_${t}.png`,scale:'css'});} }
 else { const dir=`frames_${v}`; fs.mkdirSync(dir,{recursive:true});
  for(let i=0;i<Math.round(fps*dur);i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:`${dir}/${String(i).padStart(4,'0')}.png`});} }
 await b.close();})();
