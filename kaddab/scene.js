/* المجلس المرسوم حق «كذّاب المجلس»: رسمة الغرفة، وفوقها الجالسين طبقات، والكاميرا تلف داخلها من مكانك.
   Majlis.start(host) يحمّله، وMajlis.set(s,opt) يعطيه حالة اللعبة كل ما تغيرت، والباقي (الحركة والنظر والقهوجي) عليه.
   الرسومات في scene/: s1..s6 الشخصيات من الجنب، وc1..c6 من قدام، وq القهوجي. ومقاسات القص والمفاصل في rig.js (window.KRIG).
   كل المقاسات بمقاس رسمة الغرفة 1152×768، ومقاسات الشخصية بمقاس رسمتها 768×768. */
(function(){
"use strict";
const W=1152,H=768,F=1000,PI=Math.PI,TAU=PI*2,D=PI/180,DIR="scene/";
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>{t=cl(t);return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t,mix=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)],bk=t=>{t=cl(t)-1;return 1+2.2*t*t*t+1.2*t*t};
let gl,cv,host,U={},T={},raf=0,last=0,slow=0,dpr=2,labels=null,ready=null,S=null,O={},now=0,timers=[],tws=[],fx=[],prev={},ver="";

/* ---------- الرسم: مثلثات بصورة ---------- */
const VS=`#version 300 es
in vec2 p;in vec2 t;in float a;uniform vec4 c;uniform vec4 o;uniform vec2 s;out vec2 v;out float A;
void main(){vec3 q=vec3((p-vec2(${W/2}.,${H/2}.))*o.x,${F}.*o.x);q.xy-=o.yz;float X=q.x*c.x-q.z*c.y,Z=q.x*c.y+q.z*c.x;v=t;A=a;gl_Position=vec4(X*s.x*c.z,-q.y*s.y*c.z+c.w*Z,0.,Z);}`;
const FS=`#version 300 es
precision mediump float;in vec2 v;in float A;uniform sampler2D x;uniform vec2 m;uniform float b;out vec4 f;
void main(){vec4 k=texture(x,v,b);f=m.x>0.?vec4(.2,.06,.01,1.)*k.a*m.y*A:k*m.y*A;}`;
function initGL(){
  gl=cv.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});if(!gl)throw new Error("webgl2");
  const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(P,o)}
  gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error("link");gl.useProgram(P);for(const n of"cosmxb")U[n]=gl.getUniformLocation(P,n);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  [["p",2,0],["t",2,8],["a",1,16]].forEach(([n,k,o])=>{const l=gl.getAttribLocation(P,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,20,o)});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
function tex(n,im,mirror){const t=gl.createTexture(),p=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
  p(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);p(gl.TEXTURE_WRAP_S,mirror?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE);p(gl.TEXTURE_WRAP_T,mirror?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE);T[n]=t}
let depth=1;
const view={x:W/2,yaw:0,zoom:1.1,tx:0,free:0,drag:0,to:W/2,k:5,hw:.4,lo:0,hi:W};
// o: al شفافية، sh ظل، bias تنعيم
function draw(n,v,ix,o={}){if(!T[n]||o.al<=0)return;gl.bindTexture(gl.TEXTURE_2D,T[n]);gl.uniform4f(U.o,depth,view.tx,0,0);gl.uniform2f(U.m,o.sh?1:0,o.al===undefined?1:o.al);gl.uniform1f(U.b,o.bias||0);gl.bufferData(gl.ARRAY_BUFFER,v instanceof Float32Array?v:new Float32Array(v),gl.STREAM_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STREAM_DRAW);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)}
// نفس المصفوفة لكل مقاس بدل وحدة جديدة مع كل رسمة
const bufs={},buf=n=>bufs[n]||(bufs[n]=new Float32Array(n));
const grids={};function grid(nx,ny){const k=nx+","+ny;if(grids[k])return grids[k];const r=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;r.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}return grids[k]=new Uint16Array(r)}
// q: جزء من صورة [u0,v0,u1,v1, x0,y0,x1,y1]، وكل نقطة تمر على f
function part(n,q,nx,ny,f,o){if(!T[n]||o&&o.al<=0)return;const v=buf((nx+1)*(ny+1)*5);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=i/nx,b=j/ny,p=f(lerp(q[4],q[6],a),lerp(q[5],q[7],b));v[k++]=p[0];v[k++]=p[1];v[k++]=lerp(q[0],q[2],a);v[k++]=lerp(q[1],q[3],b);v[k++]=1}draw(n,v,grid(nx,ny),o)}
const quad=(n,q,o)=>{if(!T[n]||o&&o.al<=0)return;const v=buf(125),[A,B,C,E]=q;let k=0;for(let j=0;j<=4;j++)for(let i=0;i<=4;i++){const a=i/4,b=j/4;v[k++]=lerp(lerp(A[0],B[0],a),lerp(E[0],C[0],a),b);v[k++]=lerp(lerp(A[1],B[1],a),lerp(E[1],C[1],a),b);v[k++]=a;v[k++]=b;v[k++]=1}draw(n,v,grid(4,4),o)};
const box=(x,y,w,h,r=0)=>{const c=Math.cos(r),s=Math.sin(r);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*c-b*h/2*s,y+a*w/2*s+b*h/2*c])};

/* ---------- التوقيت ---------- */
const later=(ms,f)=>timers.push([now+ms,f]);
// يحرّك أرقام o إلى p خلال ms
function tw(o,p,ms,wait=0,e=ez){for(const k in p){tws=tws.filter(t=>!(t.o===o&&t.k===k&&t.s>=now+wait));tws.push({o,k,b:p[k],a:null,s:now+wait,d:Math.max(1,ms),e})}}
function step(){const T0=timers.filter(t=>t[0]<=now);if(T0.length){timers=timers.filter(t=>t[0]>now);T0.forEach(t=>t[1]())}
  tws=tws.filter(t=>{if(now<t.s)return true;if(t.a===null)t.a=t.o[t.k];const u=(now-t.s)/t.d;t.o[t.k]=lerp(t.a,t.b,t.e(u));if(u>=1){t.o[t.k]=t.b;return false}return true})}
