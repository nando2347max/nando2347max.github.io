const {chromium}=require(process.env.PLAYWRIGHT||'playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('http://localhost:8765/apps/skate.html',{timeout:180000});await p.waitForTimeout(1500);
await p.evaluate(()=>{var W=1400,H=420,c=document.createElement('canvas');c.width=W;c.height=H;var r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true});r.setClearColor(0,0);try{r.outputEncoding=THREE.sRGBEncoding}catch(e){}
var sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x445566,1.1));var d=new THREE.DirectionalLight(0xffffff,1.6);d.position.set(2,4,3);sc.add(d);var d2=new THREE.DirectionalLight(0xffffff,.6);d2.position.set(-3,1,-2);sc.add(d2);
var bd=BRD(0x7FE0A0);bd.rotation.y=Math.PI/2;sc.add(bd);var cam=new THREE.PerspectiveCamera(8.5,W/H,.1,50);cam.position.set(0,1.15,4.6);cam.lookAt(0,.11,0);window.__br={r:r,sc:sc,cam:cam,c:c}});
await p.waitForTimeout(2500);
const d=await p.evaluate(()=>{var o=window.__br;o.r.render(o.sc,o.cam);return o.c.toDataURL('image/png')});
fs.writeFileSync(__dirname+'/../board3d.png',Buffer.from(d.split(',')[1],'base64'));await b.close()})();
