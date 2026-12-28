// كلمة استراحة 3D بثلاث خامات: sh شماغ، ca نفخ، wa لوحة لمبات. three.js (MIT). يرسم بس وهو يتحرك
// هذا المصدر. النسخة المستخدمة word3d.js: npx esbuild word3d.src.js --bundle --minify --format=esm --target=es2020 --outfile=word3d.js (three 0.188)
// letters.js من خطوط Marhey وBaloo Bhaijaan 2 وChanga (OFL)
import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,Mesh,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,InstancedMesh,CanvasTexture,SRGBColorSpace,DirectionalLight,Group,CatmullRomCurve3,TubeGeometry,Vector3,Color,SphereGeometry,Raycaster,Vector2,RepeatWrapping,PMREMGenerator,Object3D,NoToneMapping} from "three";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import L from "./letters.js";
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function shemagh(){const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle="#fffaf2";x.fillRect(0,0,256,256);x.fillStyle="#e2102c";
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=i*64,b=j*64;if((i+j)%2)x.fillRect(a+4,b+4,56,56);else{x.fillRect(a+24,b-6,16,76);x.fillRect(a-6,b+24,76,16)}}
  x.fillStyle="#fffaf2";for(let j=0;j<4;j++)for(let i=0;i<4;i++)if((i+j)%2)for(const [p,q] of [[16,16],[36,16],[16,36],[36,36]])x.fillRect(i*64+p,j*64+q,12,12);
  const t=new CanvasTexture(c);t.wrapS=t.wrapT=RepeatWrapping;t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t}
