// virtual clock + manual animation frames + seeded random, injected before the page runs
window.__keepBehind=30; // trailer: cars and obstacles stay until they are well behind the front-facing cameras
(()=>{let vt=1000;const D0=Date.now();performance.now=()=>vt;Date.now=()=>D0+vt;
 let cbs=new Map(),id=0;window.requestAnimationFrame=(cb)=>{id++;cbs.set(id,cb);return id};window.cancelAnimationFrame=(i)=>{cbs.delete(i)};
 window.__step=(ms)=>{vt+=ms;const c=[...cbs.values()];cbs=new Map();for(const f of c){try{f(vt)}catch(e){console.error('raf',e&&e.stack)}}};
 let seed=1234567;window.__seed=(s)=>{seed=s>>>0};Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const oT=window.setTimeout;window.__vtimers=[];
})();
