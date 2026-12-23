/* Realistic 3D exercise figure: a rigged human model (X Bot, Mixamo) posed from the app's exercise poses (AN3). */
import * as THREE from 'three';
import {GLTFLoader} from './vendor/jsm/loaders/GLTFLoader.js';
import {clone as skClone} from './vendor/jsm/utils/SkeletonUtils.js';

let modelP=null;
function loadModel(){
 if(!modelP)modelP=import('./assets/xbot-model.js').then(m=>{const bin=atob(m.default),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);return new GLTFLoader().parseAsync(buf.buffer,'')});
 return modelP}

const V=(a)=>new THREE.Vector3(a[0],a[1],a[2]);
/* read an app colour; the browser resolves light-dark() and var() to plain rgb first */
const css=(el,name,fb)=>{try{const s=document.createElement('span');s.style.color=`var(${name}, ${fb})`;(el.isConnected?el:document.body).appendChild(s);const v=getComputedStyle(s).color;s.remove();const m=v.match(/[\d.]+/g);if(m&&m.length>=3)return new THREE.Color().setRGB(m[0]/255,m[1]/255,m[2]/255,THREE.SRGBColorSpace)}catch(e){}return new THREE.Color(fb)};

/* which skin areas belong to which muscle groups (by the bones that move them, in the model's rest pose) */
const B=n=>'mixamorig'+n;
function muscleWeights(mesh){
 const g=mesh.geometry,pos=g.attributes.position,nor=g.attributes.normal,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,bones=mesh.skeleton.bones.map(b=>b.name),n=pos.count;
 const W={};const add=(k,i,v)=>{(W[k]||(W[k]=new Float32Array(n)))[i]+=v};
 const p=new THREE.Vector3(),q=new THREE.Vector3();
 for(let i=0;i<n;i++){
  p.fromBufferAttribute(pos,i);q.fromBufferAttribute(nor,i);
  const ws={};for(let k=0;k<4;k++){const w=sw.getComponent(i,k);if(w>0){const nm=bones[si.getComponent(i,k)];ws[nm]=(ws[nm]||0)+w}}
  const w=(...ns)=>ns.reduce((s,x)=>s+(ws[B(x)]||0),0);
  const front=q.z>.15,back=q.z<-.15;
  const chest=w('Spine2'),mid=w('Spine1'),low=w('Spine');
  if(front){add('Chest',i,chest*(p.y>0?1:1));add('Upper chest',i,chest);add('Abs',i,(mid+low)*.9);add('Obliques',i,(mid+low)*Math.min(1,Math.abs(q.x)*2))}
  if(back){add('Lats',i,(chest+mid)*Math.min(1,.4+Math.abs(p.x)*4));add('Upper back',i,chest);add('Lower back',i,low+w('Hips')*.3)}
  add('Traps',i,w('Neck')*(back?1:.3)+w('LeftShoulder','RightShoulder')*.6);
  const arm=w('LeftArm','RightArm'),fore=w('LeftForeArm','RightForeArm');
  const nearShoulder=Math.max(0,1-Math.max(0,Math.abs(p.x)-.18)/.12);
  add('Front delts',i,arm*nearShoulder*(q.z>0?1:.3));add('Side delts',i,arm*nearShoulder*(q.y>0?1:.4));add('Rear delts',i,arm*nearShoulder*(q.z<0?1:.3));
  const upper=arm*(1-nearShoulder*.7);add('Biceps',i,upper*(q.z>0||q.y<0?1:0));add('Triceps',i,upper*(q.z<0||q.y>.3?1:0));add('Forearms',i,fore);
  const th=w('LeftUpLeg','RightUpLeg'),shin=w('LeftLeg','RightLeg');
  add('Quads',i,th*(q.z>0?1:0));add('Hamstrings',i,th*(q.z<0?1:0));add('Adductors',i,th*(Math.sign(q.x)!==Math.sign(p.x)?1:0)*.8);
  add('Glutes',i,(w('Hips')+th*.3)*(back&&p.y<1.0?1:0));add('Calves',i,shin*(q.z<0?1:.2));
 }
 return W;
}
function paint(mesh,W,M,base,red){
 const n=mesh.geometry.attributes.position.count,col=new Float32Array(n*3),c=new THREE.Color();
 for(let i=0;i<n;i++){let l=0;if(M){for(const m of M.p||[])if(W[m])l=Math.max(l,Math.min(1,W[m][i])*1);for(const m of M.s||[])if(W[m])l=Math.max(l,Math.min(1,W[m][i])*.45)}
  c.copy(base).lerp(red,Math.min(.85,l*.9));col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 mesh.geometry.setAttribute('color',new THREE.BufferAttribute(col,3));
}

/* pose the skeleton so each bone points where the app's pose says */
const _q=new THREE.Quaternion(),_v=new THREE.Vector3(),_w=new THREE.Vector3();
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

export async function mount(host,name,{onFail}={}){
 const AN3=window.AN3;const s=AN3&&AN3.spec(name);if(!s)throw new Error('no pose');
 let M=null;try{M=window.musOf?window.musOf(name):null}catch(e){}
 const gltf=await loadModel();
 const root=skClone(gltf.scene);
 const bones={};root.traverse(o=>{if(o.isBone)bones[o.name]=o});
 const rest={};for(const k in bones)rest[k]=bones[k].quaternion.clone();
 const surface=[],joints=[];root.traverse(o=>{if(o.isSkinnedMesh){o.frustumCulled=false;(o.name.includes('Surface')?surface:joints).push(o)}});
 const red=css(host,'--red','#d9271c'),base=new THREE.Color('#d6d4cf'),dark=new THREE.Color('#5d5f66');
 for(const m of surface){m.geometry=m.geometry.clone();if(!m.geometry.userData.W)m.geometry.userData.W=muscleWeights(m);paint(m,m.geometry.userData.W,M,base,red);m.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.05})}
 for(const m of joints)m.material=new THREE.MeshStandardMaterial({color:dark,roughness:.5,metalness:.1});
 /* rest-pose references (the model faces +z, its right side is -x, like the app's poses) */
 root.updateMatrixWorld(true);
 const refL={};const fwd=new THREE.Vector3(0,0,1),bwd=new THREE.Vector3(0,0,-1);
 const toLocal=(bn,wv)=>wv.clone().applyQuaternion(worldQuat(bones[bn]).invert());
 for(const sd of['Left','Right']){refL[sd+'Arm']=toLocal(B(sd+'Arm'),fwd);refL[sd+'UpLeg']=toLocal(B(sd+'UpLeg'),bwd)}
 const curl={};const down=new THREE.Vector3(0,-1,0);
 for(const sd of['Left','Right'])for(const f of['Index','Middle','Ring','Pinky','Thumb'])for(let k=1;k<=3;k++){const bn=B(sd+'Hand'+f+k),bo=bones[bn],ch=bones[B(sd+'Hand'+f+(k+1))];if(!bo||!ch)continue;
  const a=ch.getWorldPosition(new THREE.Vector3()).sub(bo.getWorldPosition(new THREE.Vector3())).normalize(),ax=a.clone().cross(f==='Thumb'?new THREE.Vector3(0,0,sd==='Left'?-1:1).add(down).normalize():down).normalize();
  const Wr=worldQuat(bo),Rw=new THREE.Quaternion().setFromAxisAngle(ax,f==='Thumb'?(k===1?.25:.45):(k===1?1.0:.9));curl[bn]=Wr.clone().invert().multiply(Rw).multiply(Wr)}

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
 host.innerHTML='';host.appendChild(renderer.domElement);renderer.domElement.style.cssText='width:100%;height:auto;display:block;touch-action:pan-y;cursor:grab';
 const camera=new THREE.PerspectiveCamera(30,W/H,.05,50);
 const cam={yaw:s.cam.yaw,pitch:s.cam.pitch};
 /* frame the figure: centre between hips and head of the first pose */
 /* frame the whole movement: every joint of every pose, plus the floor */
 let lo=[9,0,9],hi=[-9,.05,-9];for(const f of s.frames){const J=AN3.body(f);for(const q of[J.hR,J.hL,J.Hd,J.aR,J.aL,J.P,J.kR,J.kL,J.tR,J.tL])for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],q[k]);hi[k]=Math.max(hi[k],q[k])}}
 const ctr=new THREE.Vector3((lo[0]+hi[0])/2,(lo[1]+hi[1]+.12)/2,(lo[2]+hi[2])/2),size=Math.max(hi[1]+.12-lo[1],(hi[0]-lo[0])*.8,(hi[2]-lo[2])*.8),dist=Math.max(2.6,size*2.3);
 let drag=null;const el=renderer.domElement;
 el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw:cam.yaw,pitch:cam.pitch};el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!drag)return;cam.yaw=drag.yaw-(e.clientX-drag.x)*.6;cam.pitch=Math.max(-5,Math.min(60,drag.pitch+(e.clientY-drag.y)*.3))});
 const end=()=>{drag=null};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);

 function pose(p){
  for(const k in rest)bones[k].quaternion.copy(rest[k]);
  for(const k in curl)bones[k].quaternion.multiply(curl[k]);
  const J=AN3.body(p),hips=bones[B('Hips')];
  hips.position.set(0,0,0);root.position.set(0,0,0);root.updateMatrixWorld(true);
  /* torso: spine points along the pose's up direction, shoulders along its right */
  const spine=bones[B('Spine')],neck=bones[B('Neck')];
  const up=V(J.u),right=V(J.rU);
  spine.updateMatrixWorld(true);const sw=spine.getWorldPosition(new THREE.Vector3()),nw=neck.getWorldPosition(new THREE.Vector3());
  _q.setFromUnitVectors(nw.sub(sw).normalize(),up);setWorldQuat(spine,_q.clone().multiply(worldQuat(spine)));
  const la=bones[B('LeftArm')].getWorldPosition(new THREE.Vector3()),ra=bones[B('RightArm')].getWorldPosition(new THREE.Vector3());
  const cur=ra.sub(la);cur.sub(up.clone().multiplyScalar(cur.dot(up))).normalize();const want=right.clone().sub(up.clone().multiplyScalar(right.dot(up))).normalize();
  let ang=Math.acos(Math.max(-1,Math.min(1,cur.dot(want))));if(cur.clone().cross(want).dot(up)<0)ang=-ang;
  _q.setFromAxisAngle(up,ang);setWorldQuat(spine,_q.clone().multiply(worldQuat(spine)));
  /* head follows the pose's nod */
  /* arms and legs */
  for(const[sd,S,E,Hh,ep]of[['Right',J.SR,J.eR,J.hR,p.ep||[0,-1,-.3]],['Left',J.SL,J.eL,J.hL,p.epl||[-(p.ep||[0,-1,-.3])[0],(p.ep||[0,-1,-.3])[1],(p.ep||[0,-1,-.3])[2]]]]){
   const dU=V(E).sub(V(S)),dF=V(Hh).sub(V(E));let bend=dF.clone().sub(dU.clone().normalize().multiplyScalar(dF.dot(dU.clone().normalize())));if(bend.length()<.02)bend=V(ep);
   aimFrame(bones[B(sd+'Arm')],bones[B(sd+'ForeArm')],dU,refL[sd+'Arm'],bend);
   aimMin(bones[B(sd+'ForeArm')],bones[B(sd+'Hand')],dF);
  }
  for(const[sd,Hp,K,A,T]of[['Right',J.HR,J.kR,J.aR,J.tR],['Left',J.HL,J.kL,J.aL,J.tL]]){
   const dT=V(K).sub(V(Hp)),dS=V(A).sub(V(K));let bend=dS.clone().sub(dT.clone().normalize().multiplyScalar(dS.dot(dT.clone().normalize())));if(bend.length()<.02)bend=new THREE.Vector3(0,0,-1);
   aimFrame(bones[B(sd+'UpLeg')],bones[B(sd+'Leg')],dT,refL[sd+'UpLeg'],bend);
   aimMin(bones[B(sd+'Leg')],bones[B(sd+'Foot')],dS);
   aimMin(bones[B(sd+'Foot')],bones[B(sd+'ToeBase')],V(T).sub(V(A)));
  }
  /* place the body: hips at the pose's pelvis; standing poses keep the feet on the floor */
  root.updateMatrixWorld(true);
  const hp=hips.getWorldPosition(new THREE.Vector3());root.position.copy(V(J.P).sub(hp));root.position.y+=.02;root.updateMatrixWorld(true);
  const onFloor=J.aR[1]<.15&&J.aL[1]<.15;
  if(onFloor){const fa=bones[B('RightFoot')].getWorldPosition(new THREE.Vector3()).y,fb=bones[B('LeftFoot')].getWorldPosition(new THREE.Vector3()).y;root.position.y+=((J.aR[1]+J.aL[1])/2+.02)-(fa+fb)/2;root.updateMatrixWorld(true)}
  /* equipment, using the model's real hand positions */
  const hR=bones[B('RightHand')].getWorldPosition(new THREE.Vector3()),hL=bones[B('LeftHand')].getWorldPosition(new THREE.Vector3());
  const palm=(h,f)=>{const d=h.clone().sub(f).normalize();return h.clone().add(d.multiplyScalar(.07))};
  const fR=bones[B('RightForeArm')].getWorldPosition(new THREE.Vector3()),fL=bones[B('LeftForeArm')].getWorldPosition(new THREE.Vector3());
  const J2={...J,hR:palm(hR,fR).toArray(),hL:palm(hL,fL).toArray()};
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