const sound=n=>window.FX&&FX.sound(n);

/* ---------- الجالسين ---------- */
// الأماكن من يمينك إلى يسارك: مكان الراس وحجمه وبعده، وأي رسمة، ووين تطالع الكاميرا لما يكون دوره، ومكان فنجاله على الطاولة
const near={y:325,k:.8,z:.93,cup:[0,628,1.25]},far={y:300,k:.47,z:1,cup:[0,548,.86]};
const SLOT={R:{...near,x:1032,side:1,look:892,cup:[752,626,1.1]},L:{...near,x:120,side:-1,look:260,cup:[400,626,1.1]},
  FR:{...far,x:822,side:1,look:748,cup:[742,552,.86]},FL:{...far,x:330,side:-1,look:404,cup:[410,552,.86]},
  MR:{...far,x:712,side:1,look:656,cup:[668,546,.86]},ML:{...far,x:440,side:-1,look:496,cup:[484,546,.86]},C:{...far,x:576,k:.44,side:0,look:576,cup:[576,538,.84]},
  XR:{...far,x:850,side:1,look:780,cup:[752,556,.86]},XL:{...far,x:302,side:-1,look:372,cup:[400,556,.86]},YR:{...far,x:668,side:1,look:640,cup:[640,544,.86]},YL:{...far,x:484,side:-1,look:512,cup:[512,544,.86]}};
const PLAN=[[],["C"],["MR","ML"],["R","C","L"],["R","MR","ML","L"],["R","FR","C","FL","L"],["R","XR","YR","YL","XL","L"]],BACKROW=["C","XL","XR","YL","YR","FL","ML","FR","MR"];
let men={},order=[];
function man(p,slot,sk){const a=SLOT[slot],r=(a.side?"s":"c")+(sk+1),R=window.KRIG[r];
  // s: اتجاه الرسمة. لو الرسمة تطالع الجهة الثانية نقلبها
  return{p,slot,a,r,R,sk,fl:a.side&&R.face!==(a.side>0?-1:1)?-1:1,i:order.length*1.9+sk,n:0,arm:0,fan:0,tk:0,free:0,drk:0,cup:0,cupF:1,tilt:0,lean:0,look:0,fall:0,al:1,on:1}}
const idle=c=>{const R=c.R,t=now/1000,hx=R.hc[0],b=Math.sin(t*1.7+c.i),h=(Math.sin(t*.9+c.i)*1.3+c.tilt)*D,s=Math.sin(h),k=Math.cos(h),sw=Math.sin(t*.6+c.i)*1.2+c.lean*R.face;
  return(x,y)=>{const u=cl((560-y)/330);let X=x+sw*u*u,Y=y-b*2.6*u;X+=(x-hx)*b*.006*cl(1-Math.abs(y-400)/170);const w=ez((285-y)/70);if(w>0){const dx=X-hx,dy=Y-250;X=lerp(X,hx+dx*k-dy*s,w);Y=lerp(Y,250+dx*s+dy*k,w)}return[X,Y]}};
const place=(c,g)=>{const a=c.a,R=c.R,k=a.k,f=c.fall*78*D*(a.side||1),co=Math.cos(f),si=Math.sin(f),by=a.y+(700-R.hc[1])*k;
  return(x,y)=>{const p=g(x,y),X=a.x+(p[0]-R.hc[0])*k*c.fl,Y=a.y+(p[1]-R.hc[1])*k;if(!c.fall)return[X,Y];const dx=X-a.x,dy=Y-by;return[a.x+dx*co-dy*si+c.fall*c.fall*60*(a.side||1),by+dx*si+dy*co+c.fall*c.fall*120*k]}};

/* الورق في اليد */
const KH=132,KW=KH*5/7;
function fanCard([px,py,a,s=1],i,n){const r=(a+(i-(n-1)/2)*(n<6?17:13))*D,h=KH*s,w=KW*s,c=Math.cos(r),q=Math.sin(r),R=(x,y)=>[px+x*c-y*q,py+x*q+y*c];return[R(-w/2,-h*1.12),R(w/2,-h*1.12),R(w/2,-h*.12),R(-w/2,-h*.12)]}
const shift=(q,x,y)=>q.map(p=>[p[0]+x,p[1]+y]);
function card(q,g,o={}){const Q=g?q.map(p=>g(p[0],p[1])):q,al=o.al===undefined?1:o.al;quad("back",shift(Q,o.dx||2,o.dy||3),{sh:1,al:.35*al,bias:2.2});quad(o.face||"back",Q,{al})}

/* الذراع: رسمتين (ماسك أوراقه، ومادّ يده)، وثلاث عظام بينهم. وتقدر ترتفع للفم وقت الشرب */
const pol=(a,b)=>[Math.atan2(b[1]-a[1],b[0]-a[0]),Math.hypot(b[0]-a[0],b[1]-a[1])],unw=(a,b)=>{while(b-a>PI)b-=TAU;while(b-a<-PI)b+=TAU;return b};
function joints(A,B,t){const r=[mix(A[0],B[0],t)];for(let i=0;i<3;i++){const[a,l]=pol(A[i],A[i+1]),[b,m]=pol(B[i],B[i+1]),g=lerp(a,unw(a,b),t),L=lerp(l,m,t),p=r[i];r.push([p[0]+Math.cos(g)*L,p[1]+Math.sin(g)*L])}return r}
function skin(src,dst){const B=[0,1,2].map(i=>{const[a,l]=pol(src[i],src[i+1]),[b,m]=pol(dst[i],dst[i+1]);return{s:src[i],e:src[i+1],d:dst[i],c:Math.cos(a),n:Math.sin(a),C:Math.cos(b),N:Math.sin(b),k:m/l,l}});
  const tr=(b,x,y)=>{const u=((x-b.s[0])*b.c+(y-b.s[1])*b.n)*b.k,v=-(x-b.s[0])*b.n+(y-b.s[1])*b.c;return[b.d[0]+u*b.C-v*b.N,b.d[1]+u*b.N+v*b.C]};
  const f=(x,y)=>{let X=0,Y=0,S=0;for(const b of B){const u=cl(((x-b.s[0])*b.c+(y-b.s[1])*b.n)/b.l),d=(x-lerp(b.s[0],b.e[0],u))**2+(y-lerp(b.s[1],b.e[1],u))**2,w=1/Math.pow(d+90,2.4),p=tr(b,x,y);X+=p[0]*w;Y+=p[1]*w;S+=w}return[X/S,Y/S]};f.hand=(x,y)=>tr(B[2],x,y);return f}
