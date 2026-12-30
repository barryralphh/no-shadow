import {THREE,clamp,lerp,ease,seg,M,box,cyl,ball,grp,person,reset,flex,at,walk,idle} from './lib.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const $=id=>document.getElementById(id);
await document.fonts.load('800 40px M');
const TL=await(await fetch('/out/timeline.json')).json(),WORDS=await(await fetch('/out/words.json')).json();
const R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;document.body.prepend(R.domElement);
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x9fd4ff,45,140);scene.background=new THREE.Color(0x9fd4ff);
const cam=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,400);
const hemi=new THREE.HemisphereLight(0xffffff,0x556644,1.3),sun=new THREE.DirectionalLight(0xffe2b0,2.6);scene.add(hemi,sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:120});sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;
const glowLight=new THREE.PointLight(0xa56bff,0,30,1.5);scene.add(glowLight);
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});

/* village at x=0 */
const ground=box(200,1,200,0x6fbf4a,scene,0,-.5,0);ground.castShadow=false;
box(9,.1,200,0xd8b887,scene,0,.01,0).castShadow=false;
function house(x,z,c,roof){const g=grp(scene,x,0,z);box(7,6,6,c,g,0,3,0,.15);const r=cyl(0,5.8,3.4,roof,g,0,7.7,0,4);r.rotation.y=Math.PI/4;
 const f=x<0?1:-1;box(.15,3,1.8,0x6b3f22,g,f*3.55,1.5,0);for(const z2 of[-2,2])box(.15,1.5,1.3,M(0xffd27a,.5),g,f*3.55,3.6,z2);return g;}
const cols=[0xf4e3c1,0xf2b8a0,0xbfdcf0,0xe8d5f0];for(let i=0;i<6;i++)for(const s of[-1,1])house(s*13,-30+i*11,cols[(i+(s>0?2:0))%4],i%2?0xb5473a:0x4f6d9e);
for(let i=0;i<14;i++){const s=i%2?1:-1,z=-34+i*5.2;cyl(.35,.5,2.4,0x7a5232,scene,s*7.6,1.2,z);ball(1.5,0x3f9b45,scene,s*7.6,3.4,z);}
/* castle */
const castle=grp(scene,0,0,-62);box(24,14,8,0x9a9aad,castle,0,7,0,.2);for(const x of[-13,-6,6,13]){cyl(2.6,2.6,20,0x86869c,castle,x,10,1);cyl(0,3.4,5,0x5a3d8a,castle,x,22.5,1);}
for(let i=-4;i<=4;i++)box(1,1.6,.2,M(0xffd27a,.7),castle,i*2.4,9,4.1);
/* bedroom at x=200 */
const room=grp(scene,200,0,0);box(22,.4,18,0x8a5a38,room,0,0,0);box(22,16,.5,0x4a5a8c,room,0,8,-7);box(.5,16,18,0x42507e,room,-9,8,0);
box(3.6,3.6,.2,basic(0x0d1640),room,3,8,-6.7);ball(.7,M(0xfff3c4,1.5),room,3.8,8.8,-6.5);for(const [w,h,x,y] of[[4,.25,3,9.9],[4,.25,3,6.1],[.25,4,1.1,8],[.25,4,4.9,8],[.15,3.6,3,8]])box(w,h,.3,0xe9dcc0,room,x,y,-6.6);
box(3.6,1,7,0x6b3f22,room,-1,.7,-1);box(3.4,.5,6.8,0xf3f0e6,room,-1,1.4,-1);box(2.6,.45,1.4,0xffffff,room,-1,1.9,-3.6);const quilt=box(3.55,.55,4.2,0x3f7fd0,room,-1,1.75,.3);
box(1.6,1.9,1.6,0x6b3f22,room,3,1,-3);ball(.45,M(0xffb65c,2.2),room,3,2.7,-3);const lamp=new THREE.PointLight(0xffa850,60,25,1.6);lamp.position.set(203,4,-2);scene.add(lamp);

