const { chromium } = require(process.env.PLAYWRIGHT||'playwright');
const fs=require('fs');
exports.open=async function(){
 const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
 const pg=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
 pg.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));pg.on('console',m=>{if(m.type()==='error')console.log('CERR',m.text().slice(0,300))});
 await pg.addInitScript({path:__dirname+'/init.js'});
 await pg.goto('http://localhost:8765/apps/skate.html',{timeout:180000});
 await pg.evaluate(()=>{for(let i=0;i<30;i++)__step(33)});
 await pg.addScriptTag({path:__dirname+'/director.js'});
 return {b,pg};
};
exports.step=(pg,n,ms)=>pg.evaluate(([n,ms])=>{for(let i=0;i<n;i++)__step(ms)},[n,ms||1000/30]);
exports.grab=async(pg,file)=>{const d=await pg.evaluate(()=>__grab());fs.writeFileSync(file,Buffer.from(d,'base64'))};