// يده ما تتحرك (أغلب الوقت): الذراع مكانها، فما نحسب عظامها لكل نقطة
const still=(x,y)=>[x,y];still.hand=still;
function pose(c){const R=c.R,J=c.drk?joints(R.JA,R.JD,c.drk):joints(R.JA,R.JT||R.JB,c.arm),g=idle(c),G=place(c,g),A=c.drk||c.arm?skin(R.JA,J):still,B=skin(R.JB,J);return{G,A,B,gA:(x,y)=>{const p=A(x,y);return G(p[0],p[1])},gB:(x,y)=>{const p=B(x,y);return G(p[0],p[1])}}}
function held(c,i,P,n=c.tk){const R=c.R,A=fanCard(R.fan,c.n-n+i,c.n).map(p=>R.alt?p:P.A.hand(p[0],p[1])),B=shift(R.HB,i*9*(R.face||-1)*-1*-1,i*3).map(p=>P.B.hand(p[0],p[1])),m=ez(c.arm*1.25);return A.map((p,j)=>mix(p,B[j],m))}
// الذراع لحالها: نرسمها مع الجسم، ومرة ثانية فوق الطاولة لما يمدها اللي قاعد وراها
function limb(c,P,b,al){const q=c.R.p;if(b<1)part(c.r,q.a,15,20,P.gA,{al});if(b>0)part(c.r,q.r,20,18,P.gB,{al:b*al})}
const blend=c=>ez((c.arm-.46)/.08);
function reach(c){const b=blend(c);if(!c.on||b<=0||!T[c.r])return;depth=c.a.z;const P=pose(c),al=c.al;limb(c,P,b,al);for(let i=0;i<c.tk;i++)card(held(c,i,P),P.G,{al});part(c.r,c.R.p.rh,14,10,P.gB,{al:b*al})}
/* alt: يده الثانية هي اللي تمتد، وأوراقه تبقى مكانها. over: الذراع قدام الجسم */
function sprite(c){if(!c.on||c.al<=0)return;const R=c.R,q=R.p,a=c.a,al=c.al,o={al};if(!T[c.r])return;depth=a.z;const P=pose(c),{G,A,gA,gB}=P,b=blend(c),alt=R.alt;
  // وهو يشرب: رسمة كاملة لحالها
  if(q.d&&c.cup>0&&c.drk>.5){part(c.r,q.d,16,20,(x,y)=>{const p=G(x,y);return[p[0]+15*a.k,p[1]+13*a.k]},{sh:1,al:.33*al,bias:4});return part(c.r,q.d,16,24,G,o)}
  part(c.r,q.b,16,20,(x,y)=>{const p=G(x,y);return[p[0]+15*a.k,p[1]+13*a.k]},{sh:1,al:.33*al,bias:4});
  if(!R.over)limb(c,P,b,al);part(c.r,q.b,16,24,G,o);if(R.over)limb(c,P,b,al);
  const keep=c.n-c.tk,m=alt?0:ez(c.fan),hold=(x,y)=>alt?[x,y]:A.hand(x,y);
  if(c.fan>0||c.tk||c.free){for(let i=0;i<keep;i++){const f=fanCard(R.fan,i,c.n).map(p=>hold(p[0],p[1])),l=fanCard(R.LH,i,keep);card(f.map((p,j)=>{const r=mix(p,l[j],m);r[1]-=Math.sin(m*PI)*46;return r}),G,o)}
    if(m>.5&&keep&&q.l)part(c.r,q.l,8,8,G,{al:cl(c.fan*4-3)*al})}
  else for(let i=0;i<c.n;i++)card(fanCard(R.fan,i,c.n).map(p=>hold(p[0],p[1])),G,o);
  if(alt)part(c.r,q.ah,12,12,G,o);for(let i=0;i<c.tk;i++)card(held(c,i,P),G,o);
  if(c.cup>0){const p=mouth(c,P);cupAt(p[0],p[1],a.k*1.5,c.cupF,c.cup,(c.sip||0)*-40*D*(R.face||1)*c.fl)}
  if(alt){if(c.cup>0&&q.l)part(c.r,q.l,8,8,gA,o)}else if(b<1)part(c.r,q.ah,12,12,gA,o);if(b>0)part(c.r,q.rh,14,10,gB,{al:b*al})}
// مكان الفنجال في اليد
function mouth(c,P){const R=c.R,f=R.cp||[R.fan[0]+6*(R.face||1),R.fan[1]-36],p=P.gA(f[0],f[1]);return[p[0],p[1]+18*c.a.k]}

