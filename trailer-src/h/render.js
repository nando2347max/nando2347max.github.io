const L=require('./lib.js'),fs=require('fs');const S=require('./shots.js');const NEED=JSON.parse(require('fs').readFileSync('../cut2.json','utf8')).need;S.forEach(x=>{if(NEED[x.id])x.n=NEED[x.id]});
const only=process.argv[2]?process.argv[2].split(','):null;
(async()=>{const {b,pg}=await L.open();let sess='';
 for(const sh of S){if(only&&!only.includes(sh.id))continue;const dir='frames/'+sh.id;
  const need=sh.freeze?1:sh.n;if(!only&&fs.existsSync(dir)&&fs.readdirSync(dir).length>=need){console.log('skip',sh.id);continue}
  fs.mkdirSync(dir,{recursive:true});const key=sh.s.who+':'+sh.s.lvl;const t0=Date.now();
  if(key!==sess||(sh.at===null&&!sess)){await pg.evaluate(([w,l])=>__start(w,l,77),[sh.s.who,sh.s.lvl]);sess=key}
  if(sh.wait)await pg.waitForTimeout(sh.wait);
  await pg.evaluate((sh)=>{var c=__skCtx;window.__skWide=sh.wide?1:0;try{c.getSt()._wd=0}catch(e){}if(window.__ysv!==undefined){try{c.PB.g.userData.olYS=window.__ysv}catch(e){}window.__ysv=undefined}window.__god=1;if(!sh.keepFx){var s0=c.getSt();s0.chick=0;s0.jet=0;try{c.named.balloon.visible=false}catch(e){}try{ckStop(0)}catch(e){}}if(sh.pre0)(new Function(sh.pre0))();if(sh.at!=null){c.jump(sh.at);window.__god=1}if(sh.lane!=null)__lane(sh.lane);
    __cfg.ghost=sh.ghost?JSON.parse(JSON.stringify(sh.ghost)):null;__cfg.ap=sh.ap!==false;__cfg.hideT=sh.hide!==false;
    var tS=__cfg.t+sh.pre;__cfg.ev=(sh.pr||[]).map(function(e){return [tS+e[0],new Function('st','c',e[1])]}).sort(function(a,b){return a[0]-b[0]});
    window.__norender=1;__shot=null},sh);
  await L.step(pg,Math.round(sh.pre*30));
  await pg.evaluate((cam)=>{window.__norender=0;cam.t0=__cfg.t;__shot=cam},sh.cam);
  const dt=1000/30*(sh.slow||1);
  const AIR=[];for(let i=0;i<need;i++){const d=await pg.evaluate((dt)=>__grab(dt),dt);fs.writeFileSync(dir+'/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(d,'base64'));AIR.push(await pg.evaluate(()=>{var st=__skCtx.getSt();var air=(st.y||0)>.06&&!((st.roof||st.onR||st.conv)&&Math.abs(st.vy||0)<.5);return (air||st.fly||st.tube||st.tunOn||st.chick)?1:0}))}fs.writeFileSync(dir+'.air.json',JSON.stringify(AIR));
  console.log('done',sh.id,need,'frames',((Date.now()-t0)/1000).toFixed(0)+'s')}
 await b.close()})();
