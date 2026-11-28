const L=require('./lib.js'),fs=require('fs');
(async()=>{const {b,pg}=await L.open();fs.mkdirSync('../logo',{recursive:true});
 await pg.evaluate(()=>{var W=1280,H=720,cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);
  var R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
  var S=new THREE.Scene();var bc=document.createElement('canvas');bc.width=512;bc.height=288;var x=bc.getContext('2d'),g=x.createRadialGradient(256,150,10,256,150,330);g.addColorStop(0,'#2b2b2e');g.addColorStop(1,'#060607');x.fillStyle=g;x.fillRect(0,0,512,288);S.background=new THREE.CanvasTexture(bc);
  var C=new THREE.PerspectiveCamera(35,W/H,.1,100);C.position.set(0,0,9);
  S.add(new THREE.AmbientLight(0xffffff,.35));var k=new THREE.DirectionalLight(0xffffff,1.25);k.position.set(-3,4,6);S.add(k);var r=new THREE.DirectionalLight(0xffe9a0,.8);r.position.set(4,-1,-3);S.add(r);var f=new THREE.PointLight(0xffffff,.6,30);f.position.set(2,1,7);S.add(f);
  var B=window.NBalloon3D(THREE,2.2),grp=new THREE.Group();grp.add(B.g);S.add(grp);
  var pts=[];for(var i=0;i<=30;i++)pts.push(new THREE.Vector3(0,0,0));var sg=new THREE.BufferGeometry().setFromPoints(pts),str=new THREE.Line(sg,new THREE.LineBasicMaterial({color:0xdddddd,transparent:true,opacity:.85}));grp.add(str);
  var gc=document.createElement('canvas');gc.width=gc.height=256;var gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,0,128,128,128);gg.addColorStop(0,'rgba(255,214,40,.55)');gg.addColorStop(1,'rgba(255,214,40,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
  var glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(gc),depthWrite:false,transparent:true}));glow.scale.set(7,7,1);glow.position.z=-1;S.add(glow);
  window.__logo=function(t){var e=function(u){u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,3)};if(t<1.17){R.setClearColor(0x000000,1);var bs=S.background;S.background=new THREE.Color(0);grp.visible=false;glow.visible=false;R.render(S,C);S.background=bs;grp.visible=true;glow.visible=true;return cv.toDataURL('image/jpeg',.93).split(',')[1]}var rise=e((t-1.17)/.45);
    var y=-4.2+4.2*rise+Math.sin(t*2.2)*.06*rise;grp.position.set(Math.sin(t*1.3)*.08,y,0);grp.rotation.set(Math.sin(t*1.7)*.05,-.6+t*.5,Math.sin(t*1.1)*.07);glow.position.y=y+.2;glow.material.opacity=.4+.6*rise;
    var p=sg.attributes.position;for(var i=0;i<=30;i++){var u=i/30;p.setXYZ(i,Math.sin(u*3+t*3)*.12*u,B.knotY-u*2.6,0)}p.needsUpdate=true;
    var push=t>1.95?Math.min(1,Math.pow((t-1.95)/.49,2.4)):0;C.position.set(0,.35+(y-.35)*push,9-8.6*push);C.lookAt(0,.35+(y-.1)*push,0);C.fov=35+20*push;C.updateProjectionMatrix();
    R.render(S,C);var d=cv.toDataURL('image/jpeg',.93).split(',')[1];return d}});
 const N=73;for(let i=0;i<N;i++){const d=await pg.evaluate((t)=>__logo(t),i/30);fs.writeFileSync('../logo/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(d,'base64'))}
 console.log('logo done');await b.close()})();
