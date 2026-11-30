// cut times in song seconds; frames = round((t1-9)*30)-round((t0-9)*30)
const C=[19.46,21.60,22.60,23.55,24.53,25.52,26.45,27.45,28.43,29.40,30.84,31.79,32.75,33.74,34.28,34.79,36.28,37.27,38.25,39.22,40.20,41.18,42.15,42.64,43.13,43.61,44.59,45.56,46.52,47.47,49.39];
const F=i=>Math.round((C[i+1]-9)*30)-Math.round((C[i]-9)*30);
const N={who:'n',lvl:'city'},Z={who:'b',lvl:'city'};
const gz={off:2.5,x:0,osc:1.5,w:.6};      // Zoe alongside Max
const gm={off:2.5,x:2,osc:1.5,w:.6};      // Max alongside Zoe
module.exports=[
 {id:'A01',wide:true,s:N,pre0:'window.SKSPREAD=0',at:60,pre:2.2,lane:1,ghost:{off:.5,x:0,osc:.2,w:.8},cam:{sub:'me',o:[2.3,1.0,-3.0],l:[-.4,.85,0],fov:54,mo:[-.2,.05,2.0]},n:F(0),pr:[[-1.5,"__clear(-60,0)"]]},
 {id:'A02',s:N,at:null,pre:.3,ghost:gz,cam:{sub:'me',head:true,o:[.28,.02,-1.05],l:[0,0,0],fov:30,mo:[-.18,0,0]},n:F(1)},
 {id:'A03',s:N,at:null,pre:.3,ghost:gz,cam:{sub:'gh',head:true,o:[-.3,.02,-1.0],l:[0,0,0],fov:30,mo:[.15,0,0]},n:F(2)},
 {id:'A04',s:N,at:160,pre:2,lane:2,ghost:{off:0,x:0,osc:.6,w:.9},cam:{sub:'mid',o:[5.2,1.3,.5],l:[0,.9,0],fov:40,mo:[0,0,-.6]},n:F(3)},
 {id:'A05',s:N,at:null,pre:.3,ghost:{off:1,x:0,osc:1.5,w:1.4},cam:{sub:'mid',o:[0,15,3],l:[0,0,-2],fov:42,mo:[0,-2.5,0]},n:F(4)},
 {id:'A06',s:N,at:230,pre:2,lane:1,ap:false,ghost:{off:6,x:0,osc:.5},cam:{sub:'me',o:[1.9,.45,-6.5],l:[0,1.1,1],fov:52},n:33,pr:[[-.4,"__clear(-40,0);__put(0,1,-15)"],[.22,"__jumpNow()"]]},
 {id:'A08',s:{who:'l',lvl:'city'},at:150,pre:2.2,hide:false,ap:true,ghost:null,cam:{sub:'me',o:[.7,.65,-3.6],l:[0,.45,0],fov:46,mo:[0,0,-.3]},n:52},
 {id:'A09',s:N,at:null,pre:1.0,lane:1,ghost:{off:5,x:2,osc:.3},cam:{sub:'me',o:[3,.35,-.6],l:[0,.7,-1],fov:44},n:F(8),pr:[[-.9,"__clear(-60,6)"],[-.5,"__put(2,1,-16)"]]},
 {id:'A10',s:N,at:296,pre:1.3,ghost:{off:2,x:0,osc:.6},cam:{sub:'me',o:[-4.5,7,10],l:[0,1,-8],fov:55,mo:[2.2,-1,-3]},n:F(9)},
 {id:'A12',s:N,at:95,pre:2.2,lane:1,ghost:{off:2.5,x:2,osc:.8},ap:false,cam:{sub:'me',o:[.55,.35,1.9],l:[0,1,-3],fov:100,roll:.06,bk:.3},n:F(11),pr:[[-1,"__clear(-60,6);for(var i=0;i<9;i++)__put(3,1,-8-i*2.2)"]]},
 {id:'A13',s:N,at:512,pre:2.6,ap:false,ghost:null,cam:{sub:'me',o:[1.2,2.0,5.2],l:[0,1.2,-5],fov:62},n:35},
 {id:'C01',s:N,at:705,pre:3,ghost:null,cam:{sub:'me',o:[2.2,3.6,9],l:[0,1,-8],fov:60,mo:[-1.2,0,0]},n:F(15)},
 {id:'B01',s:N,at:520,pre:2,lane:1,ap:false,ghost:null,freeze:true,cam:{sub:'me',o:[2.6,1.2,2.3],l:[0,.7,0],fov:33,lockY:true},n:21,pr:[[-1,"__clear(-60,8)"],[-.32,"__jumpNow()"]]},
 {id:'C03',s:N,at:1600,pre:3,ghost:null,cam:{sub:'me',o:[0,1.4,5],l:[0,1,-3],fov:70},n:F(17),pr:[[.05,"__key('f')"]]},
 {id:'C04',s:N,at:2150,pre:1.6,ap:true,ghost:null,cam:{sub:'me',o:[-3.0,1.4,-3.0],l:[0,1.2,0],fov:46,bk:.25},n:22,pr:[[-1.5,"var u=__skCtx.PB.g.userData;window.__ysv=u.olYS;u.olYS=-(u.olYS||1)"]]},
 {id:'C05',keepFx:true,s:N,at:250,pre:2.4,lane:1,ghost:null,cam:{sub:'me',o:[3.6,1.2,1],l:[0,1,-.5],fov:45},n:F(19),pr:[[-1.4,"__clear(-40,0);__put(7,1,-12)"]]},
 {id:'C06',s:N,at:2380,pre:5.5,ghost:{off:2,x:0,osc:1},cam:{sub:'mid',o:[0,2.0,5.5],l:[0,1,-6],fov:62},n:37},
 {id:'C07',s:{who:'k',lvl:'city'},at:150,pre:2.4,ap:true,ghost:null,cam:{sub:'me',o:[.8,1.25,-3.4],l:[0,1.25,0],fov:48,mo:[.25,0,.3]},n:36},
 {id:'C11',s:N,at:140,pre:1.4,lane:1,ap:false,ghost:{off:-3,x:0,osc:.3},cam:{sub:'me',o:[5.5,2.6,.5],l:[0,1.6,-2],fov:52,mo:[0,0,-1]},n:F(25),pr:[[-1.2,"__clear(-80,0);__put(5,1,-22);__put(1,1,-26.5,{park:1});__put(1,1,-32.5,{park:1});__put(1,1,-38.5,{park:1})"]]},
 {id:'C13',s:N,at:180,pre:2,lane:2,ghost:{off:.3,x:0,osc:.4},cam:{sub:'mid',orbit:1.3,a0:-.6,r:4.6,o:[0,1.3,0],l:[0,.9,0],fov:48},n:F(27)},
 {id:'C14',s:N,at:180,pre:2.2,lane:1,ap:false,ghost:{off:.2,x:2,osc:.1,jumpAt:[]},cam:{sub:'mid',o:[0,.25,-10],l:[0,1,0],fov:52,fixed:true},n:F(28),pr:[[-.3,"__clear(-50,0)"],[.22,"__key('ArrowUp');__cfg.ghost.s.vy=9"]]},
 {id:'C15',s:N,at:null,pre:.5,lane:1,ap:false,ghost:{off:.4,x:0,osc:.05},slow:.25,cam:{sub:'mid',orbit:2.6,a0:.4,r:3.8,o:[0,1.25,0],l:[0,1.5,0],fov:44},n:F(29),pr:[[-.4,"__clear(-50,0)"],[.0,"__trick('kick');__cfg.ghost.s.vy=9"]]},
 // Zoe as the player
 {id:'A07',s:Z,at:120,pre:2,lane:1,ap:false,ghost:{off:6,x:2,osc:.4},cam:{sub:'me',o:[-3.6,1.1,.6],l:[0,1.8,0],fov:56,lockY:true},n:23,pr:[[-.4,"__clear(-40,4)"],[.06,"__trick('kick')"]]},
 {id:'A11',s:Z,at:150,pre:2.2,lane:1,ap:false,ghost:null,cam:{sub:'me',o:[.5,.35,-4.6],l:[0,1,0],fov:50},n:22,pr:[[-.4,"__clear(-40,4)"],[.05,"__trick('heel')"]]},
 {id:'B02',s:Z,at:200,pre:2,lane:1,ap:false,ghost:null,freeze:true,cam:{sub:'me',o:[2.6,1.2,2.3],l:[0,.7,0],fov:33,lockY:true},n:23,pr:[[-1,"__clear(-60,8)"],[-.32,"__jumpNow()"]]},
 {id:'C02',s:Z,at:1545,pre:2.6,ghost:null,cam:{sub:'me',o:[.5,.7,2.6],l:[0,1,-4],fov:92,bk:.3},n:F(16)},
 {id:'C16',s:N,at:610,pre:4.4,lane:1,ap:true,ghost:{off:.2,x:0,osc:.5},cam:{sub:'mid',o:[.3,.9,-4.4],l:[0,1.1,0],fov:50,mo:[0,-.05,.55]},n:85,pr:[[-1.5,"__clear(-60,30)"]]},
{id:'C12',s:Z,at:330,pre:2.2,ghost:{off:3,x:0,osc:.6},cam:{sub:'me',head:true,o:[1.05,.05,-.2],l:[0,0,0],fov:34,mo:[0,0,-.25]},n:F(26)},
 {id:'C09',s:{who:'r',lvl:'desert'},at:70,pre:2,ghost:null,cam:{sub:'me',o:[.4,.9,-4.8],l:[0,1.1,0],fov:55},n:F(23),pr:[[.05,"__key('ArrowDown')"]]},
 {id:'C08',s:{who:'f',lvl:'zombie'},wait:6000,at:70,pre:3,lane:1,ap:false,ghost:null,cam:{sub:'me',o:[1.5,1.35,-4.6],l:[0,1.25,0],fov:52,mo:[0,0,.5]},n:40,pr:[[-1,"__clear(-80,6);[[0,-6],[2,-9],[0,-13],[2,-16],[0,-20],[2,-24],[0,-28],[2,-32],[0,-36]].forEach(function(q){__put(8,q[0],q[1])})"]]},
 {id:'C10',s:N,pre0:"window.__gyi=0",at:292,pre:1.2,lane:1,ap:true,ghost:{off:1.5,x:0,osc:.6},cam:{sub:'me',o:[-1.4,.4,3.4],l:[-1.5,7,-24],fov:68,mo:[0,.15,0],bk:.1},n:33},
 // Jester Girl dancing, seen from behind: medium close-up on her hips. Her van throw is set as long done and her dance
 // clock is set to the stretch where she dances with her back to the road (no spin, no stomp), so the shot is the same every build
 {id:'C17',s:N,pre0:"window.__gyi=0",at:262,pre:.5,lane:1,ap:true,ghost:null,cam:{sub:'obj',loc:true,locObj:'root',locFix:true,o:[1.3,.9,-6.3],l:[0,.15,0],mo:[-.35,0,.35],fov:40,near:3.5,bk:.1},n:34,pr:[[-.45,"st.thr0=st.t-100"],[-.25,"st.jv=1;st.jt0=st.t-5.35;st.thr0=st.t-100"],[-.05,"__giant()"]]},
];
module.exports.find(s=>s.id==='C10').n=Math.round((43.61-9)*30)-Math.round((43.13-9)*30);
module.exports.C=C;