/* ---------- الطاولة والورق عليها ---------- */
const TB=[576,606,331,101];
function table(){const[x,y,a,b]=TB,v=[x,y,x/W,y/H,1],ix=[],n=72;depth=1;for(let r=0;r<2;r++)for(let i=0;i<n;i++){const g=i/n*TAU,e=r*1.2,X=x+Math.cos(g)*(a-1+e),Y=y+Math.sin(g)*(b-1+e)+(Math.sin(g)>0?34:0);v.push(X,Y,X/W,Y/H,1-r)}for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(0,1+i,1+j,1+i,1+n+i,1+j,1+j,1+n+i,1+n+j)}draw("room",v,new Uint16Array(ix))}
function flat(x,y,r,s=1){const k=lerp(.8,1.12,cl((y-505)/200))*s,w=25*k,h=35*k,c=Math.cos(r*D),n=Math.sin(r*D),R=(a,b)=>{const X=a*c-b*n,Y=a*n+b*c;return[x+X*(1+Y*.004),y+Y*.46]};return[R(-w,-h),R(w,-h),R(w,h),R(-w,h)]}
let pile=[];
const spot=j=>flat(576+((j*31)%60-30),590+((j*17)%30-15),(j*47)%80-40);
// ورقة تروح من from إلى الكومة. mid محطة على الطاولة
function drop(from,mid,z,wait=0,ms=800){const k={from,mid:mid||null,end:spot(pile.length),z,u:0,al:1,fl:0};pile.push(k);tw(k,{u:1},ms,wait,t=>cl(t));return k}
function cards(){for(const k of pile){const u=k.u;let q=k.end;if(u<1)q=k.mid?k.from.map((a,j)=>mix(mix(a,k.mid[j],ez(u/.35)),k.end[j],ez((u-.55)/.45))):k.from.map((a,j)=>{const p=mix(a,k.end[j],ez(u));p[1]-=Math.sin(ez(u)*PI)*30;return p});
    depth=lerp(k.z,1,ez(u/.35));if(k.show&&k.up>0){const e=ez(k.up),f=ez(k.fl),w=Math.cos(f*PI);q=q.map((a,j)=>mix(a,k.show[j],e)).map((a,j,Q)=>{const m=(Q[0][0]+Q[2][0])/2;return[m+(a[0]-m)*Math.max(.02,Math.abs(w)),a[1]-Math.sin(f*PI)*24]});depth=1;
      quad("back",shift(q,4,6),{sh:1,al:.4*k.al,bias:2.5});quad(f>.5?k.face:"back",q,{al:k.al});if(k.mk>0){const c=mix(q[0],q[1],.5),r=26*bk(k.mk);quad(k.ok?"yes":"no",box(c[0],c[1]-6,r,r),{al:k.al});if(k.trap){const b=mix(q[3],q[2],.5);quad("trap",box(b[0],b[1],64*bk(k.mk),36*bk(k.mk),-.08),{al:k.al})}}}
    else card(q,null,{al:k.al})}}
const clearPile=()=>pile=[];

/* ---------- القهوجي والفناجيل ---------- */
const Q={on:0,x:0,y:714,k:.65,rot:-13,lean:0,bob:0,pour0:0,pour1:0,fl:1,cup:null};
function qah(){if(!Q.on)return;const R=window.KRIG.q,t=now/1000;depth=.99;const b=Math.sin(t*1.8),h=(Math.sin(t*1.1)*1.2+Q.lean*9)*D;
  const f=(x,y)=>{const u=cl((800-y)/700);let X=x+Q.lean*u*u*60+Math.sin(Q.bob)*7*u,Y=y-b*2.5*u-Math.abs(Math.sin(Q.bob))*9+Q.lean*u*18;const w=ez((300-y)/60)*ez((x-235)/25);if(w>0){X-=(Y-280)*Math.sin(h)*w;Y+=(X-350)*Math.sin(h)*w}return[Q.x+(X-352)*Q.k*Q.fl,Q.y+(Y-896)*Q.k]};
  part("q",R.b,18,22,(x,y)=>{const p=f(x,y);return[p[0]+14,p[1]+10]},{sh:1,al:.3,bias:4});part("q",R.b,20,26,f);
  const r=Q.rot*D,c=Math.cos(r),s=Math.sin(r),o=f(105,250),g=(x,y)=>{const X=x-105,Y=y-250;return[o[0]+(X*c-Y*s)*Q.k*Q.fl,o[1]+(X*s+Y*c)*Q.k]};
  part("q",R.p,2,2,(x,y)=>{const a=g(x,y);return[a[0]+5,a[1]+7]},{sh:1,al:.28,bias:4});part("q",R.p,4,4,g);Q.tip=g(418,398)}
function stream(){const c=Q.cup;if(!Q.on||!c||Q.pour0<=0||Q.pour1>=1||!Q.tip)return;depth=1;const a=Q.tip,b=[c.x,c.y-20*c.s],n=22,v=[],p0=Q.pour0,p1=Q.pour1;
  for(let i=0;i<=n;i++){const u=lerp(p1,p0,i/n),y=lerp(a[1],b[1],u*u*.75+u*.25),x=lerp(a[0],b[0],Math.sqrt(u)*.55+u*.45)+Math.sin(u*14-now*.03)*.5*u,w=lerp(4.4,2.8,u);v.push(x-w,y,0,.5,1,x+w,y,1,.5,1)}draw("cof",v,grid2(n))}
const g2={};const grid2=n=>g2[n]||(g2[n]=new Uint16Array([].concat(...Array.from({length:n},(_,i)=>[i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2]))));
function cupAt(x,y,s,fill,al,rot=0,shade){const w=s*46,c=Math.cos(rot),n=Math.sin(rot),R=q=>q.map(([a,b])=>[x+a*c-b*n,y+a*n+b*c]);if(shade)quad("dark",[[x-w*.62,y-w*.02],[x+w*.72,y-w*.02],[x+w*.72,y+w*.42],[x-w*.62,y+w*.42]],{al:.6*al});
  const q=R([[-w/2,-w*.72],[w/2,-w*.72],[w/2,w*.28],[-w/2,w*.28]]);quad("cup0",q,{al});if(fill>0)quad("cup",q,{al:al*cl(fill)})}
