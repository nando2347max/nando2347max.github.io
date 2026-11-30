/* trailer director: runs inside skate.html */
(function(){
var W=1280,H=720;window.__cfg={};
window.__start=function(who,lvl,seed){try{localStorage.setItem('nandoLevel',lvl||'city');localStorage.setItem('nandoUnlocks',JSON.stringify(['k','l','j','f','laser','lv_zombie','lv_desert','lv_sky']));localStorage.setItem('nandoCoins','0')}catch(e){}
  M.mute=true;__seed(seed||99);document.querySelectorAll('#mpL,#mpH,#mpB,#mpR').forEach(function(e){e.remove()});
  CH3=(who==='r');gameRun(function(){},who==='r'?'b':who,1);for(var i=0;i<5;i++)__step(33);var c=window.__skCtx;c.restart();window.__god=1;
  MP.room=null;MP.ctx={getSt:function(){return null}};MP.cine=1;MP.oppW=who==='n'?'b':'n';MP.oppName=' ';if(window.__mpG){try{__mpG.g.parent.remove(__mpG.g)}catch(e){}window.__mpG=null}
  __cfg={who:who,ap:true,ghost:null,ev:[],t:0};return 'ok'};
function key(k){document.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));document.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true}))}
window.__key=key;
/* autopilot: dodge vans, jump barriers, slide gates */
function auto(st){if(!__cfg.ap||st.tube||st.jet>0||st.fly)return;var L=Math.round(st.px),best=null;
  if(st.apT>0){st.apT-=1/30;return}
  st.o.forEach(function(o){if(o.z>=99||o.z>0||o.z<-16||o.l!==L||o.t===3||o.t===4||o.t===6||o.t===7||o.t===5)return;if(!best||o.z>best.z)best=o});
  if(!best)return;var z=best.z,t=best.t;
  if(t===1||t>=10){if(st.roof)return;var fr=[0,1,2].filter(function(l){return !st.o.some(function(o){return o.l===l&&o.z<1&&o.z>-18&&o.z<99&&(o.t===1||o.t>=10||o.t===0||o.t===2)})});if(fr.length){var tg=fr.sort(function(a,b){return Math.abs(a-L)-Math.abs(b-L)})[0];if(tg!==L){key(tg<L?'ArrowLeft':'ArrowRight');st.apT=.25}}else if(z>-6&&st.y<.1){key('ArrowUp');st.apT=.4}}
  else if(t===2||t===10){if(z>-4.5&&!(st.sl>0)){key('ArrowDown');st.apT=.3}}
  else if(z>-5.5&&st.y<.05){key('ArrowUp');st.apT=.35}}
/* ghost choreography: the other skater racing alongside */
function ghostOs(st){var g=__cfg.ghost;if(!g)return null;var t=__cfg.t;var gs=g.s||(g.s={d:st.dist+(g.off||2),x:g.x!=null?g.x:0,y:0,vy:0,tx:g.x!=null?g.x:0,sl:0});
  var off=(g.off||2)+(g.osc||2.5)*Math.sin(t*(g.w||.5)+(g.ph||0))+(g.drift||0)*t;if(gs.of==null)gs.of=off;gs.of+=(off-gs.of)*.08;gs.d=st.dist+gs.of;
  var gz=-(gs.d-st.dist),L=Math.round(gs.tx);var near=st.o.filter(function(o){return o.z<99&&o.l===L&&o.z<gz+1&&o.z>gz-14&&o.t!==3&&o.t!==4&&o.t!==6&&o.t!==7&&o.t!==5});
  if(near.length){var bad=near.some(function(o){return o.t===1||o.t>=10});if(bad||g.lane){var fr=[0,1,2].filter(function(l){return !st.o.some(function(o){return o.l===l&&o.z<gz+2&&o.z>gz-18&&o.z<99&&o.t!==3&&o.t!==4&&o.t!==6&&o.t!==7})});if(fr.length)gs.tx=fr.sort(function(a,b){return Math.abs(a-L)-Math.abs(b-L)})[0]}
   else{var o=near.sort(function(a,b){return b.z-a.z})[0];if(o.t===2&&o.z>gz-4){gs.sl=.6}else if(o.z>gz-5.5&&gs.y<=0){gs.vy=9}}}
  if(g.jumpAt&&g.jumpAt.length&&t>=g.jumpAt[0]){g.jumpAt.shift();if(gs.y<=0)gs.vy=9}
  if(g.laneAt&&g.laneAt.length&&t>=g.laneAt[0][0]){gs.tx=g.laneAt.shift()[1]}
  gs.x+=(gs.tx-gs.x)*Math.min(1,1/30*9);gs.vy-=24/30;gs.y=Math.max(0,gs.y+gs.vy/30);if(gs.y<=0)gs.vy=Math.max(0,gs.vy);gs.sl=Math.max(0,gs.sl-1/30);
  return {d:gs.d,x:gs.x,y:gs.y,o:0,sl:gs.sl>0?1:0}}
