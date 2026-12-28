// المركى 3D. three.js (MIT). يرسم بس وهو يتحرك
// هذا المصدر. النسخة المستخدمة cushion3d.js: npx esbuild cushion3d.src.js --bundle --minify --format=esm --target=es2020 --outfile=cushion3d.js (three 0.188)
import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,Mesh,MeshStandardMaterial,CanvasTexture,SRGBColorSpace,DirectionalLight,HemisphereLight,Group,CatmullRomCurve3,TubeGeometry,Vector3,Color,SphereGeometry,ConeGeometry,Raycaster,Vector2,RepeatWrapping} from "three";
const N=44,side=(u,v)=>[u*(1-.055*(1-v*v)*-1)*1.0,v*(1+.055*(1-u*u))];
export default function(el,opt){
  const cv=document.createElement("canvas"),r=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"low-power"});
  r.setPixelRatio(Math.min(devicePixelRatio,2));cv.style.cssText="display:block;width:100%;height:100%;touch-action:pan-y;cursor:pointer";
  const sc=new Scene(),cam=new PerspectiveCamera(28,1,.1,50);cam.position.set(0,0,6.6);
  sc.add(new HemisphereLight(0xffffff,0x9a5a6a,1.5));const k=new DirectionalLight(0xffffff,2.5);k.position.set(-2.4,3,4);sc.add(k);const k2=new DirectionalLight(0x8df0b4,1.1);k2.position.set(3,-2,-1);sc.add(k2);
  const g=new Group();sc.add(g);
  // خامة قماش: خيوط متقاطعة
  const wc=document.createElement("canvas");wc.width=wc.height=64;const w=wc.getContext("2d");w.fillStyle="#888";w.fillRect(0,0,64,64);for(let y=0;y<16;y++)for(let x=0;x<16;x++){w.fillStyle=(x+y)%2?"#c4c4c4":"#4c4c4c";w.fillRect(x*4,y*4,(x+y)%2?4:3,(x+y)%2?3:4)}
  const weave=new CanvasTexture(wc);weave.wrapS=weave.wrapT=RepeatWrapping;weave.repeat.set(14,14);
  const tc=document.createElement("canvas");tc.width=tc.height=768;const tx=tc.getContext("2d"),tex=new CanvasTexture(tc);tex.colorSpace=SRGBColorSpace;tex.anisotropy=8;
  const mat=new MeshStandardMaterial({map:tex,bumpMap:weave,bumpScale:1.1,roughness:.88});
  const hgt=(u,v)=>.62*Math.pow(Math.max(0,(1-u*u)*(1-v*v)),.4);
  const sheet=s=>{const n=(N+1)**2,p=new Float32Array(n*3),uv=new Float32Array(n*2),ix=[];
    for(let j=0,i=0;j<=N;j++)for(let q=0;q<=N;q++,i++){const u=Math.sin((q/N*2-1)*Math.PI/2),v=Math.sin((j/N*2-1)*Math.PI/2),[x,y]=side(u,v);
      const cr=.018*Math.sin(u*17+v*3)*Math.pow(Math.abs(v),6)+.018*Math.sin(v*17-u*3)*Math.pow(Math.abs(u),6);
      p[i*3]=x;p[i*3+1]=y;p[i*3+2]=s*(hgt(u,v)+cr*(1-Math.max(u*u,v*v)));uv[i*2]=s>0?(u+1)/2:1-(u+1)/2;uv[i*2+1]=(v+1)/2;
      if(q<N&&j<N){const a=i,b=i+1,c=i+N+1,d=c+1;s>0?ix.push(a,b,d,a,d,c):ix.push(a,d,b,a,c,d)}}
    const ge=new BufferGeometry();ge.setAttribute("position",new BufferAttribute(p,3));ge.setAttribute("uv",new BufferAttribute(uv,2));ge.setIndex(ix);ge.computeVertexNormals();ge.userData=p.slice();const m=new Mesh(ge,mat);g.add(m);return m};
  const F=sheet(1),B=sheet(-1);
  // القيطان على الحافة والكركوش على الزوايا
  const pts=[];for(let e=0;e<4;e++)for(let i=0;i<12;i++){const t=i/12*2-1,[u,v]=[[t,-1],[1,t],[-t,1],[-1,-t]][e],[x,y]=side(u,v);pts.push(new Vector3(x,y,0))}
  const pm=new MeshStandardMaterial({roughness:.6}),tm=new MeshStandardMaterial({roughness:.8});g.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(pts,true,"catmullrom",.5),160,.04,8,true),pm));
  const tas=[];for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const t=new Group(),s=new Mesh(new SphereGeometry(.085,16,12),pm),c=new Mesh(new ConeGeometry(.12,.34,10,1),tm);c.position.y=-.2;t.add(s,c);t.position.set(a*1.05,b*1.05,0);g.add(t);tas.push(t)}
  let W=0,raf=0,last=0,rx=-.1,ry=.38,tx_=-.1,ty=.38,vx=0,vy=0,sq=0,sv=0,dent=0,dv=0,du=0,dw=0,spin=0,dirty=true;
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  function shape(){for(const [m,s] of [[F,1],[B,-1]]){const a=m.geometry.attributes.position,b=m.geometry.userData;for(let i=0;i<a.count;i++){const x=b[i*3],y=b[i*3+1],z=b[i*3+2],d=(x-du)**2+(y-dw)**2;a.array[i*3+2]=z*(1+(s>0?-dent*Math.exp(-d/.22)+dent*.16:dent*.1))}a.needsUpdate=true;m.geometry.computeVertexNormals()}}
  function frame(now){const dt=Math.min(.03,(now-last)/1000);last=now;
    vx+=((tx_-rx)*70-vx*9)*dt;rx+=vx*dt;vy+=((ty+spin-ry)*70-vy*9)*dt;ry+=vy*dt;sv+=(-sq*260-sv*11)*dt;sq+=sv*dt;dv+=(-dent*210-dv*13)*dt;dent+=dv*dt;
    g.rotation.set(rx,ry,-.09+vy*.012);g.scale.set(1+sq*.5,1-sq,1+sq*.5);g.position.y=.12+sq*-.6;
    tas.forEach((t,i)=>{t.rotation.z=(i%3?1:-1)*.2-g.rotation.z-vy*.09;t.rotation.x=-rx-vx*.08});
    if(Math.abs(dent)>.002||dirty)shape();r.render(sc,cam);dirty=false;
    if([vx,vy,sv,dv,sq,dent].some(x=>Math.abs(x)>.004)||Math.abs(ty+spin-ry)>.003)raf=requestAnimationFrame(frame);else raf=0}
  const run=()=>{if(!raf&&W){last=performance.now();raf=requestAnimationFrame(frame)}};
  const size=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;W=w;r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=6.6*Math.max(1,h/w);cam.updateProjectionMatrix();dirty=true;run()};
  const poke=(u=.1,v=.1)=>{du=u;dw=v;dv=11;sv=1.6;if(!calm)vy+=u*7,vx+=-v*7;run()};
  const ray=new Raycaster(),pt=new Vector2();
  cv.addEventListener("pointermove",e=>{if(calm)return;const b=cv.getBoundingClientRect();ty=((e.clientX-b.left)/b.width-.5)*1.3;tx_=((e.clientY-b.top)/b.height-.5)*.8;run()});
  cv.addEventListener("pointerleave",()=>{ty=.38;tx_=-.1;run()});
  cv.addEventListener("click",e=>{const b=cv.getBoundingClientRect();pt.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pt,cam);const h=ray.intersectObject(F)[0];if(h){const l=g.worldToLocal(h.point.clone());poke(l.x,l.y)}else poke()});
  new ResizeObserver(size).observe(el);let first=true;
  return{poke,set(svg,trim){const im=new Image();im.onload=()=>{tx.drawImage(im,0,0,768,768);tex.needsUpdate=true;pm.color=new Color(trim);tm.color=new Color(trim);if(first){el.replaceChildren(cv);first=false;size();if(!calm)ry=-2.4}else if(!calm){spin+=Math.PI*2}dirty=true;dv=calm?0:5;size()};im.src="data:image/svg+xml,"+encodeURIComponent(svg)}}
}