let tray=[],mine=null;
function cups(){depth=1;for(const c of tray)if(c.al>0){cupAt(c.x,c.y,c.s,c.fill,c.al,0,1);if(c.fill>0&&c.al===1)steam(c.x,c.y,c.s,c.fill)}}
function steam(x,y,k,f){const s=k*46,t=now/1000;for(let i=0;i<3;i++){const u=(t*.35+i/3)%1,r=s*(.2+u*.35),X=x+Math.sin(u*5+i*2)*s*.12,Y=y-s*.7-u*s*1.1;quad("puff",[[X-r,Y-r*1.5],[X+r,Y-r*1.5],[X+r,Y+r*1.5],[X-r,Y+r*1.5]],{al:f*.42*Math.sin(u*PI)})}}
// فناجيل صاحب الدور قدامه، وعندي أنا تطلع أزرار
function lay(p,left,total){const c=men[p],b=c?c.a.cup:[576,640,1.35],w=(c?c.a.k>.6?44:33:56)*b[2]/1.1;tray=[];for(let i=0;i<total;i++){if(!left.includes(i))continue;const o=i-(total-1)/2;tray.push({i,x:cl(b[0]+o*w*.8,TB[0]-TB[2]+50,TB[0]+TB[2]-50),y:b[1]+Math.abs(o)*(c&&c.a.k<.6?2:-1.5),s:b[2]*.72,s0:b[2],al:0,fill:0});tw(tray[tray.length-1],{al:1},260,i*50)}}
function qahGo(p,u){const c=men[p],me=!c,sl=c?c.slot:"me";let k=tray.find(x=>x.i===u);if(!k){lay(p,[u],S.set.cups);k=tray[0]}
  // وين يوقف: جنب الشارب، والبلبلة فوق الفنجال
  const at={me:[572,1],R:[738,1],L:[414,-1],C:[742,-1],FR:[610,1],FL:[542,-1],MR:[545,1],ML:[607,-1],XR:[610,1],XL:[542,-1],YR:[520,1],YL:[632,-1]}[sl],x=at[0],f=at[1],cx=x+f*47,cy=me?600:c.a.k>.6?600:565;
  Object.assign(Q,{on:1,fl:f,x:x-f*430,rot:-13,lean:0,bob:0,pour0:0,pour1:0,cup:k});
  for(const o of tray)if(o!==k)tw(o,{al:0},250,200);tw(k,{x:cx,y:cy,s:1.35},420,250);
  tw(Q,{x},950,0,t=>1-Math.pow(1-cl(t),1.7));tw(Q,{bob:PI*4},950,0,cl);tw(Q,{rot:5,lean:.55},300,950);tw(Q,{pour0:1},260,1200,cl);tw(k,{fill:1},900,1420);tw(Q,{pour1:1},220,2280,cl);tw(Q,{rot:-13,lean:0},300,2280);
  later(1200,()=>sound("pop"));aim(me?W/2:cl((c.a.look+x)/2,300,852))}
function qahOut(){if(!Q.on||Q.out)return;Q.out=1;Q.pour1=1;tws=tws.filter(t=>t.o!==Q);tw(Q,{x:Q.x-Q.fl*480},1100);tw(Q,{bob:Q.bob+PI*4},1100,0,cl);later(1110,()=>{Q.on=0;Q.out=0;Q.cup=null})}

/* ---------- الغبار والملح ---------- */
function burst(x,y,n,sp,z=1,s=9){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=sp*(.3+Math.random()*.9);fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.7,t:now,l:700+Math.random()*700,s:s*(.4+Math.random()),z})}}
function dust(dt){if(!fx.length)return;fx=fx.filter(p=>now-p.t<p.l);for(const p of fx){p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;depth=p.z;const u=(now-p.t)/p.l;quad("salt",box(p.x,p.y,p.s,p.s),{al:1-u*u})}}

/* ---------- حركات الجالس ---------- */
function calm(c){for(const k of["arm","fan","tk","free","drk","cup","sip","tilt","lean"])tws=tws.filter(t=>!(t.o===c&&t.k===k));Object.assign(c,{arm:0,fan:0,tk:0,free:0,drk:0,cup:0,sip:0})}
// يحط n ورقة: الباقي يروح لليد الثانية، ويمد يده للطاولة، ويرجع
function put(p,n,left){const c=men[p];if(!c){for(let i=0;i<n;i++)drop(box(576+(i-(n-1)/2)*50,760,66,92),null,1,i*70,480);later(300,()=>sound("tap"));return}
  calm(c);c.n=left+n;c.tk=n;c.free=1;const two=left&&!c.R.alt;if(two)tw(c,{fan:1},360);const d=two?330:120;tw(c,{arm:1},540,d);tw(c,{lean:7,tilt:-3},540,d);
  later(d+640,()=>{if(!c.tk)return;const P=pose(c),R=c.R,e=c.a,z=e.z,g=q=>q.map(a=>P.G(a[0],a[1]));for(let i=0;i<n;i++){const q=g(held(c,i,P,n)),m=[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2+(e.k>.6?22:8)],y=cl(m[1],520,690),wx=TB[2]*Math.sqrt(Math.max(.05,1-((y-TB[1])/TB[3])**2))-22;drop(q,flat(cl(m[0],TB[0]-wx,TB[0]+wx),y,-14+i*9,e.k>.6?1:.9),z,i*40,950)}c.n=left;c.tk=0;sound("tap")});
  tw(c,{arm:0},480,d+1050);tw(c,{lean:0,tilt:3},420,d+1050);tw(c,{tilt:0},400,d+1700);if(two)tw(c,{fan:0},340,d+1480);later(d+1840,()=>{c.free=0})}