export default function(el,kind,cols){
  const cv=document.createElement("canvas"),r=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"low-power",preserveDrawingBuffer:!!window.SHOT});
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=NoToneMapping;cv.style.cssText="display:block;width:100%;height:100%;touch-action:pan-y;cursor:pointer";
  const sc=new Scene(),cam=new PerspectiveCamera(24,1,.1,50),pm=new PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment(),.03).texture;sc.environmentIntensity=kind=="ca"?.55:.4;
  const k=new DirectionalLight(0xffffff,kind=="sh"?2.1:1.9);k.position.set(-2,3,4);sc.add(k);
  const root=new Group();sc.add(root);const sheMap=kind=="sh"&&shemagh(),hit=[],bulbs=[];
  const P=L[kind].map((d,i)=>{
    const q=new Int16Array(raw(d.p)),t=new Uint16Array(raw(d.t)),e=new Uint8Array(raw(d.e)),n=e.length;let cx=0,cy=0;for(let j=0;j<n;j++){cx+=q[j*3];cy+=q[j*3+1]}cx/=n;cy/=n;
    const slab=kind=="wa"?.09:0,deep=kind=="wa"?1:1,pos=[],uv=[],ix=[];
    for(const s of [1,-1])for(let j=0;j<n;j++){pos.push((q[j*3]-cx)/16000,(q[j*3+1]-cy)/16000,s*(q[j*3+2]/16000*(s>0?1:deep)+slab));uv.push(q[j*3]/16000*3.8,q[j*3+1]/16000*3.8)}
    for(let j=0;j<t.length;j+=3){ix.push(t[j],t[j+1],t[j+2]);ix.push(n+t[j],n+t[j+2],n+t[j+1])}
    // ضلوع الحافة: تظهر مرة وحدة بين المثلثات
    const E=new Map();for(let j=0;j<t.length;j+=3)for(let a=0;a<3;a++){const u=t[j+a],v=t[j+(a+1)%3];const b=v+"_"+u;E.has(b)?E.delete(b):E.set(u+"_"+v,[u,v])}
    const next=new Map([...E.values()]);const loops=[];while(next.size){let s=next.keys().next().value,c=s,l=[];while(next.has(c)){l.push(c);const m=next.get(c);next.delete(c);c=m}loops.push(l)}
    const G=new BufferGeometry();G.setAttribute("position",new BufferAttribute(new Float32Array(pos),3));G.setAttribute("uv",new BufferAttribute(new Float32Array(uv),2));G.setIndex(ix);G.computeVertexNormals();
    const col=new Color(cols[kind=='wa'?0:i%cols.length]);
    const mat=kind=="sh"?new MeshPhysicalMaterial({map:sheMap,roughness:.85,sheen:.6,sheenRoughness:.5,sheenColor:new Color("#ffd9d9")}):kind=="ca"?new MeshPhysicalMaterial({color:col,roughness:.16,clearcoat:1,clearcoatRoughness:.06}):new MeshPhysicalMaterial({color:col,roughness:.35,clearcoat:.6,clearcoatRoughness:.2});
    const g=new Group(),m=new Mesh(G,mat);m.userData.i=i;g.add(m);hit.push(m);
    if(kind!="wa"){const tm=new MeshPhysicalMaterial({color:kind=="sh"?new Color("#17120f"):col.clone().multiplyScalar(.82),roughness:kind=="sh"?.7:.25});
      for(const l of loops){if(l.length<8)continue;const c=new CatmullRomCurve3(l.map(j=>new Vector3(pos[j*3],pos[j*3+1],0)),true);g.add(new Mesh(new TubeGeometry(c,l.length*2,kind=="sh"?.0105:.0075,6,true),tm))}}
    else{const sp=[],si=[];for(const l of loops){for(let a=0;a<l.length;a++){const u=l[a],v=l[(a+1)%l.length],b=sp.length/3;for(const j of [u,v])sp.push(pos[j*3],pos[j*3+1],slab,pos[j*3],pos[j*3+1],-slab);si.push(b,b+1,b+2,b+2,b+1,b+3)}}
      const S=new BufferGeometry();S.setAttribute("position",new BufferAttribute(new Float32Array(sp),3));S.setIndex(si);S.computeVertexNormals();g.add(new Mesh(S,new MeshStandardMaterial({color:new Color(cols[cols.length-1]),roughness:.5,side:2})));
      // لمبات على وسط الحرف
      const c=[];let zm=0;for(let j=0;j<n;j++)zm=Math.max(zm,pos[j*3+2]-slab);const o=[...Array(n).keys()].filter(j=>!e[j]).sort((a,b)=>pos[b*3+2]-pos[a*3+2]);for(const j of o){if(pos[j*3+2]<slab+(zm<.045?zm*.94:.037))break;if(c.every(z=>Math.hypot(pos[j*3]-pos[z*3],pos[j*3+1]-pos[z*3+1])>.082))c.push(j)}
      const b=new InstancedMesh(new SphereGeometry(.02,14,10),new MeshBasicMaterial({toneMapped:false}),c.length),D=new Object3D();c.forEach((j,z)=>{D.position.set(pos[j*3],pos[j*3+1],pos[j*3+2]+.008);D.updateMatrix();b.setMatrixAt(z,D.matrix);b.setColorAt(z,new Color("#fff3c4"))});b.userData.x=c.map(j=>pos[j*3]+cx/16000);bulbs.push(b);g.add(b)}
    root.add(g);return{g,x:cx/16000,y:cy/16000,s:0,v:0,h:0,hv:0,a:0,av:0,on:calm}});
  let W=0,raf=0,last=0,rx=0,ry=0,tx=-.12,ty=.22,vx=0,vy=0,t0=0,lit=0;
  const on=new Color("#fff6cf"),off=new Color("#c98a2e");
  function frame(now){const dt=Math.min(.028,(now-last)/1000);last=now;if(!t0)t0=now;let mv=false;
    vx+=((tx-rx)*60-vx*9)*dt;rx+=vx*dt;vy+=((ty-ry)*60-vy*9)*dt;ry+=vy*dt;root.rotation.set(-rx,ry,0);
    P.forEach((p,i)=>{if(!p.on&&now-t0>120+i*70){p.on=true;p.v=5}
      const to=p.on?1:0;p.v+=((to-p.s)*190-p.v*(kind=="ca"?8:13))*dt;p.s=Math.max(.001,p.s+p.v*dt);p.hv+=(-p.h*150-p.hv*9)*dt;p.h+=p.hv*dt;p.av+=(-p.a*110-p.av*6)*dt;p.a+=p.av*dt;
      const q=p.h*1.6;p.g.position.set(p.x,p.y+Math.max(p.h,-.02)*.8,Math.abs(p.a)*.05);p.g.scale.set(p.s*(1-q*.5),p.s*(1+q),p.s*(1-q*.5));p.g.rotation.set(0,p.a,-p.a*.22);
      if(!p.on||Math.abs(p.s-1)+Math.abs(p.v)*.05+Math.abs(p.h)+Math.abs(p.hv)*.05+Math.abs(p.a)*.3+Math.abs(p.av)*.03>.004)mv=true});
    if(bulbs.length&&lit>0){lit-=dt;mv=true;bulbs.forEach(b=>{b.userData.x.forEach((x,j)=>b.setColorAt(j,lit<=0||Math.sin(x*9+now*.011)>-.2?on:off));b.instanceColor.needsUpdate=true})}
    r.render(sc,cam);if(mv||Math.abs(tx-rx)+Math.abs(ty-ry)+Math.abs(vx)+Math.abs(vy)>.004)raf=requestAnimationFrame(frame);else raf=0}
  const run=()=>{if(!raf&&W&&seen){last=performance.now();raf=requestAnimationFrame(frame)}};let seen=false;
  if(calm)P.forEach(p=>p.s=1);
  const poke=i=>{const p=P[i];if(!p)return;p.hv=calm?.3:1.15;if(!calm)p.av=(i%2?-1:1)*9;lit=1.6;for(const j of [i-1,i+1])if(P[j]&&!calm)P[j].hv+=.45;run()};
  const ray=new Raycaster(),pt=new Vector2();
  cv.addEventListener("pointermove",e=>{if(calm)return;const b=cv.getBoundingClientRect();ty=((e.clientX-b.left)/b.width-.5)*.9;tx=-((e.clientY-b.top)/b.height-.5)*.7;run()});
  cv.addEventListener("pointerleave",()=>{ty=.22;tx=-.12;run()});
  cv.addEventListener("click",e=>{const b=cv.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,cam);const h=ray.intersectObjects(hit)[0];if(h)poke(h.object.userData.i);else P.forEach((_,i)=>setTimeout(poke,i*60,i))});
  const ro=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;W=w;r.setSize(w,h,false);cam.aspect=w/h;const f=Math.tan(12*Math.PI/180);cam.position.set(0,0,Math.max(1.06/(f*cam.aspect),.4/f)+.15);cam.updateProjectionMatrix();if(!raf&&seen)r.render(sc,cam);run()});ro.observe(el);
  const io=new IntersectionObserver(q=>{seen=q[0].isIntersecting;if(seen)run()});io.observe(cv);
  el.replaceChildren(cv);return{poke,stop(){seen=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();r.dispose();r.forceContextLoss()}}}