/* people */
const P=o=>person(scene,{skin:0xf1c09a,pants:0x2d3550,hair:0x2a1a12,style:'short',...o});
const rex=P({top:0xe0483e,style:'messy',hair:0x17120f,scale:.85});
rex.g.traverse(o=>{if(o.isMesh)o.castShadow=false});
const mum=P({top:0x3fae8c,style:'bun',hair:0x5a3620,pants:0x6b4a7a});
const noon=P({top:0x23103d,pants:0x120a20,skin:0xd9d0e8,hair:0xeeeeff,style:'messy',scale:1.18});
const cape=grp(noon.body,0,3.9,-.65);box(2.6,3.9,.2,0x3a0f57,cape,0,-1.9,-.15,.08);for(const s of[-1,1])ball(.13,M(0xff2d6f,3),noon.head,s*.33,.05,.73);
const kids=[0,1,2].map(i=>P({top:[0xf2b134,0x4aa3df,0x9b5de5][i],style:['short','pony','messy'][i],scale:.72}));
const war=[0,1,2,3].map(i=>{const c=P({top:0x8d99ae,pants:0x4a4e69,scale:1.12,trim:0xffc43d});box(1.75,.6,1.7,0xb8c0cc,c.head,0,.75,0,.25);box(.25,.6,1,0xd62839,c.head,0,1.25,0);const sw=grp(c.elR,0,-.9,.2);box(.18,.18,.7,0x6b3f22,sw,0,0,.3);box(.16,.3,2.6,M(0xe8f0ff,.3),sw,0,0,1.9);return c;});
/* shadows */
const SM=new THREE.MeshStandardMaterial({color:0x07040f,emissive:0x1c0b38,roughness:1});
function shade(){const c=person(scene,{top:0,pants:0,skin:0,hair:0,style:'messy'});c.g.traverse(o=>{if(o.isMesh){o.material=SM;o.castShadow=false;if(o.geometry.type==='PlaneGeometry')o.visible=false;}});
 for(const s of[-1,1])ball(.14,basic(0xc9a2ff,{toneMapped:false}),c.head,s*.32,.02,.72);return c;}
const sh=[0,1,2,3,4,5,6,7].map(shade);
/* army: cheap instanced kneelers */
function figGeo(){return new RoundedBoxGeometry(1,1,1,2,.2);}
const army=[];for(let r=0;r<9;r++)for(let i=0;i<11;i++){const g=grp(scene),b=grp(g);const add=(w,h,d,y,z=0,x=0)=>{const m=new THREE.Mesh(figGeo(),SM);m.scale.set(w,h,d);m.position.set(x,y,z);b.add(m);return m;};
 const legs=[-.45,.45].map(x=>add(.8,1.9,.8,.95,0,x));const torso=add(2,2,1,2.9),head=add(1.4,1.3,1.3,4.6);for(const x of[-.3,.3]){const e=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),basic(0xc9a2ff,{toneMapped:false}));e.position.set(x/1.4,.02,.55);e.scale.set(1/1.4,1/1.3,1/1.3);head.add(e);}
 army.push({g,legs,torso,head,x:(i-5)*3.2+(r%2)*1.6,z:-r*3.6});}
function troop(k,n,cx,cz,kneel=0,rise=1,face=0){for(let i=0;i<army.length;i++){const a=army[i];a.g.visible=i<n;if(i>=n)continue;const q=ease(clamp(kneel*1.5-(i%7)/14));a.g.position.set(cx+a.x,-5.5*(1-ease(clamp(rise*1.6-(i%9)/15))),cz+a.z);a.g.rotation.y=face;
 for(const l of a.legs){l.scale.y=1.9-1.3*q;l.position.y=l.scale.y/2;}a.torso.position.y=2.9-1.3*q;a.head.position.set(0,4.6-1.7*q,.55*q);a.head.rotation.x=.55*q;}}
/* drifting motes */
const motes=[];for(let i=0;i<70;i++){const m=ball(.09,basic(0xb07cff),scene,0,0,0);m.castShadow=false;motes.push(m);}
function stream(t,a,b,p,spread=1){motes.forEach((m,i)=>{const u=(t*.7+i/70)%1;m.visible=p>0;m.position.set(lerp(a[0],b[0],u)+Math.sin(i*7+t*4)*spread*(1-u),lerp(a[1],b[1],u)+Math.sin(u*Math.PI)*2+Math.cos(i*3)*.4,lerp(a[2],b[2],u)+Math.cos(i*5+t*3)*spread*(1-u));m.scale.setScalar(p);});}
const rock=ball(.8,0x777777,scene,0,0,0);