function callOut(p){const c=men[p];shakeAt(280,5);if(!c)return;calm(c);c.free=1;if(c.n)tw(c,{fan:1},200);tw(c,{arm:1},200,120,t=>t*t);tw(c,{lean:16,tilt:-5},200,120);tw(c,{arm:0},420,1500);tw(c,{lean:0,tilt:0},500,1500);tw(c,{fan:0},300,1850);later(2170,()=>c.free=0)}
const nope=c=>{if(!c)return;for(let i=0;i<4;i++)tw(c,{tilt:i%2?-6:6},150,i*150);tw(c,{tilt:0},200,600)};
function reveal(r){const n=r.c.length;while(pile.length<n)drop(spot(pile.length),null,1,0,1);const l=pile.slice(-n);r.c.forEach((t,i)=>{const k=l[i],x=576+(i-(n-1)/2)*92;tws=tws.filter(w=>w.o!==k);Object.assign(k,{u:1,face:"f"+t,ok:t===S.tbl||t===3,trap:r.tp===i,up:0,mk:0,fl:0,show:box(x,556-(cam.dy||0)*560+Math.abs(i-(n-1)/2)*4,80,112,(i-(n-1)/2)*4*D)});tw(k,{up:1},340,150+i*60);tw(k,{fl:1},340,500+i*450);tw(k,{mk:1},260,820+i*450)})}
let shk=0,flash=0;const shakeAt=(ms,v)=>later(ms,()=>shk=v);
function drink(p,u,bad){const c=men[p];let k=tray.find(x=>x.i===u)||tray[0];if(!k)return;k.fill=1;
  if(!c){mine=k;tw(k,{x:576,y:668,s:2.5},650,100);tw(k,{y:880,s:5},600,1050,t=>t*t);tw(k,{al:0},120,1560);if(bad)later(1750,()=>{shk=14;flash=1;burst(576,560,70,420,1,16)});return}
  calm(c);c.free=1;c.n=0;const P=pose(c),h=mouth(c,P);tw(k,{x:h[0],y:h[1],s:c.a.k*1.5},480);later(490,()=>{k.al=0;c.cup=1;c.cupF=1});
  tw(c,{drk:1},420,560);tw(c,{sip:1},300,900);tw(c,{tilt:9*(c.R.face||0)*c.fl},400,850);tw(c,{cupF:0},300,1250);
  if(bad){later(1750,()=>{c.cup=0;burst(c.a.x,c.a.y+30*c.a.k,70,330*c.a.k+90,c.a.z,10);shk=8});tw(c,{drk:0,sip:0},260,1800);for(let i=0;i<5;i++)tw(c,{tilt:i%2?-11:11},110,1800+i*110);tw(c,{fall:1},900,2500,t=>t*t);tw(c,{al:0},350,3050);later(3450,()=>{c.on=0;burst(c.a.x,c.a.y+190*c.a.k,26,200*c.a.k+40,c.a.z,14)})}
  else{tw(c,{drk:0,sip:0},420,1800);tw(c,{tilt:4},300,1800);tw(c,{cup:0},220,2250);tw(c,{tilt:0},400,2400)}}

/* ---------- الحالة ---------- */
const aim=x=>view.to=x,lookOf=p=>men[p]?men[p].a.look:W/2;
function seat(){const s=S,me=s.seat.indexOf(O.me),n=s.seat.length,ids=me<0?s.seat.slice():Array.from({length:n-1},(_,i)=>s.seat[(me+1+i)%n]),pl=PLAN[Math.min(6,ids.length)];
  const next={};order=[];ids.slice(0,6).forEach((p,i)=>{const sl=pl[i],sk=(O.skin(p)||0)%6,o=men[p];const c=o&&o.slot===sl&&o.sk===sk?o:man(p,sl,sk);next[p]=c;order.push(c);need(c.r)});men=next}
const fans=()=>order.forEach(c=>{calm(c);c.n=S.rd.includes(c.p)?S.nc[c.p]||0:0});
function set(s,o){S=s;O=o;if(!gl||!s.seat||!s.seat.length)return;const k=s.gid+s.phase+s.round+(s.key||"")+s.cur,first=prev.g!==s.gid,fresh=k!==prev.k;if(first){prev={g:s.gid};men={};pile=[];tray=[];timers=[];tws=[];Q.on=0;Q.out=0}seat();
  for(const c of order){const out=!s.al.includes(c.p);if(out&&!(s.phase==="sipped"&&s.cur===c.p))c.on=0;else if(!out&&(!c.on||c.fall)){Object.assign(c,{on:1,al:1,fall:0});calm(c)}}
  if(!fresh)return;prev.k=k;const ph=s.phase,me=p=>p===O.me;
  if(ph==="deal"){pile=[];tray=[];qahOut();fans();aim(W/2);order.forEach((c,i)=>{const n=c.n;c.n=0;for(let j=1;j<=n;j++)later(300+i*60+j*110,()=>{if(c.n<j&&S.phase==="deal")c.n=j})})}
  if(ph==="turn"){tray=[];if(prev.ph==="deal")fans();const l=s.last;
    if(l&&s.pile>pile.length){const n=s.pile-pile.length;for(const c of order)if(c.p!==l.p){c.n=s.rd.includes(c.p)?s.nc[c.p]||0:0}
      if(prev.n===undefined&&n>3){for(let i=0;i<n;i++)drop(spot(i),null,1,0,1);fans()}else put(l.p,Math.min(3,n),s.nc[l.p]||0);aim(lookOf(l.p));const cur=s.cur;later(me(l.p)?900:2100,()=>{if(S.phase==="turn"&&S.cur===cur)aim(lookOf(cur))})}
    else{fans();aim(lookOf(s.cur))}}
  if(ph==="reveal"){fans();aim(lookOf(s.rv.by));callOut(s.rv.by);later(620,()=>aim(W/2));const r=s.rv;later(700,()=>S.rv&&reveal(r));later(1300+r.c.length*450,()=>nope(men[r.who]))}
  if(prev.ph===undefined&&["pick","sip","sipped"].includes(ph))fans();
  if(ph==="pick"){tray=[];aim(lookOf(s.cur));clearPile()}
  if(ph==="cup"){pile.forEach(k=>tw(k,{al:0},300));later(320,clearPile);qahOut();if(prev.ph!=="reveal"&&prev.ph!=="pick")fans();if(me(s.cur))tray=[];else lay(s.cur,left(s),s.set.cups);const c=men[s.cur];aim(lookOf(s.cur)-(c&&c.a.k>.6?70*c.a.side:0))}
  if(ph==="sip"){clearPile();if(!tray.length)lay(s.cur,[s.sp.u],s.set.cups);qahGo(s.cur,s.sp.u)}
  if(ph==="sipped"){if(!tray.length){lay(s.cur,[s.sp.u],s.set.cups);tray[0].al=1}drink(s.cur,s.sp.u,s.sp.bad);qahOut();aim(lookOf(s.cur))}
  prev.n=s.pile;prev.ph=ph}