window.mpFrame=function(st,dt){var c=window.__skCtx;if(!c||st!==c.getSt())return;__cfg.t+=dt;try{auto(st)}catch(e){}
  var ev=__cfg.ev;while(ev.length&&__cfg.t>=ev[0][0]){var e=ev.shift();try{e[1](st,c)}catch(x){console.error('ev',x)}}
  try{var T=c.chars&&c.chars[1]&&c.chars[1][2];if(T&&__cfg.hideT)T.visible=false;}catch(e){}try{var os=ghostOs(st);if(os)c.ghost(os);else if(window.__mpG)__mpG.g.visible=false}catch(e){console.error(e)}};
/* camera */
var TC=new THREE.PerspectiveCamera(50,W/H,.05,900);window.__shot=null;
function wp(o){return o.getWorldPosition(new THREE.Vector3())}
function cam(st){var s=__shot,c=window.__skCtx;if(!s)return null;var me=c.B,gh=window.__mpG&&__mpG.g.visible?__mpG.g:null;
  var subj=s.sub==='obj'&&window.__subObj?window.__subObj:(s.sub==='gh'&&gh?gh:me),p=wp(subj);if(s.sub==='mid'&&gh){p.add(wp(gh)).multiplyScalar(.5)}
  if(s.head){var P=s.sub==='gh'&&gh?__mpG.P:c.PB,hb=P.nm&&P.nm.by&&P.nm.by.Head;if(hb){var hw=wp(hb);p.copy(hw)}}
  if(s.lockY){if(s.py0==null)s.py0=p.y;p.y=s.py0}
  var t=__cfg.t-(s.t0||0);if(s.d0==null)s.d0=st.dist;var el=st.dist-s.d0;
  var o=s.o.slice(),l=(s.l||[0,1,0]).slice();if(s.mo){o[0]+=s.mo[0]*t;o[1]+=s.mo[1]*t;o[2]+=s.mo[2]*t}if(s.ml){l[0]+=s.ml[0]*t;l[1]+=s.ml[1]*t;l[2]+=s.ml[2]*t}
  if(s.orbit){var a=(s.a0||0)+s.orbit*t,r=s.r||3;o=[Math.sin(a)*r,s.o[1],Math.cos(a)*r]}
  if(s.fixed){o[2]+=el}
  if(s.loc){var lo=s.locObj==='root'&&window.__locObj?window.__locObj:subj,lq=s.lq0||lo.getWorldQuaternion(new THREE.Quaternion());if(s.locFix&&!s.lq0)s.lq0=lq.clone();o=new THREE.Vector3().fromArray(o).applyQuaternion(lq).toArray();l=new THREE.Vector3().fromArray(l).applyQuaternion(lq).toArray()}
  if(!s.head&&!s.loc){var z=subj.position.z,xr=c.xr,hd=-Math.atan((xr(z-4)-xr(z))/4),ch=Math.cos(hd),sh=Math.sin(hd),rt=function(v){return [v[0]*ch+v[2]*sh,v[1],-v[0]*sh+v[2]*ch]};if(!s.noRot){o=rt(o);l=rt(l)}}
  var fov=s.fov+(s.dfov||0)*t;TC.fov=fov;TC.near=s.near||.05;TC.aspect=W/H;TC.updateProjectionMatrix();TC.position.set(p.x+o[0],p.y+o[1],p.z+o[2]);try{var gy=c.yr(TC.position.z)+.35;if(TC.position.y<gy)TC.position.y=gy}catch(e){}TC.up.set(0,1,0);TC.lookAt(p.x+l[0],p.y+l[1],p.z+l[2]);var roll=(s.roll||0)+(s.shake?Math.sin(__cfg.t*31)*s.shake:0);if(roll)TC.rotateZ(roll);TC.updateMatrixWorld();
  window.__SKFOC=Math.max(1,TC.position.distanceTo(p));return TC}
