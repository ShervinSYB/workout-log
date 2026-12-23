/* Realistic muscular 3D figure for How to: human-muscle-rig (lighter model) by Robin Neubauer, CC BY 4.0,
   adapted from BodyParts3D. Posed from the app's exercise poses (AN3); muscles coloured through the model's palette. */
import * as THREE from 'three';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from './vendor/jsm/libs/meshopt_decoder.module.js';
import {clone as skClone} from './vendor/jsm/utils/SkeletonUtils.js';

let modelP=null;
function loadModel(){
 if(!modelP)modelP=import('./assets/muscle-rig.js').then(async m=>{const bin=atob(m.glb),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
  const L=new GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);const gltf=await L.parseAsync(buf.buffer,'');return{gltf,meta:m.meta}});
 return modelP}

const V=(a)=>new THREE.Vector3(a[0],a[1],a[2]);
/* read an app colour; the browser resolves light-dark() and var() to plain rgb first */
const css=(el,name,fb)=>{try{const s=document.createElement('span');s.style.color=`var(${name}, ${fb})`;(el.isConnected?el:document.body).appendChild(s);const v=getComputedStyle(s).color;s.remove();const m=v.match(/[\d.]+/g);if(m&&m.length>=3)return new THREE.Color().setRGB(m[0]/255,m[1]/255,m[2]/255,THREE.SRGBColorSpace)}catch(e){}return new THREE.Color(fb)};

/* the app's muscle groups, as the model's structures (each has a _r and _l side) */
const MAP={
 'Upper chest':['pectoralis_major_clavicular'],'Chest':['pectoralis_major_sternocostal','pectoralis_major_abdominal','pectoralis_minor'],
 'Front delts':['deltoid_anterior'],'Side delts':['deltoid_lateral'],'Rear delts':['deltoid_posterior'],
 'Traps':['trapezius_upper'],'Upper back':['trapezius_middle','trapezius_lower','rhomboids','teres_major','infraspinatus','teres_minor'],
 'Lats':['latissimus_dorsi'],'Lower back':['erector_spinae'],'Abs':['rectus_abdominis'],'Obliques':['external_oblique','internal_oblique'],
 'Biceps':['biceps_brachii_long','biceps_brachii_short','brachialis'],'Triceps':['triceps_long','triceps_lateral','triceps_medial','anconeus'],
 'Forearms':['brachioradialis','flexor_carpi_radialis','flexor_carpi_ulnaris','palmaris_longus','flexor_digitorum_superficialis','extensor_carpi_radialis_longus','extensor_carpi_radialis_brevis','extensor_digitorum','extensor_carpi_ulnaris','pronator_teres'],
 'Glutes':['gluteus_maximus','gluteus_medius','gluteus_minimus'],'Quads':['rectus_femoris','vastus_lateralis','vastus_medialis','vastus_intermedius'],
 'Hamstrings':['biceps_femoris_long','biceps_femoris_short','semitendinosus','semimembranosus'],
 'Adductors':['adductor_longus','adductor_brevis','adductor_magnus','gracilis','pectineus'],'Calves':['gastrocnemius_medial','gastrocnemius_lateral','soleus'],
 'Neck':['sternocleidomastoid'],
};
const MUSCLE=[178,180,186];   /* resting muscles: a light grey, as in exercise charts */
function palette(meta,M,red){
 const P=meta.palette,col=new Array(P.cells).fill(null);
 for(const l of meta.layers){for(let k=l.cells[0];k<=l.cells[1];k++)col[k]=l.defaultColor;for(const r of l.moreCells||[])for(let k=r[0];k<=r[1];k++)col[k]=l.defaultColor}
 for(let k=meta.layers[0].cells[0];k<=meta.layers[0].cells[1];k++)col[k]=MUSCLE;
 const byId={};for(const s of meta.structures){byId[s.id]=s;if(s.defaultColor)col[s.cell]=s.defaultColor}
 const R=[red.r*255,red.g*255,red.b*255],mix=(a,k)=>a.map((x,i)=>x+(R[i]-x)*k);
 const lvl={};const mark=(names,k)=>{for(const g of names||[])for(const b of MAP[g]||[])for(const sd of['_r','_l']){const id=b+sd;lvl[id]=Math.max(lvl[id]||0,k)}};
 if(M){mark(M.s,.5);mark(M.p,1)}
 for(const id in lvl){const s=byId[id];if(!s)continue;col[s.cell]=mix(col[s.cell]||MUSCLE,lvl[id]);for(const f of s.surface||[])if(byId[f])col[byId[f].cell]=mix(col[byId[f].cell]||MUSCLE,lvl[id])}
 for(const p of meta.patches){const k=Math.max(0,...p.deep.map(id=>lvl[id]||0));if(k)col[p.cell]=mix(col[p.cell]||MUSCLE,k)}
 const cv=document.createElement('canvas');cv.width=P.cells*P.cellPixels;cv.height=P.rows;const x=cv.getContext('2d');
 for(let r=0;r<P.rows;r++){const f=P.shadeMin+(1-P.shadeMin)*r/(P.rows-1);for(let k=0;k<P.cells;k++){const c=col[k]||MUSCLE;x.fillStyle=`rgb(${c[0]*f|0},${c[1]*f|0},${c[2]*f|0})`;x.fillRect(k*P.cellPixels,r,P.cellPixels,1)}}
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;return t;
}