const left=s=>Array.from({length:s.set.cups},(_,i)=>i).filter(i=>!s.cl[s.cur].includes(i));

/* ---------- الكاميرا ---------- */
let cam={};
// ما يتحرك إلا نفَس الجالسين (أغلب وقت الدور): 30 رسمة بالثانية تكفي. أي حركة أو سحب يرجّعها كاملة على طول
const quiet=()=>!tws.length&&!fx.length&&!Q.on&&!view.drag&&flash<=0&&shk<.05&&(view.free>performance.now()||Math.abs(view.x-Math.min(Math.max(view.to,view.lo),view.hi))<.5)&&!timers.some(x=>x[0]<now+60);
function frame(t){raf=requestAnimationFrame(frame);const gap=t-last,q=quiet();if(q&&gap<30)return;const dt=Math.min(.1,gap/1000||.016);last=t;if(document.hidden||!S||!S.seat||!document.body.classList.contains("m3"))return;
  // رجع للصفحة بعد غياب: نبدأ من حالة اللعبة الحالية بدل ما نشغّل اللي فات كله
  if(gap>1500){prev={};set(S,O)}now+=dt*1000;
  // جوال ضعيف: نقلل الدقة
  slow=lerp(slow,dt>(q?.055:.034)?1:0,.02);if(slow>.75&&dpr>1){slow=0;dpr=Math.max(1,dpr-.5);size()}
  step();render(dt)}
function render(dt){const w=cv.width,h=cv.height,asp=w/h,ph=cam.ph||1;
  // الأوراق والأزرار تغطي تحت، فنصغّر المشهد شوي ونخليه فوقها
  const base=Math.max(1.09*ph,asp*H/W*1.05),half=asp*H/2/base,lo=Math.max(half-70,0),hi=W-lo,mid=lo>=hi;
  if(!view.drag&&view.free<performance.now())view.x=lerp(view.x,view.to,1-Math.exp(-view.k*dt));view.lo=mid?W/2:Math.max(lo,250);view.hi=mid?W/2:Math.min(hi,902);view.x=mid?W/2:cl(view.x,view.lo,view.hi);
  const a=Math.atan2(view.x-W/2,F)+Math.sin(now*.0005)*.0025,z=base*(1+Math.abs(a)*.22),s=2*F/H;shk*=Math.exp(-6*dt);
  gl.viewport(0,0,w,h);gl.clearColor(.17,.05,.01,1);gl.clear(gl.COLOR_BUFFER_BIT);
  let up=Math.max(0,1-ph)+Math.min(0,1.09-base)*.12;cam.a=a;cam.z=z;
  // جوال قصير: ننزّل المشهد عشان الأسماء ما تغطي الروس
  if(O.top&&S.phase!=="deal"){const hh=host.clientHeight;cam.up=up;cam.tp=Math.max(cam.tp||0,O.top);const d=Math.min(.17,(cam.tp+46)/hh-proj(W/2,247)[1]);cam.dy=lerp(cam.dy||0,Math.max(0,d),1-Math.exp(-5*dt))}up=cam.up=up-2*(cam.dy||0);const sx=(Math.random()-.5)*shk*.004,sy=(Math.random()-.5)*shk*.004;
  gl.uniform4f(U.c,Math.cos(a+sx),Math.sin(a+sx),z,up+sy);gl.uniform2f(U.s,s/asp,s);view.tx=Math.sin(a)*60;
  depth=1;part("room",[-160/W,-200/H,1+160/W,1,-160,-200,W+160,H],1,1,(x,y)=>[x,y]);
  const bySlot=n=>order.filter(c=>c.slot===n)[0];for(const n of BACKROW){const c=bySlot(n);c&&sprite(c)}qah();table();cards();for(const n of BACKROW){const c=bySlot(n);c&&reach(c)}cups();stream();
  for(const n of["L","R"]){const c=bySlot(n);c&&sprite(c)}
  // الورق اللي في يد القريب قبل ما يوصل الطاولة، وفنجالي وأنا أشرب: فوق الكل
  dust(dt);if(flash>0){depth=1;quad("salt",box(576,384,2600,2600),{al:flash*.8});flash=Math.max(0,flash-dt*2.2)}
  tags()}
// نقطة في الرسمة إلى مكانها على الشاشة (0..1)
function proj(X,Y,d=1){const x=(X-W/2)*d-view.tx,y=(Y-H/2)*d,q=F*d,c=Math.cos(cam.a),s=Math.sin(cam.a),Z=x*s+q*c,k=2*F/H*cam.z;return[(1+(x*c-q*s)*k/(cv.width/cv.height)/Z)/2,(1-(-y*k/Z+cam.up))/2]}
function tags(){if(!labels)return;const w=host.clientWidth,h=host.clientHeight,ids={};for(const c of order){ids[c.p]=1;let el=labels[c.p];if(!el){el=labels[c.p]=document.createElement("div");el.className="mjt";host.appendChild(el)}
    const a=c.a,p=proj(a.x+(a.k>.6?-10*a.side:0),a.y-112*a.k,a.z),v=p[0]>.02&&p[0]<.98;const hide=!v||S.phase==="deal";el.style.display=hide?"none":"";if(hide)continue;const x=O.tag(c.p);if(el._h!==x){el._h=x;el.innerHTML=x;el._w=0}if(!el._w){el._w=el.offsetWidth;el._t=el.offsetHeight}
    el.style.transform=`translate(-50%,-100%) translate(${cl(p[0]*w,el._w/2+4,w-el._w/2-4).toFixed(1)}px,${Math.max((O.top||110)+(el._t||40)+4,p[1]*h).toFixed(1)}px)`}
  for(const p in labels)if(!ids[p]){labels[p].remove();delete labels[p]}}