const ORDER=[rex,mum,noon,...kids,...war,...sh];
const V=(a)=>new THREE.Vector3(...a);
function look(p0,p1,t0,t1,u){const e=ease(u);cam.position.copy(V(p0).lerp(V(p1),e));cam.lookAt(V(t0).lerp(V(t1),e));}
const MOOD={day:[0x9fd4ff,1.3,2.6,0xffe2b0],eve:[0xf29a6b,.9,2.2,0xff9a55],dark:[0x140c28,.55,.9,0x8a7bff],night:[0x0b1030,.5,.5,0x8899ff],gold:[0xffc27a,1.1,2.4,0xffc070]};
function mood(name,cx=0){const [bg,h,s,c]=MOOD[name];scene.background.set(bg);scene.fog.color.set(bg);hemi.intensity=h;sun.intensity=s;sun.color.set(c);sun.position.set(cx+18,22,16);sun.target.position.set(cx,0,0);lamp.intensity=cx===200?70:0;}
const fists=(c,x)=>{c.armL.rotation.x=c.armR.rotation.x=x;};
const lie=(c,p)=>{const e=ease(p);c.g.rotation.x=-1.52*e;c.g.position.y=.55*e;};
function kneelRex(c,p){c.hips.position.y=2-.85*p;c.legR.rotation.x=-1.5*p;c.kneeR.rotation.x=1.5*p;c.kneeL.rotation.x=1.5*p;}
function guard(i,x,z,s,p,ry=0){const c=at(sh[i],x,-s*5.5*(1-ease(p)),z,ry);c.g.visible=p>0;c.g.scale.setScalar(s);return c;}