function worldQuat(o){return o.getWorldQuaternion(new THREE.Quaternion())}
function setWorldQuat(bone,Wq){const p=bone.parent?worldQuat(bone.parent):new THREE.Quaternion();bone.quaternion.copy(p.invert().multiply(Wq));bone.updateMatrixWorld(true)}
/* rotate bone so that its child (in rest) points along dir, with its rest "ref" axis turned toward refDir */
function aimFrame(bone,child,dir,refLocal,refDir){
 const a=child.position.clone().normalize();
 const r=refLocal.clone().sub(a.clone().multiplyScalar(refLocal.dot(a))).normalize();
 const d=dir.clone().normalize();let e=refDir.clone().sub(d.clone().multiplyScalar(refDir.dot(d)));
 if(e.lengthSq()<1e-6)e=new THREE.Vector3(0,1,0).cross(d);e.normalize();
 const Ml=new THREE.Matrix4().makeBasis(a,r,a.clone().cross(r)),Mw=new THREE.Matrix4().makeBasis(d,e,d.clone().cross(e));
 const Wq=new THREE.Quaternion().setFromRotationMatrix(Mw.multiply(Ml.transpose()));setWorldQuat(bone,Wq);
}
function aimMin(bone,child,dir){
 bone.updateMatrixWorld(true);const bw=bone.getWorldPosition(new THREE.Vector3()),cw=child.getWorldPosition(new THREE.Vector3());
 const cur=cw.sub(bw).normalize();const q=new THREE.Quaternion().setFromUnitVectors(cur,dir.clone().normalize());setWorldQuat(bone,q.multiply(worldQuat(bone)));
}