function size(){if(!gl)return;const w=host.clientWidth,h=host.clientHeight,b=O.pad||0;cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cam.ph=cl(1-b/h*.55,.76,1);cam.tp=0}

/* ---------- التحميل ---------- */
const pic=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u+ver}),wait={};
const need=n=>wait[n]||(wait[n]=pic(DIR+n+".webp").then(i=>{gl&&tex(n,i)}).catch(()=>{delete wait[n]}));
const paint=(n,w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);tex(n,c)};
const FC=[["A","#1d1a16","ka","إكه"],["K","#c2241c","kk","شايب"],["Q","#a3278f","kq","بنت"],["★","#1f8f52","kj","جوكر"]];
const face=(i,im)=>{const[l,k,,n]=FC[i];paint("f"+i,300,420,x=>{const r=(c,p,q)=>{x.fillStyle=c;x.beginPath();x.roundRect?x.roundRect(p,p,300-2*p,420-2*p,q):x.rect(p,p,300-2*p,420-2*p);x.fill()};r("#1d1a16",0,44);r(k,9,37);r("#fff6e2",24,26);x.drawImage(im,40,82,220,220);x.fillStyle=k;x.textAlign="center";x.font="80px Lalezar,Tajawal,sans-serif";x.fillText(n,150,376);x.font="900 76px system-ui,sans-serif";x.fillText(l,58,98)})};
function small(){
  paint("cof",16,2,x=>{const g=x.createLinearGradient(0,0,16,0);g.addColorStop(0,"#8a4a0c");g.addColorStop(.45,"#f0b04a");g.addColorStop(1,"#94520f");x.fillStyle=g;x.fillRect(0,0,16,2)});
  const rad=(n,a,b)=>paint(n,64,64,x=>{const g=x.createRadialGradient(32,32,n==="dark"?8:0,32,32,32);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,64,64)});rad("dark","rgba(52,16,2,1)","rgba(52,16,2,0)");rad("puff","rgba(255,250,240,.9)","rgba(255,250,240,0)");
  paint("trap",256,144,x=>{x.fillStyle="#1d1a16";x.beginPath();x.rect(0,0,256,144);x.fill();x.fillStyle="#ff5a1f";x.fillRect(12,12,232,120);x.fillStyle="#1d1a16";x.textAlign="center";x.font="96px Lalezar,Tajawal,sans-serif";x.fillText("فخ",128,106)});
  paint("salt",32,32,x=>{x.fillStyle="#fff";x.beginPath();x.arc(16,16,14,0,TAU);x.fill()});
  for(const[n,c,d]of[["yes","#1f8f52","M18 34l10 10 19-22"],["no","#e2462f","M21 21l22 22M43 21L21 43"]])paint(n,64,64,x=>{x.fillStyle="#1d1a16";x.beginPath();x.arc(32,32,31,0,TAU);x.fill();x.fillStyle=c;x.beginPath();x.arc(32,32,26,0,TAU);x.fill();x.strokeStyle="#fff";x.lineWidth=8;x.lineCap=x.lineJoin="round";x.stroke(new Path2D(d))})}
function start(el,v=window.KRIGV||""){if(ready)return ready;host=el;ver=v;cv=document.createElement("canvas");dpr=Math.min(2,window.devicePixelRatio||1);
  try{if(!window.KRIG)throw new Error("rig");initGL()}catch(e){gl=null;return ready=Promise.reject(e)}
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();stop();O.lost&&O.lost()});
  const font=document.fonts&&document.fonts.load?document.fonts.load("80px Lalezar","شايب").catch(()=>{}):0;
  return ready=Promise.all([pic(DIR+"room.webp").then(i=>tex("room",i,1)),need("q"),...["back","cup","cup0"].map(n=>pic(DIR+n+".webp").then(i=>tex(n,i))),...FC.map((f,i)=>Promise.all([pic("art/"+f[2]+".webp"),font]).then(([im])=>face(i,im)))]).then(()=>{if(!gl)return;if(!T.q)throw new Error("art");small();host.prepend(cv);labels={};drag();addEventListener("resize",size);size();last=performance.now();raf=requestAnimationFrame(frame)})}
function drag(){let x,x0,id=null;const up=e=>{if(e.pointerId!==id)return;id=null;view.drag=0;view.free=performance.now()+2500};
  host.addEventListener("pointerdown",e=>{if(e.target.closest("button,a,input"))return;id=e.pointerId;x=e.clientX;x0=view.x;view.drag=1});
  addEventListener("pointermove",e=>{if(e.pointerId===id)view.x=x0-(e.clientX-x)/host.clientHeight*H*1.25});addEventListener("pointerup",up);addEventListener("pointercancel",up)}
function stop(){cancelAnimationFrame(raf);timers=[];tws=[];gl=null;T={};cv&&cv.remove();if(labels)for(const p in labels)labels[p].remove();labels=null;men={};order=[];ready=Promise.reject(new Error("stop"));ready.catch(()=>{})}
window.Majlis={start,warm:l=>l.forEach(i=>{need("s"+(i+1));need("c"+(i+1))}),set,size,stop,get live(){return!!(gl&&labels)},_:()=>({men,order,view,Q,pile,tray,cam,T,put:put,tick(ms){last+=ms;now+=ms;step();render(ms/1000)}})};
})();