var oBR=window.skBlurRender;window.__cap=null;window.__want=0;
window.skBlurRender=function(R,S,C,b,rt){if(window.__skCtx&&R!==__skCtx.R)return;if(rt)return oBR.apply(this,arguments);var sz=R.getSize(new THREE.Vector2());if(sz.x!==W||sz.y!==H){R.setPixelRatio(1);R.setSize(W,H,false)}
  var st=window.__skCtx&&__skCtx.getSt(),tc=null;try{tc=cam(st)}catch(e){console.error('cam',e&&e.stack)}
  if(window.__norender)return;var r=oBR.call(this,R,S,tc||C,(__shot&&__shot.blur!=null)?__shot.blur:b*(__shot&&__shot.bk!=null?__shot.bk:.45));if(window.__want){window.__want=0;window.__cap=R.domElement.toDataURL('image/jpeg',.92).split(',')[1]}return r};
window.__grab=function(ms){window.__want=1;__step(ms||1000/30);var d=window.__cap;window.__cap=null;return d};
window.__put=function(t,l,z,ex){var c=__skCtx,st=c.getSt(),o={l:l,z:z,t:t,m:c.mk(t,l)};for(var k in ex||{})o[k]=ex[k];st.o.push(o);return o};
window.__trick=function(t){var st=__skCtx.getSt();st.stun=0;st.over=0;st.olPop=1;if(st.y<.3){st.vy=9;st.sl=0}st.flip=true;st.fp=0;st.ft=t};
window.__jumpNow=function(){var st=__skCtx.getSt();st.stun=0;st.olPop=1;if(st.y<.05){st.vy=9;st.sl=0}};
window.__lane=function(L){var st=__skCtx.getSt();st.l=st.px=L};
window.__clear=function(a,b){var st=__skCtx.getSt();st.o.forEach(function(o){if(o.z<99&&o.z>a&&o.z<b&&!o.tube&&!o.pad){__skCtx.S.remove(o.m);o.z=99}})};
window.__trick=function(ft){var st=__skCtx.getSt();st.stun=0;if(st.y<.05){st.vy=9;st.sl=0}st.flip=true;st.fp=0;st.ft=ft};window.__jump=function(){var st=__skCtx.getSt();st.stun=0;if(st.y<.05){st.vy=9;st.sl=0}};
/* the giant (Jester Girl etc.): its Hips bone becomes the camera subject, its turning root the camera frame */
window.__giant=function(){var g=null;__skCtx.S.traverse(function(o){if(g||!o.userData||!o.userData.noComic||Math.abs(o.scale.x-6.4)>.01)return;var v=true,p=o;while(p){if(!p.visible)v=false;p=p.parent}if(v)g=o});if(!g)return 0;window.__subObj=g.getObjectByName('Hips');window.__locObj=g.children[0];return 1};
window.__hideUI=function(){var css=document.createElement('style');css.textContent='body *:not(canvas){visibility:hidden!important} canvas{visibility:visible!important}';document.head.appendChild(css)};
})();