export async function mount(host,name){
 const AN3=window.AN3;const s=AN3&&AN3.spec(name);if(!s)throw new Error('no pose');
 let M=null;try{M=window.musOf?window.musOf(name):null}catch(e){}
 const {gltf,meta}=await loadModel();
 const root=skClone(gltf.scene);
 const bones={};root.traverse(o=>{if(o.isBone)bones[o.name]=o});
 const JM={};for(const j of meta.joints)JM[j.name]=j;
 const red=css(host,'--red','#d9271c');
 const tex=palette(meta,M,red),mat=new THREE.MeshStandardMaterial({map:tex,roughness:.62,metalness:0,side:THREE.DoubleSide});
 root.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=mat}});
 root.updateMatrixWorld(true);
 const fwd=new THREE.Vector3(0,0,1),bwd=new THREE.Vector3(0,0,-1);
 const toLocal=(bn,wv)=>wv.clone().applyQuaternion(worldQuat(bones[bn]).invert());
 const refL={};for(const sd of['r','l']){refL['upper_arm_'+sd]=toLocal('upper_arm_'+sd,fwd);refL['thigh_'+sd]=toLocal('thigh_'+sd,bwd)}
 /* hands close round a handle: each finger joint bends about its own axis */
 const grip={};for(const sd of['r','l']){for(const f of['index','middle','ring','little'])[[1,55],[2,75],[3,45]].forEach(([k,a])=>{const n=`${f}_0${k}_${sd}`,j=JM[n];if(j&&j.dof.flexion)grip[n]=new THREE.Quaternion().setFromAxisAngle(V(j.dof.flexion),a*Math.PI/180)});
  for(const[k,a]of[[2,35],[3,30]]){const n=`thumb_0${k}_${sd}`,j=JM[n];if(j&&j.dof.flexion)grip[n]=new THREE.Quaternion().setFromAxisAngle(V(j.dof.flexion),a*Math.PI/180)}}
 const restPos={};for(const k in bones)restPos[k]=bones[k].position.clone();
 const ID=new THREE.Quaternion();
 /* scale the figure to the limb lengths the app's poses were made for */
 const d3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),P=n=>JM[n].position;
 const J0=AN3.body(s.frames[0]);
 const k=(d3(J0.HR,J0.kR)+d3(J0.kR,J0.aR))/(d3(P('thigh_r'),P('shin_r'))+d3(P('shin_r'),P('foot_r')))*.5+(d3(J0.SR,J0.eR)+d3(J0.eR,J0.hR))/(d3(P('upper_arm_r'),P('forearm_r'))+d3(P('forearm_r'),P('hand_r')))*.5;
 root.scale.setScalar(k);
 const scene=new THREE.Scene();scene.add(root);
 scene.add(new THREE.HemisphereLight(0xffffff,0x555566,1.6));const sun=new THREE.DirectionalLight(0xffffff,2.2);sun.position.set(2,4,3);scene.add(sun);const rim=new THREE.DirectionalLight(0xffffff,.8);rim.position.set(-3,2,-2);scene.add(rim);
 /* equipment from the pose's own definition, as simple 3D shapes */
 const eqG=new THREE.Group();scene.add(eqG);
 const lineC=css(host,'--line','#cfc9bd'),mutC=css(host,'--mut','#888');
 const matGrey=new THREE.MeshStandardMaterial({color:lineC,roughness:.8}),matRed=new THREE.MeshStandardMaterial({color:red,roughness:.5}),matCable=new THREE.LineDashedMaterial({color:mutC,dashSize:.04,gapSize:.03});
 const cyl=new THREE.CylinderGeometry(1,1,1,14),sph=new THREE.SphereGeometry(1,16,12),boxG=new THREE.BoxGeometry(1,1,1);
 const matPad=new THREE.MeshStandardMaterial({color:new THREE.Color(lineC).multiplyScalar(.75),roughness:.9});
 function buildPrims(prims){
  for(const q of prims){
   if(q.t==='seg'){const a=V(q.a),b=V(q.b);if(q.ex&&q.ex.includes('dasharray')){const g=new THREE.BufferGeometry().setFromPoints([a,b]);const l=new THREE.Line(g,matCable);l.computeLineDistances();eqG.add(l);continue}
    const len=a.distanceTo(b);if(len<1e-4)continue;const isRed=q.col&&q.col.includes('red');
    if(!isRed&&q.w>=.15){const d=b.clone().sub(a).normalize();let x=new THREE.Vector3(1,0,0);x.sub(d.clone().multiplyScalar(x.dot(d)));if(x.lengthSq()<1e-4)x=new THREE.Vector3(0,0,1);x.normalize();const z=x.clone().cross(d);const m=new THREE.Mesh(boxG,matPad);m.scale.set(q.w,len+.04,.075);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,d,z));eqG.add(m);continue}
    const m=new THREE.Mesh(cyl,isRed?matRed:matGrey);m.scale.set(q.w/2,len,q.w/2);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());eqG.add(m)}
   else if(q.t==='dot'){const red2=q.col&&q.col.includes('red');if(red2&&q.r>=.12){const m=new THREE.Mesh(cyl,matRed);m.scale.set(q.r,.045,q.r);m.rotation.z=Math.PI/2;m.position.copy(V(q.c));eqG.add(m);continue}const m=new THREE.Mesh(sph,red2?matRed:matGrey);m.scale.setScalar(q.r);m.position.copy(V(q.c));eqG.add(m)}
   else if(q.t==='poly'&&q.zb!==-9){const pts=q.pts.map(V);const g=new THREE.BufferGeometry();const idx=[];for(let k=1;k<pts.length-1;k++)idx.push(0,k,k+1);g.setFromPoints(pts);g.setIndex(idx);g.computeVertexNormals();const red2=q.col&&q.col.includes('red');eqG.add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:red2?red:lineC,transparent:true,opacity:.55,side:THREE.DoubleSide})))}
  }
 }
 const floor=new THREE.Mesh(new THREE.CircleGeometry(.65,40),new THREE.MeshStandardMaterial({color:lineC,roughness:1,transparent:true,opacity:.6}));floor.rotation.x=-Math.PI/2;scene.add(floor);

 const W=host.clientWidth||320,H=Math.round(W*188/220);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.setSize(W,H);renderer.outputColorSpace=THREE.SRGBColorSpace;
 host.innerHTML='';host.appendChild(renderer.domElement);
 {const c=document.createElement('p');c.className='small mut a3cred';c.style.cssText='margin:4px 0 0;font-size:11px;line-height:1.35';
  c.innerHTML='3D model: <a href="https://github.com/robin38n/human-muscle-rig" target="_blank" rel="noopener">human-muscle-rig</a> © 2026 Robin Neubauer, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Adapted from <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, CC BY 4.0.';host.appendChild(c)}renderer.domElement.style.cssText='width:100%;height:auto;display:block;touch-action:pan-y;cursor:grab';
 const camera=new THREE.PerspectiveCamera(30,W/H,.05,50);
 const cam={yaw:s.cam.yaw,pitch:s.cam.pitch};
 /* frame the figure: centre between hips and head of the first pose */
 /* frame the whole movement: every joint of every pose, plus the floor */
 let lo=[9,0,9],hi=[-9,.05,-9];for(const f of s.frames){const J=AN3.body(f);for(const q of[J.hR,J.hL,J.Hd,J.aR,J.aL,J.P,J.kR,J.kL,J.tR,J.tL])for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],q[k]);hi[k]=Math.max(hi[k],q[k])}}
 const ctr=new THREE.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1]+.12)/2,(lo[2]+hi[2])/2),size=Math.max(hi[1]+.12-lo[1],(hi[0]-lo[0])*.8,(hi[2]-lo[2])*.8)+.2,dist=Math.max(2.6,size*2.3);
 let drag=null;const el=renderer.domElement;
 el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:cam.yaw,pitch:cam.pitch};el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!drag)return;cam.yaw=drag.yaw-(e.clientX-drag.x)*.6;cam.pitch=Math.max(-5,Math.min(60,drag.pitch+(e.clientY-drag.y)*.3))});
 const end=()=>{drag=null};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);

 /* elbow or knee that puts the hand or foot on its target from the model's own shoulder or hip */
 function twoBone(A,T,L1,L2,hint){
  const d=T.clone().sub(A);let D=d.length();const dn=d.clone().normalize();D=Math.min(D,(L1+L2)*.999);
  const a=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-a*a));
  let pole=hint.clone().sub(dn.clone().multiplyScalar(hint.dot(dn)));if(pole.lengthSq()<1e-6)pole=new THREE.Vector3(0,0,1).cross(dn);pole.normalize();
  const M=A.clone().add(dn.clone().multiplyScalar(a)).add(pole.multiplyScalar(h));return[M,A.clone().add(dn.multiplyScalar(D))];
 }
 const wp=n=>bones[n].getWorldPosition(new THREE.Vector3());
 function pose(p){
  for(const k in bones){bones[k].quaternion.copy(ID)}
  for(const k in grip)if(bones[k])bones[k].quaternion.copy(grip[k]);
  const J=AN3.body(p);root.position.set(0,0,0);root.updateMatrixWorld(true);
  /* trunk: the pelvis carries the pose's up and shoulder directions; the spine stays straight above it */
  const up=V(J.u).normalize(),right=V(J.rU);right.sub(up.clone().multiplyScalar(right.dot(up))).normalize();
  const front=new THREE.Vector3().crossVectors(up,right);  /* right = -x, up = +y, front = +z: y × -x = +z */
  const Rt=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right.clone().negate(),up,front));
  setWorldQuat(bones.pelvis,Rt);
  /* shoulder rhythm: a raised arm turns the shoulder blade up (the model's own rule) */
  const rh=meta.drivers.shoulder_rhythm,rr=x=>Math.max(0,Math.min(rh.limit,(x-rh.from)*rh.share));
  const inv=Rt.clone().invert();
  for(const[sd,S,E]of[['r',J.SR,J.eR],['l',J.SL,J.eL]]){
   const d=V(E).sub(V(S)).normalize().applyQuaternion(inv);           /* arm direction in the trunk's axes */
   const a=Math.acos(Math.max(-1,Math.min(1,-d.y)))*180/Math.PI,b=Math.asin(Math.max(-1,Math.min(1,-d.z)))*180/Math.PI;
   const t=rr(a)-2*rr(b),sc=bones['scapula_'+sd],ax=JM['scapula_'+sd].dof.upward;
   if(sc&&ax)sc.quaternion.setFromAxisAngle(V(ax),t*rh.split['scapula.upward']*Math.PI/180);
  }
  root.updateMatrixWorld(true);
  /* collarbone follows the blade */
  for(const fl of meta.drivers.follow)for(const sd of['r','l']){
   const jn=fl.joint+'_'+sd,of=fl.of+'_'+sd,cb=bones[jn],ob=bones[of];if(!cb||!ob)continue;
   const pt=V(fl.point);if(sd==='l')pt.x=-pt.x;
   const ofPos=V(JM[of].position),cbPos=V(JM[jn].position);
   const wpt=pt.clone().sub(ofPos).applyMatrix4(ob.matrixWorld);
   const par=cb.parent;const lp=par.worldToLocal(wpt.clone()).sub(cb.position);
   const rest=pt.clone().sub(cbPos);cb.quaternion.setFromUnitVectors(rest.normalize(),lp.normalize());
  }
  root.updateMatrixWorld(true);
  { /* hip joints on the pose's hips before solving the limbs */
   const hm=wp('thigh_r').add(wp('thigh_l')).multiplyScalar(.5),want=V(J.HR).add(V(J.HL)).multiplyScalar(.5);root.position.add(want.sub(hm));root.updateMatrixWorld(true)}
  /* arms and legs point where the pose says */
  for(const[sd,S,E,Hh,ep]of[['r',J.SR,J.eR,J.hR,p.ep||[0,-1,-.3]],['l',J.SL,J.eL,J.hL,p.epl||[-(p.ep||[0,-1,-.3])[0],(p.ep||[0,-1,-.3])[1],(p.ep||[0,-1,-.3])[2]]]]){
   const S0=wp('upper_arm_'+sd),L1=S0.distanceTo(wp('forearm_'+sd)),L2=wp('forearm_'+sd).distanceTo(wp('hand_'+sd));
   const mid=V(S).add(V(Hh)).multiplyScalar(.5),[E2,H2]=twoBone(S0,V(Hh),L1,L2,V(E).sub(mid));
   const dU=E2.clone().sub(S0),dF=H2.clone().sub(E2);let bend=dF.clone().sub(dU.clone().normalize().multiplyScalar(dF.dot(dU.clone().normalize())));if(bend.length()<.02)bend=V(ep);
   aimFrame(bones['upper_arm_'+sd],bones['forearm_'+sd],dU,refL['upper_arm_'+sd],bend);
   aimMin(bones['forearm_'+sd],bones['hand_'+sd],dF);   /* the radius joint sits beside the elbow: aim at the wrist */
  }
  for(const[sd,Hp,K,A,T]of[['r',J.HR,J.kR,J.aR,J.tR],['l',J.HL,J.kL,J.aL,J.tL]]){
   const H0=wp('thigh_'+sd),L1=H0.distanceTo(wp('shin_'+sd)),L2=wp('shin_'+sd).distanceTo(wp('foot_'+sd));
   const mid=V(Hp).add(V(A)).multiplyScalar(.5),[K2,A2]=twoBone(H0,V(A),L1,L2,V(K).sub(mid));
   const dT=K2.clone().sub(H0),dS=A2.clone().sub(K2);let bend=dS.clone().sub(dT.clone().normalize().multiplyScalar(dS.dot(dT.clone().normalize())));if(bend.length()<.02)bend=bwd.clone();
   aimFrame(bones['thigh_'+sd],bones['shin_'+sd],dT,refL['thigh_'+sd],bend);
   aimMin(bones['shin_'+sd],bones['foot_'+sd],dS);
   /* the foot follows the pose's ankle-to-toe line, so soles rest flat on a floor or a platform */
   const tt=V(T).sub(V(A)),fr=V(JM['toes_'+sd].position).sub(V(JM['foot_'+sd].position));
   if(tt.lengthSq()>1e-6){tt.normalize();const sole=Math.atan2(-fr.y,Math.hypot(fr.x,fr.z));          /* the model's ankle sits above the sole */
    const side=new THREE.Vector3().crossVectors(tt,dS).normalize();if(side.lengthSq()>.5)tt.applyAxisAngle(side,sole);
    aimMin(bones['foot_'+sd],bones['toes_'+sd],tt)}
  }
  /* soft tissue round big joints bends in stages */
  for(const j of meta.joints)if(j.ease&&bones[j.name]&&bones[j.ease.of+''])bones[j.name].quaternion.copy(ID).slerp(bones[j.ease.of].quaternion,j.ease.share);
  /* place the body: hip joints on the pose's hips; standing poses keep the feet on the floor */
  root.updateMatrixWorld(true);
  const onFloor=J.aR[1]<.15&&J.aL[1]<.15;
  if(onFloor){const fa=bones.foot_r.getWorldPosition(new THREE.Vector3()).y,fb=bones.foot_l.getWorldPosition(new THREE.Vector3()).y;root.position.y+=((J.aR[1]+J.aL[1])/2+.06*k)-(fa+fb)/2;root.updateMatrixWorld(true)}
  /* equipment, at the model's real palms */
  const pr=sd=>{const h=bones['hand_'+sd].getWorldPosition(new THREE.Vector3()),m=bones['middle_01_'+sd];const k=m?m.getWorldPosition(new THREE.Vector3()):h;return h.clone().lerp(k,.6)};
  const J2={...J,hR:pr('r').toArray(),hL:pr('l').toArray()};
  eqG.clear();buildPrims([...s.stat(J2),...s.eq(J2)]);
 }
 const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 function lerp(a,b,k){if(typeof a==='number'&&typeof b==='number')return a+(b-a)*k;if(Array.isArray(a)&&Array.isArray(b))return a.map((x,i)=>lerp(x,b[i],k));if(a&&typeof a==='object'&&b&&typeof b==='object'){const o={};for(const key in a)o[key]=key in b?lerp(a[key],b[key],k):a[key];for(const key in b)if(!(key in a))o[key]=b[key];return o}return k<.5?a:b}
 const fr=s.frames,still=matchMedia('(prefers-reduced-motion: reduce)').matches,move=950,hold=380;let t0=null,stopped=false;
 function frame(ts){
  if(stopped||!host.isConnected){renderer.dispose();return}
  if(t0==null)t0=ts;let p;
  if(still||fr.length<2)p=fr[fr.length-1];else{const per=move+hold,n=fr.length,tt=(ts-t0)%(per*n),i=Math.floor(tt/per),r=tt-i*per,a=fr[i],b=fr[(i+1)%n],hd=a.pass?0:hold;p=lerp(a,b,r<hd?0:ease(Math.min(1,(r-hd)/(per-hd))))}
  pose(p);
  const ya=cam.yaw*Math.PI/180,pa=cam.pitch*Math.PI/180;
  camera.position.set(ctr.x-Math.sin(ya)*Math.cos(pa)*dist,ctr.y+Math.sin(pa)*dist,ctr.z+Math.cos(ya)*Math.cos(pa)*dist);camera.lookAt(ctr);
  renderer.render(scene,camera);requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
 return()=>{stopped=true};
}