const S={
world(t,u,n){mood('day');const [,l1,l2]=n;
 if(t<l2-.3){const c=at(kids[0],0,0,4);idle(c,t);c.face({eyes:'open',mouth:'smile'});const hit=seg(t,l1+1.4,l1+2.4);const g=guard(0,0,1.8,1.45,seg(t,l1+.3,l1+1.5));g.armL.rotation.x=g.armR.rotation.x=-2.2*seg(t,l1+1,l1+1.8);
  rock.visible=t>l1+1.2;rock.position.set(lerp(-14,-1.5,hit)-seg(t,l1+2.4,l1+3.2)*9,lerp(7,5.2,hit)+seg(t,l1+2.4,l1+3.2)*5,3);if(hit>.9)c.face({eyes:'wide',mouth:'o'});
  look([3,5,22],[-2,5,18],[0,4,2],[0,4.5,2],seg(t,0,l2));}
 else{const p=seg(t,l2,l2+3);[[kids[1],-5,.8,1.1],[mum,0,1,1.8],[war[0],5.5,1.12,2.9]].forEach(([c,x,sc,s],i)=>{at(c,x,0,4);idle(c,t,i);const g=guard(i,x,.8-i*.5,s*p+.5,seg(t,l2+i*.6,l2+i*.6+1.2));g.armL.rotation.z=.5;g.armR.rotation.z=-.5;});
  look([-6,4,30],[4,7,32],[0,6,0],[1,8,0],seg(t,l2-.3,l2+5));}},
birth(t,u,n){mood('night',200);const l=n[1];const m=at(mum,202,0,0,-.5);idle(m,t);m.armL.rotation.x=m.armR.rotation.x=-1.25;m.face({eyes:t>l?'wide':'happy',mouth:t>l?'o':'smile',brow:t>l?'worried':'flat'});
 const b=at(rex,201.45,3.3,.95,-.5);b.g.scale.setScalar(.28);b.g.rotation.z=1.35;b.face({eyes:'closed'});
 const g=guard(0,204,-3.5,1.5,1);g.head.rotation.x=.2;
 if(t<l-.2)look([201,6,17],[201,5,13],[201.5,4.5,0],[201.8,4,0],seg(t,n[0],l));else look([199,5,9],[200,4.5,7.5],[201.6,3.5,.6],[201.6,3.4,.8],seg(t,l,l+2.5));},
laugh(t,u){mood('day');const r=at(rex,0,0,2,0);r.head.rotation.x=.35;r.face({eyes:'half',mouth:'frown',brow:'worried'});
 if(u<.45){kids.forEach((k,i)=>{const c=at(k,[-3.6,3.6,2.4][i],0,[3,3,6][i],[1.3,-1.3,-2.6][i]);c.face({eyes:'happy',mouth:'open',open:.6+.4*Math.sin(t*12+i)});c.armR.rotation.x=-1.5;c.hips.position.y=2+Math.abs(Math.sin(t*9+i))*.15;guard(i,c.g.position.x*1.4,c.g.position.z-1.8,.95,1,c.g.rotation.y);});
  look([7,9,20],[-5,7,19],[0,2.8,3],[0,2.8,3],u/.45);}
 else{war.slice(0,3).forEach((w,i)=>{const c=at(w,(i-1)*3.4,0,-3.5,0);c.head.rotation.y=Math.sin(t*3+i)*.3;c.face({eyes:'half',mouth:'flat',brow:'angry'});c.armL.rotation.z=.35;guard(i,(i-1)*4,-6.5,1.6,1);});
  look([0,3,17],[0,5,20],[0,4,-2],[0,6,-4],seg(u,.45,1));}},
bed(t,u,n){mood('night',200);const r=at(rex,199,2.25,1.4,0);r.g.rotation.x=-1.57;r.g.scale.setScalar(.6);r.face({eyes:t>n[2]+1.5?'closed':'open',mouth:'smile'});
 const m=at(mum,202.2,-.2,-1,-1.35);m.hips.position.y=1.9;m.legL.rotation.x=m.legR.rotation.x=-1.45;m.kneeL.rotation.x=m.kneeR.rotation.x=1.45;m.head.rotation.x=.18;m.armR.rotation.x=-.9-Math.sin(t*2)*.15;m.face({eyes:'happy',mouth:t>n[2]?'open':'smile',open:.3+.3*Math.abs(Math.sin(t*8))});
 if(t<n[2]-.2)look([206,9,19],[204,7,16],[200,3,-1],[200.5,3,-1],seg(t,n[0]-.3,n[2]));else look([197,6,8],[198,5.5,7],[201.6,4,-1],[201.6,4.2,-1],seg(t,n[2],n[2]+3));},
years(t,u){mood('eve');const r=at(rex,0,0,lerp(-6,3,u),0);r.g.scale.setScalar(lerp(.62,1,ease(seg(u,.1,.8))));walk(r,t*6,.5);flex(r);r.face({eyes:'open',mouth:'flat'});
 kids.forEach((k,i)=>{const c=at(k,(i%2?1:-1)*4.2,0,-4+i*3,(i%2?-1:1)*1.2);idle(c,t,i);guard(i,(i%2?1:-1)*5.6,-4.6+i*3,1.1,1,c.g.rotation.y);});
 look([9,7,17],[4,5,19],[0,3,-1],[0,3.5,1],u);},
dark(t,u){mood(u<.3?'eve':'dark');if(u>=.3){scene.background.lerp(new THREE.Color(0xf29a6b),1-seg(u,.3,.55));}
 war.forEach((w,i)=>{const c=at(w,(i-1.5)*2.6,0,6,Math.PI);c.head.rotation.x=-.35*seg(u,.25,.6);});
 stream(t,[0,24,-60],[0,14,-20],seg(u,.35,.6),9);look([5,4,30],[0,6,27],[0,9,-40],[0,13,-55],u);},
noon(t,u,n){mood('dark');const l=n[1];const c=at(noon,0,0,0,0);c.face({eyes:'half',mouth:t>l?'grin':'flat',brow:'angry'});c.armL.rotation.z=.2+1.3*seg(t,l,l+1);c.armR.rotation.z=-c.armL.rotation.z;c.hips.position.y=2+Math.sin(t*2)*.05;cape.rotation.x=.15+Math.sin(t*3)*.08;
 glowLight.intensity=90;glowLight.position.set(0,7,4);troop(t,99,0,-7,0,seg(t,l+.8,l+4));stream(t,[0,.5,9],[0,6,0],seg(t,l,l+1),6);
 if(t<l-.2)look([0,1.2,11],[0,4,13],[0,5,0],[0,5,0],seg(t,n[0]-.3,l));else look([3,7,17],[-4,13,30],[0,5,0],[0,4,-8],seg(t,l,l+4.5));},
fight(t,u,n){mood('dark');const c=at(noon,0,0,-7,0);c.face({eyes:'half',mouth:'grin',brow:'smug'});c.armR.rotation.x=-1.6*seg(t,n[0]+2,n[0]+2.8);glowLight.intensity=60;glowLight.position.set(0,7,-4);
 war.forEach((w,i)=>{const x=(i-1.5)*3.1,run=seg(t,n[0],n[0]+2.8),turn=seg(t,n[0]+3,n[0]+4),fall=seg(t,n[1]+i*.5,n[1]+i*.5+.7);const z=lerp(12,2+(i%2)*1.5,run);
  const m=at(w,x,0,z,turn>.5&&fall===0?0:Math.PI);if(run<1){walk(m,t*11+i,.9);flex(m);}m.armR.rotation.x=-2.3+Math.sin(t*6+i)*.4*(1-turn);m.face({eyes:turn>.5?'wide':'open',mouth:turn>.5?'o':'grin',brow:'angry'});lie(m,fall);
  const g=guard(i,x,z+(run<1||turn===0?2.6:2.6),1.35,seg(t,n[0]+2.5,n[0]+3.4),Math.PI);g.armL.rotation.x=g.armR.rotation.x=-1.2-turn*.5-Math.sin(t*9+i)*.5*turn;});
 if(t<n[0]+2.9)look([11,8,34],[13,7,29],[0,3,6],[0,3,3],seg(t,n[0],n[0]+2.9));else look([-4,24,16],[-3,23,15],[0,1,3],[0,1,2],seg(t,n[0]+2.9,n[1]+3));},
escape(t,u,n){mood('dark');const l=n[1];if(t<l-.2){const c=at(noon,0,0,lerp(-30,-16,seg(t,n[0]-.3,l)),0);walk(c,t*4,.35);flex(c);troop(t,66,0,c.g.position.z-6);glowLight.intensity=60;glowLight.position.set(0,8,c.g.position.z+4);look([2,2,2],[3,3,4],[0,6,-22],[0,6,-20],seg(t,n[0],l));}
 else{const z=lerp(-4,14,seg(t,l,n[1]+5));const r=at(rex,-1.4,0,z+1.4,0),m=at(mum,1.6,0,z,0);[r,m].forEach((c,i)=>{walk(c,t*11+i*2,.95);flex(c);c.face({eyes:'wide',mouth:'open',open:.4,brow:'worried'});});r.armR.rotation.z=-.7;m.armL.rotation.z=.7;
  guard(0,3.2,z-2.6,1.4,1).hips.position.y=2+Math.abs(Math.sin(t*11))*.2;walk(sh[0],t*11,.9);flex(sh[0]);const c=at(noon,0,0,-20,0);troop(t,44,0,-27);
  look([7,6,z+19],[5,6,z+18],[0,3,z-3],[0,3,z-3],seg(t,l,l+5));}},
mock(t,u,n){mood('dark');const r=at(rex,-1.2,0,4,Math.PI),m=at(mum,2,0,5,Math.PI+.2);r.face({eyes:'wide',mouth:'flat',brow:'worried'});guard(0,4.2,7.6,1.4,1,Math.PI);
 const c=at(noon,0,0,-5,0);c.face({eyes:t>n[1]?'happy':'half',mouth:t>n[1]?'open':'flat',open:.5+.5*Math.abs(Math.sin(t*10)),brow:'smug'});if(t>n[1]){c.head.rotation.x=-.25+Math.sin(t*14)*.07;c.armR.rotation.x=-1.5;}glowLight.intensity=50;glowLight.position.set(0,7,-1);
 if(t<n[1]-.2)look([-4,13,20],[-3,11,17],[0,2,4],[1,2,5],seg(t,n[0]-.3,n[1]));else look([.4,7,10],[.3,6.6,5],[0,5.5,-5],[0,6,-5],seg(t,n[1],n[1]+2));},
steal(t,u,n){mood('dark');const c=at(noon,-.5,0,-6,0);c.armR.rotation.x=-1.6*seg(t,n[0],n[0]+1);c.face({eyes:'half',mouth:'grin',brow:'angry'});
 const m=at(mum,2,0,3,Math.PI+.15),r=at(rex,-2.2,0,3.5,Math.PI);const pull=seg(t,n[0]+1,n[0]+3.6),fall=seg(t,n[1]+1.4,n[1]+2.6);
 const g=guard(0,lerp(2.4,.4,pull),lerp(6,-4.5,pull),lerp(1.4,.8,pull),1,Math.PI*(1-pull));g.g.position.y=Math.sin(pull*Math.PI)*2.5;g.armL.rotation.x=g.armR.rotation.x=-2.6*Math.sin(pull*Math.PI);g.g.rotation.z=Math.sin(t*14)*.2*Math.sin(pull*Math.PI);
 stream(t,[2,3,3],[-1,5,-5],pull>0&&pull<1?1:0,2);lie(m,fall);m.face({eyes:fall>.3?'closed':'wide',mouth:'o',brow:'worried'});
 if(fall>0){r.g.rotation.y=1.5;r.g.position.x=-1.4;r.armR.rotation.x=-1.4;r.face({eyes:'wide',mouth:'o',brow:'worried'});}glowLight.intensity=60;glowLight.position.set(0,6,-2);
 if(t<n[1]-.2)look([5.5,17,15],[5,16,12],[0,2,0],[0,2,-1],seg(t,n[0],n[1]));else look([5.5,15,13],[4.5,14,11],[0,1.5,2],[.5,1,2.5],seg(t,n[1],n[1]+3));},
beg(t,u,n){mood('dark');const m=at(mum,2,0,5,Math.PI);lie(m,1);m.face({eyes:'closed',mouth:'flat'});const r=at(rex,0,0,3,Math.PI);kneelRex(r,1);r.armL.rotation.x=r.armR.rotation.x=-1.3;r.face({eyes:'wide',mouth:'open',open:.3+.7*Math.abs(Math.sin(t*9)),brow:'worried'});
 const c=at(noon,0,0,-3,0);c.face({eyes:'half',mouth:t>n[2]?'open':'grin',open:.3+.3*Math.abs(Math.sin(t*8)),brow:'smug'});c.head.rotation.x=.3;guard(1,3.6,-5,1.3,1);glowLight.intensity=50;glowLight.position.set(0,7,1);
 if(t<n[1]-.2){r.g.rotation.y=Math.PI;look([-4.5,11,-10],[-4,10,-8],[0,2,3],[0,2,3],seg(t,n[0]-.3,n[1]));}else look([-6,3,12],[-5,2.6,9],[0,4.5,-2],[0,5.2,-2],seg(t,n[1],n[2]+3));},
stand(t,u,n){mood('dark');const up=ease(seg(t,n[0],n[0]+1.2));const r=at(rex,0,0,3,Math.PI);kneelRex(r,1-up);const face=seg(t,n[0]+.8,n[0]+1);r.face({eyes:'open',mouth:'flat',brow:'angry'});fists(r,0);
 const c=at(noon,0,0,-5,0);c.face({eyes:'wide',mouth:'o',brow:'worried'});c.head.rotation.y=Math.sin(t*3)*.7*seg(t,n[1]+1,n[1]+2);const m=at(mum,3,0,6,Math.PI);lie(m,1);m.face({eyes:'closed'});
 const still=seg(t,n[1]+1.5,n[1]+1.6);[[-5,-3],[5,-3],[-6,3],[6,2]].forEach(([x,z],i)=>{const g=guard(i,x,z,1.4,1,x<0?.6:-.6);if(!still){walk(g,t*7+i,.6);flex(g);}});troop(t,88,0,-12);
 glowLight.intensity=30+80*up;glowLight.position.set(2,6,t<n[1]-.2?-1:6);
 if(t<n[1]-.2)look([1,.8,-3],[.7,1.2,-1.5],[0,3,3],[0,4.6,3],seg(t,n[0],n[1]));else look([0,9,22],[0,12,27],[0,3,-6],[0,3,-10],seg(t,n[1],n[1]+4));},
kneel(t,u,n){mood('dark');const r=at(rex,0,0,8,Math.PI);idle(r,t);const c=at(noon,0,0,-1,Math.sin(t*2.2)*1.4);c.face({eyes:'wide',mouth:'o',brow:'worried'});
 const turn=seg(t,n[0],n[0]+3),k=seg(t,n[1]+.6,n[1]+2.2);troop(t,99,0,-8,k,1,(1-ease(turn))*2.4);[[-5,1],[5,1],[-7,6],[7,6]].forEach(([x,z],i)=>{const g=guard(i,x,z,1.3,1,Math.atan2(-x,8-z)*ease(turn));kneelRex(g,ease(k));g.head.rotation.x=.5*k;});
 glowLight.intensity=90;glowLight.position.set(0,6,9);
 if(t<n[1]-.2)look([9,7,16],[5,8,19],[0,4,-8],[0,4,-8],seg(t,n[0],n[1]));else look([5.5,9,21],[5,12,24],[-.5,2,3],[-.5,1,-1],seg(t,n[1],n[1]+3.5));},
crawl(t,u,n){mood('dark');const c=at(noon,0,0,0,0);c.face({eyes:t>n[2]?'wide':'open',mouth:t>n[1]?'open':'flat',open:.5+.5*Math.abs(Math.sin(t*11)),brow:t>n[2]?'worried':'angry'});c.armR.rotation.x=-2*seg(t,n[1],n[1]+.4)*(1-seg(t,n[2],n[2]+1));
 troop(t,99,0,-9,1);const p=seg(t,n[2],n[2]+4);const g=guard(0,lerp(1.8,5,p),lerp(-3.8,7,p),1.4,1,.5);const down=ease(seg(p,0,.25));g.g.rotation.x=1.45*down;g.g.position.y=.7*down;g.armL.rotation.x=-2.6+Math.sin(t*6)*.7*down;g.armR.rotation.x=-2.6-Math.sin(t*6)*.7*down;
 if(p>0)c.head.rotation.y=.5*p;glowLight.intensity=50;glowLight.position.set(2,5,5);
 if(t<n[2]-.2)look([-5,4,13],[-4,4.5,11],[0,5,0],[0,5.6,0],seg(t,n[0],n[2]));else look([-8,18,24],[-6,18,28],[1.5,2,2],[3,1,7],p);},
truth(t,u,n){if(t<n[1]-.2){mood('night',200);const m=at(mum,201,0,0,-.3);m.face({eyes:'happy',mouth:'smile'});idle(m,t);const r=at(rex,199,0,1,.7);r.g.scale.setScalar(.6);r.head.rotation.x=-.2;m.armL.rotation.x=-1.1;look([200,5,13],[200.5,4.5,9],[200,3.5,0],[200.3,4,0],seg(t,n[0],n[1]));}
 else{mood('dark');const r=at(rex,0,0,5,0);idle(r,t);const o=seg(t,n[2],n[2]+2);r.face({eyes:t>n[2]?'open':'closed',mouth:t>n[2]+1?'smile':'flat',brow:t>n[2]?'flat':'worried'});troop(t,99,0,-9,1-o,1);
  guard(0,0,-2,lerp(.1,3.2,ease(o)),seg(t,n[2]-.2,n[2]+1.5));glowLight.intensity=40+100*o;glowLight.position.set(0,5,9);stream(t,[0,0,-6],[0,6,3],o,7);
  look([0,4.2,13],[0,3,26],[0,4.4,3],[0,8,0],seg(t,n[1],n[2]+3));}},
home(t,u,n){mood(t<n[1]?'dark':'gold');const r=at(rex,-1.6,0,5,0),m=at(mum,1.8,0,5,0);const wake=seg(t,n[1]+.6,n[1]+2);lie(m,1-wake);m.face({eyes:wake>.6?'happy':'closed',mouth:'smile'});r.face({eyes:'happy',mouth:'smile'});
 const g=guard(0,lerp(8,3.6,seg(t,n[1]-1,n[1]+1)),3.4,1.4,seg(t,n[0],n[0]+1));troop(t,99,0,-8,1-seg(t,n[1],n[1]+1.5),1);guard(1,-1.5,-3,3.2,1);glowLight.intensity=60;glowLight.position.set(0,6,10);
 look([0,5,19],[3,14,38],[0,4,2],[0,5,-6],seg(t,n[0],n[1]+4));}};

window.renderFrame=t=>{const s=TL.scenes.find(s=>t<s.end)||TL.scenes.at(-1);
 for(const c of ORDER){reset(c);c.g.visible=false;c.kneeL.rotation.x=c.kneeR.rotation.x=c.elL.rotation.x=c.elR.rotation.x=0;c.face({});}
 for(const a of army)a.g.visible=false;for(const m of motes)m.visible=false;rock.visible=false;glowLight.intensity=0;cape.rotation.x=.1;
 S[s.id](t,seg(t,s.start,s.end),s.lines);
 const w=WORDS.find(w=>t>=w[0]&&t<w[1]);const cap=$('cap');cap.textContent=w?w[2]:'';cap.style.color={nar:'#fff',mum:'#9dffd6',noon:'#d6a8ff',rex:'#ffd36b'}[w?.[3]]||'#fff';
 const end=seg(t,TL.duration-2.6,TL.duration-1.8);$('card').textContent='NO SHADOW';$('card').style.opacity=end;$('fade').style.opacity=Math.max(end*.55,1-seg(t,0,.6));
 R.render(scene,cam);};
window.ready=true;
