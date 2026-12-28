var wc=0,Uo=1,Cc=2;var Ii=1,Qc=2,Pn=3,We=0,xt=1,we=2,rn=0,Nn=1,Ro=2,Po=3,No=4,mc=5;var on=100,Dc=101,Mc=102,xc=103,vc=104,Fc=200,Sc=201,Ic=202,yc=203,Oo=204,Lo=205,_c=206,Tc=207,bc=208,Uc=209,Rc=210,Pc=211,Nc=212,Oc=213,Lc=214,ws=0,Cs=1,Qs=2,vn=3,ms=4,Ds=5,Ms=6,xs=7,tr=0,Gc=1,kc=2,qt=0,Go=1,ko=2,Ho=3,Yo=4,zo=5,Vo=6,Wo=7;var Jo=300,Te=301,Je=302,yi=303,_i=304,Fn=1e3,Be=1001,vs=1002,dt=1003,er=1004;var Ko=1005;var Pt=1006,Hc=1007;var an=1008;var Gt=1009,Xo=1010,Zo=1011,On=1012,nr=1013,se=1014,Wt=1015,re=1016,ir=1017,sr=1018,cn=1020,qo=35902,jo=35899,$o=1021,Aa=1022,oe=1023,ue=1026,Ce=1027,rr=1028,or=1029,Ke=1030,ar=1031;var cr=1033,Ti=33776,bi=33777,Ui=33778,Ri=33779,lr=35840,Br=35841,hr=35842,ur=35843,gr=36196,dr=37492,fr=37496,Er=37488,pr=37489,Pi=37490,wr=37491,Cr=37808,Qr=37809,mr=37810,Dr=37811,Mr=37812,xr=37813,vr=37814,Fr=37815,Sr=37816,Ir=37817,yr=37818,_r=37819,Tr=37820,br=37821,Ur=36492,Rr=36494,Pr=36495,Nr=36283,Or=36284,Ni=36285,Lr=36286;var Ai=2300,Fs=2301,Es=2302,xo=2303,vo=2400,Fo=2401,So=2402;var Yc=3200;var Oi=0,zc=1,be="",Ut="srgb",ti="srgb-linear",ei="linear",tt="srgb";var ps=7680;var Vc=519,Wc=512,Jc=513,Kc=514,ta=515,Xc=516,Zc=517,ea=518,na=519,qc=35044;var ia="300 es",Kt=2e3,Sn=2001;function zl(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}var Vl={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vl.Float16Array=Float16Array);function Wl(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ni(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jc(){let n=ni("canvas");return n.style.display="block",n}var Ga={},In=null;function sa(...n){let A="THREE."+n.shift();In?In("log",A,...n):console.log(A,...n)}function $c(n){let A=n[0];if(typeof A=="string"&&A.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function TA(...n){n=$c(n);let A="THREE."+n.shift();if(In)In("warn",A,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(A)):console.warn(A,...n)}}function yA(...n){n=$c(n);let A="THREE."+n.shift();if(In)In("error",A,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(A)):console.error(A,...n)}}function Xt(...n){let A=n.join(" ");A in Ga||(Ga[A]=!0,TA(...n))}function Al(n,A,t){return new Promise(function(e,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:e()}}setTimeout(s,t)})}var tl={[ws]:ws,[Qs]:Ms,[ms]:ms,[vn]:Ds,[Cs]:Cs,[Ms]:Qs,[xs]:xs,[Ds]:vn},ge=class{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(t)===-1&&e[A].push(t)}hasEventListener(A,t){let e=this._listeners;return e===void 0?!1:e[A]!==void 0&&e[A].indexOf(t)!==-1}removeEventListener(A,t){let e=this._listeners;if(e===void 0)return;let i=e[A];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(A){let t=this._listeners;if(t===void 0)return;let e=t[A.type];if(e!==void 0){A.target=this;let i=e.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qr=Math.PI/180,Ss=180/Math.PI;function Li(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]+"-"+St[A&255]+St[A>>8&255]+"-"+St[A>>16&15|64]+St[A>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[e&255]+St[e>>8&255]+St[e>>16&255]+St[e>>24&255]).toLowerCase()}function zA(n,A,t){return Math.max(A,Math.min(t,n))}function Jl(n,A){return(n%A+A)%A}function jr(n,A,t){return(1-t)*n+t*A}function Gr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ra(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kl(n,A){if(A.constructor===Float32Array||typeof Float16Array<"u"&&A.constructor===Float16Array)return n;let t=ra(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Xl(n,A){if(A.constructor===Float32Array||typeof Float16Array<"u"&&A.constructor===Float16Array)return n;let t=ra(A);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ha=class ha{constructor(A=0,t=0){this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let t=this.x,e=this.y,i=A.elements;return this.x=i[0]*t+i[3]*e+i[6],this.y=i[1]*t+i[4]*e+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=zA(this.x,A.x,t.x),this.y=zA(this.y,A.y,t.y),this}clampScalar(A,t){return this.x=zA(this.x,A,t),this.y=zA(this.y,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(zA(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(zA(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y;return t*t+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){let e=Math.cos(t),i=Math.sin(t),s=this.x-A.x,r=this.y-A.y;return this.x=s*e-r*i+A.x,this.y=s*i+r*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ha.prototype.isVector2=!0;var MA=ha,de=class{constructor(A=0,t=0,e=0,i=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=e,this._w=i}static slerpFlat(A,t,e,i,s,r,o){let a=e[i+0],c=e[i+1],l=e[i+2],u=e[i+3],B=s[r+0],g=s[r+1],E=s[r+2],C=s[r+3];if(u!==C||a!==B||c!==g||l!==E){let f=a*B+c*g+l*E+u*C;f<0&&(B=-B,g=-g,E=-E,C=-C,f=-f);let d=1-o;if(f<.9995){let M=Math.acos(f),S=Math.sin(M);d=Math.sin(d*M)/S,o=Math.sin(o*M)/S,a=a*d+B*o,c=c*d+g*o,l=l*d+E*o,u=u*d+C*o}else{a=a*d+B*o,c=c*d+g*o,l=l*d+E*o,u=u*d+C*o;let M=1/Math.sqrt(a*a+c*c+l*l+u*u);a*=M,c*=M,l*=M,u*=M}}A[t]=a,A[t+1]=c,A[t+2]=l,A[t+3]=u}static multiplyQuaternionsFlat(A,t,e,i,s,r){let o=e[i],a=e[i+1],c=e[i+2],l=e[i+3],u=s[r],B=s[r+1],g=s[r+2],E=s[r+3];return A[t]=o*E+l*u+a*g-c*B,A[t+1]=a*E+l*B+c*u-o*g,A[t+2]=c*E+l*g+o*B-a*u,A[t+3]=l*E-o*u-a*B-c*g,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,e,i){return this._x=A,this._y=t,this._z=e,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){let e=A._x,i=A._y,s=A._z,r=A._order,o=Math.cos,a=Math.sin,c=o(e/2),l=o(i/2),u=o(s/2),B=a(e/2),g=a(i/2),E=a(s/2);switch(r){case"XYZ":this._x=B*l*u+c*g*E,this._y=c*g*u-B*l*E,this._z=c*l*E+B*g*u,this._w=c*l*u-B*g*E;break;case"YXZ":this._x=B*l*u+c*g*E,this._y=c*g*u-B*l*E,this._z=c*l*E-B*g*u,this._w=c*l*u+B*g*E;break;case"ZXY":this._x=B*l*u-c*g*E,this._y=c*g*u+B*l*E,this._z=c*l*E+B*g*u,this._w=c*l*u-B*g*E;break;case"ZYX":this._x=B*l*u-c*g*E,this._y=c*g*u+B*l*E,this._z=c*l*E-B*g*u,this._w=c*l*u+B*g*E;break;case"YZX":this._x=B*l*u+c*g*E,this._y=c*g*u+B*l*E,this._z=c*l*E-B*g*u,this._w=c*l*u-B*g*E;break;case"XZY":this._x=B*l*u-c*g*E,this._y=c*g*u-B*l*E,this._z=c*l*E+B*g*u,this._w=c*l*u+B*g*E;break;default:TA("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){let e=t/2,i=Math.sin(e);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let t=A.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10],B=e+o+u;if(B>0){let g=.5/Math.sqrt(B+1);this._w=.25/g,this._x=(l-a)*g,this._y=(s-c)*g,this._z=(r-i)*g}else if(e>o&&e>u){let g=2*Math.sqrt(1+e-o-u);this._w=(l-a)/g,this._x=.25*g,this._y=(i+r)/g,this._z=(s+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-e-u);this._w=(s-c)/g,this._x=(i+r)/g,this._y=.25*g,this._z=(a+l)/g}else{let g=2*Math.sqrt(1+u-e-o);this._w=(r-i)/g,this._x=(s+c)/g,this._y=(a+l)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let e=A.dot(t)+1;return e<1e-8?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(zA(this.dot(A),-1,1)))}rotateTowards(A,t){let e=this.angleTo(A);if(e===0)return this;let i=Math.min(1,t/e);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,o=t._x,a=t._y,c=t._z,l=t._w;return this._x=e*l+r*o+i*c-s*a,this._y=i*l+r*a+s*o-e*c,this._z=s*l+r*c+e*a-i*o,this._w=r*l-e*o-i*a-s*c,this._onChangeCallback(),this}slerp(A,t){let e=A._x,i=A._y,s=A._z,r=A._w,o=this.dot(A);o<0&&(e=-e,i=-i,s=-s,r=-r,o=-o);let a=1-t;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);a=Math.sin(a*c)/l,t=Math.sin(t*c)/l,this._x=this._x*a+e*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+e*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(A,t,e){return this.copy(A).slerp(t,e)}random(){let A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ua=class ua{constructor(A=0,t=0,e=0){this.x=A,this.y=t,this.z=e}set(A,t,e){return e===void 0&&(e=this.z),this.x=A,this.y=t,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(ka.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(ka.setFromAxisAngle(A,t))}applyMatrix3(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[3]*e+s[6]*i,this.y=s[1]*t+s[4]*e+s[7]*i,this.z=s[2]*t+s[5]*e+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=A.elements,r=1/(s[3]*t+s[7]*e+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*e+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*e+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*e+s[10]*i+s[14])*r,this}applyQuaternion(A){let t=this.x,e=this.y,i=this.z,s=A.x,r=A.y,o=A.z,a=A.w,c=2*(r*i-o*e),l=2*(o*t-s*i),u=2*(s*e-r*t);return this.x=t+a*c+r*u-o*l,this.y=e+a*l+o*c-s*u,this.z=i+a*u+s*l-r*c,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[4]*e+s[8]*i,this.y=s[1]*t+s[5]*e+s[9]*i,this.z=s[2]*t+s[6]*e+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=zA(this.x,A.x,t.x),this.y=zA(this.y,A.y,t.y),this.z=zA(this.z,A.z,t.z),this}clampScalar(A,t){return this.x=zA(this.x,A,t),this.y=zA(this.y,A,t),this.z=zA(this.z,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(zA(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){let e=A.x,i=A.y,s=A.z,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-e*a,this.z=e*o-i*r,this}projectOnVector(A){let t=A.lengthSq();if(t===0)return this.set(0,0,0);let e=A.dot(this)/t;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return $r.copy(this).projectOnVector(A),this.sub($r)}reflect(A){return this.sub($r.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(zA(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y,i=this.z-A.z;return t*t+e*e+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,e){let i=Math.sin(t)*A;return this.x=i*Math.sin(e),this.y=Math.cos(t)*A,this.z=i*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,e){return this.x=A*Math.sin(t),this.y=e,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){let t=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=e,this.z=i,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,t=Math.random()*2-1,e=Math.sqrt(1-t*t);return this.x=e*Math.cos(A),this.y=t,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ua.prototype.isVector3=!0;var b=ua,$r=new b,ka=new de,ga=class ga{constructor(A,t,e,i,s,r,o,a,c){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,o,a,c)}set(A,t,e,i,s,r,o,a,c){let l=this.elements;return l[0]=A,l[1]=i,l[2]=o,l[3]=t,l[4]=s,l[5]=a,l[6]=e,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(A,t,e){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],o=e[3],a=e[6],c=e[1],l=e[4],u=e[7],B=e[2],g=e[5],E=e[8],C=i[0],f=i[3],d=i[6],M=i[1],S=i[4],x=i[7],v=i[2],D=i[5],h=i[8];return s[0]=r*C+o*M+a*v,s[3]=r*f+o*S+a*D,s[6]=r*d+o*x+a*h,s[1]=c*C+l*M+u*v,s[4]=c*f+l*S+u*D,s[7]=c*d+l*x+u*h,s[2]=B*C+g*M+E*v,s[5]=B*f+g*S+E*D,s[8]=B*d+g*x+E*h,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],o=A[5],a=A[6],c=A[7],l=A[8];return t*r*l-t*o*c-e*s*l+e*o*a+i*s*c-i*r*a}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],o=A[5],a=A[6],c=A[7],l=A[8],u=l*r-o*c,B=o*a-l*s,g=c*s-r*a,E=t*u+e*B+i*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/E;return A[0]=u*C,A[1]=(i*c-l*e)*C,A[2]=(o*e-i*r)*C,A[3]=B*C,A[4]=(l*t-i*a)*C,A[5]=(i*s-o*t)*C,A[6]=g*C,A[7]=(e*a-c*t)*C,A[8]=(r*t-e*s)*C,this}transpose(){let A,t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,e,i,s,r,o){let a=Math.cos(s),c=Math.sin(s);return this.set(e*a,e*c,-e*(a*r+c*o)+r+A,-i*c,i*a,-i*(-c*r+a*o)+o+t,0,0,1),this}scale(A,t){return Xt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(A,t)),this}rotate(A){return Xt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-A)),this}translate(A,t){return Xt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<9;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<9;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}};ga.prototype.isMatrix3=!0;var OA=ga,Ao=new OA,Ha=new OA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ya=new OA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zl(){let n={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===tt&&(i.r=Se(i.r),i.g=Se(i.g),i.b=Se(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===tt&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===be?ei:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],e=[.3127,.329];return n.define({[ti]:{primaries:A,whitePoint:e,transfer:ei,toXYZ:Ha,fromXYZ:Ya,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:A,whitePoint:e,transfer:tt,toXYZ:Ha,fromXYZ:Ya,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var JA=Zl();function Se(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bn,Is=class{static getDataURL(A,t="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Bn===void 0&&(Bn=ni("canvas")),Bn.width=A.width,Bn.height=A.height;let i=Bn.getContext("2d");A instanceof ImageData?i.putImageData(A,0,0):i.drawImage(A,0,0,A.width,A.height),e=Bn}return e.toDataURL(t)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let t=ni("canvas");t.width=A.width,t.height=A.height;let e=t.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let i=e.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Se(s[r]/255)*255;return e.putImageData(i,0,0),t}else if(A.data){let t=A.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Se(t[e]/255)*255):t[e]=Se(t[e]);return{data:t,width:A.width,height:A.height}}else return TA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},ql=0,yn=class{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=Li(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?A.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?A.set(t.displayWidth,t.displayHeight,0):t!==null?A.set(t.width||0,t.height||0,t.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(to(i[r].image)):s.push(to(i[r]))}else s=to(i);e.url=s}return t||(A.images[this.uuid]=e),e}};function to(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Is.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(TA("Texture: Unable to serialize Texture."),{})}var jl=0,eo=new b,Nt=class n extends ge{constructor(A=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,e=Be,i=Be,s=Pt,r=an,o=oe,a=Gt,c=n.DEFAULT_ANISOTROPY,l=be){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=Li(),this.name="",this.source=new yn(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=e,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new MA(0,0),this.repeat=new MA(1,1),this.center=new MA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new OA,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let t in A){let e=A[t];if(e===void 0){TA(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){TA(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&e&&i.isVector2&&e.isVector2||i&&e&&i.isVector3&&e.isVector3||i&&e&&i.isMatrix3&&e.isMatrix3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Jo)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Fn:A.x=A.x-Math.floor(A.x);break;case Be:A.x=A.x<0?0:1;break;case vs:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Fn:A.y=A.y-Math.floor(A.y);break;case Be:A.y=A.y<0?0:1;break;case vs:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Jo;Nt.DEFAULT_ANISOTROPY=1;var da=class da{constructor(A=0,t=0,e=0,i=1){this.x=A,this.y=t,this.z=e,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,e,i){return this.x=A,this.y=t,this.z=e,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*t+r[4]*e+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*e+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*e+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*e+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){let t=zA(A.w,-1,1);this.w=2*Math.acos(t);let e=Math.sqrt(1-t*t);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let t,e,i,s,a=A.elements,c=a[0],l=a[4],u=a[8],B=a[1],g=a[5],E=a[9],C=a[2],f=a[6],d=a[10];if(Math.abs(l-B)<.01&&Math.abs(u-C)<.01&&Math.abs(E-f)<.01){if(Math.abs(l+B)<.1&&Math.abs(u+C)<.1&&Math.abs(E+f)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(g+1)/2,v=(d+1)/2,D=(l+B)/4,h=(u+C)/4,Q=(E+f)/4;return S>x&&S>v?S<.01?(e=0,i=.707106781,s=.707106781):(e=Math.sqrt(S),i=D/e,s=h/e):x>v?x<.01?(e=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),e=D/i,s=Q/i):v<.01?(e=.707106781,i=.707106781,s=0):(s=Math.sqrt(v),e=h/s,i=Q/s),this.set(e,i,s,t),this}let M=Math.sqrt((f-E)*(f-E)+(u-C)*(u-C)+(B-l)*(B-l));return Math.abs(M)<.001&&(M=1),this.x=(f-E)/M,this.y=(u-C)/M,this.z=(B-l)/M,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=zA(this.x,A.x,t.x),this.y=zA(this.y,A.y,t.y),this.z=zA(this.z,A.z,t.z),this.w=zA(this.w,A.w,t.w),this}clampScalar(A,t){return this.x=zA(this.x,A,t),this.y=zA(this.y,A,t),this.z=zA(this.z,A,t),this.w=zA(this.w,A,t),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(zA(e,A,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this.w=A.w+(t.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};da.prototype.isVector4=!0;var ct=da,ys=class extends ge{constructor(A=1,t=1,e={}){super(),e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},e),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=e.depth,this.scissor=new ct(0,0,A,t),this.scissorTest=!1,this.viewport=new ct(0,0,A,t),this.textures=[];let i=e.count;for(let s=0;s<i;s++)this.textures[s]=new Nt({width:A,height:t,depth:e.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(e),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=e.depthTexture,this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture}_setTextureOptions(A={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(t.mapping=A.mapping),A.wrapS!==void 0&&(t.wrapS=A.wrapS),A.wrapT!==void 0&&(t.wrapT=A.wrapT),A.wrapR!==void 0&&(t.wrapR=A.wrapR),A.magFilter!==void 0&&(t.magFilter=A.magFilter),A.minFilter!==void 0&&(t.minFilter=A.minFilter),A.format!==void 0&&(t.format=A.format),A.type!==void 0&&(t.type=A.type),A.anisotropy!==void 0&&(t.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(t.colorSpace=A.colorSpace),A.flipY!==void 0&&(t.flipY=A.flipY),A.generateMipmaps!==void 0&&(t.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(t.internalFormat=A.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,t,e=1){if(this.width!==A||this.height!==t||this.depth!==e){this.width=A,this.height=t,this.depth=e;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;a.width=A,a.height=t,a.depth=e,o.isData3DTexture!==!0&&(o.isArrayTexture=a.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=A,i.image.height=t,i.image.depth=e),this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,e=A.textures.length;t<e;t++){this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},A.textures[t].image);this.textures[t].source=new yn(i)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){let t=A.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ys{constructor(A=1,t=1,e={}){super(A,t,e),this.isWebGLRenderTarget=!0}},ii=class extends Nt{constructor(A=null,t=1,e=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var _s=class extends Nt{constructor(A=null,t=1,e=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=dt,this.minFilter=dt,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}};var Ar=class Ar{constructor(A,t,e,i,s,r,o,a,c,l,u,B,g,E,C,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,r,o,a,c,l,u,B,g,E,C,f)}set(A,t,e,i,s,r,o,a,c,l,u,B,g,E,C,f){let d=this.elements;return d[0]=A,d[4]=t,d[8]=e,d[12]=i,d[1]=s,d[5]=r,d[9]=o,d[13]=a,d[2]=c,d[6]=l,d[10]=u,d[14]=B,d[3]=g,d[7]=E,d[11]=C,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ar().fromArray(this.elements)}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(A){let t=this.elements,e=A.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(A){let t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,e){return this.determinantAffine()===0?(A.set(1,0,0),t.set(0,1,0),e.set(0,0,1),this):(A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this)}makeBasis(A,t,e){return this.set(A.x,t.x,e.x,0,A.y,t.y,e.y,0,A.z,t.z,e.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let t=this.elements,e=A.elements,i=1/hn.setFromMatrixColumn(A,0).length(),s=1/hn.setFromMatrixColumn(A,1).length(),r=1/hn.setFromMatrixColumn(A,2).length();return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=0,t[4]=e[4]*s,t[5]=e[5]*s,t[6]=e[6]*s,t[7]=0,t[8]=e[8]*r,t[9]=e[9]*r,t[10]=e[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){let t=this.elements,e=A.x,i=A.y,s=A.z,r=Math.cos(e),o=Math.sin(e),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(A.order==="XYZ"){let B=r*l,g=r*u,E=o*l,C=o*u;t[0]=a*l,t[4]=-a*u,t[8]=c,t[1]=g+E*c,t[5]=B-C*c,t[9]=-o*a,t[2]=C-B*c,t[6]=E+g*c,t[10]=r*a}else if(A.order==="YXZ"){let B=a*l,g=a*u,E=c*l,C=c*u;t[0]=B+C*o,t[4]=E*o-g,t[8]=r*c,t[1]=r*u,t[5]=r*l,t[9]=-o,t[2]=g*o-E,t[6]=C+B*o,t[10]=r*a}else if(A.order==="ZXY"){let B=a*l,g=a*u,E=c*l,C=c*u;t[0]=B-C*o,t[4]=-r*u,t[8]=E+g*o,t[1]=g+E*o,t[5]=r*l,t[9]=C-B*o,t[2]=-r*c,t[6]=o,t[10]=r*a}else if(A.order==="ZYX"){let B=r*l,g=r*u,E=o*l,C=o*u;t[0]=a*l,t[4]=E*c-g,t[8]=B*c+C,t[1]=a*u,t[5]=C*c+B,t[9]=g*c-E,t[2]=-c,t[6]=o*a,t[10]=r*a}else if(A.order==="YZX"){let B=r*a,g=r*c,E=o*a,C=o*c;t[0]=a*l,t[4]=C-B*u,t[8]=E*u+g,t[1]=u,t[5]=r*l,t[9]=-o*l,t[2]=-c*l,t[6]=g*u+E,t[10]=B-C*u}else if(A.order==="XZY"){let B=r*a,g=r*c,E=o*a,C=o*c;t[0]=a*l,t[4]=-u,t[8]=c*l,t[1]=B*u+C,t[5]=r*l,t[9]=g*u-E,t[2]=E*u-g,t[6]=o*l,t[10]=C*u+B}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose($l,A,AB)}lookAt(A,t,e){let i=this.elements;return kt.subVectors(A,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Re.crossVectors(e,kt),Re.lengthSq()===0&&(Math.abs(e.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Re.crossVectors(e,kt)),Re.normalize(),Vi.crossVectors(kt,Re),i[0]=Re.x,i[4]=Vi.x,i[8]=kt.x,i[1]=Re.y,i[5]=Vi.y,i[9]=kt.y,i[2]=Re.z,i[6]=Vi.z,i[10]=kt.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,r=e[0],o=e[4],a=e[8],c=e[12],l=e[1],u=e[5],B=e[9],g=e[13],E=e[2],C=e[6],f=e[10],d=e[14],M=e[3],S=e[7],x=e[11],v=e[15],D=i[0],h=i[4],Q=i[8],U=i[12],I=i[1],R=i[5],H=i[9],T=i[13],G=i[2],V=i[6],j=i[10],k=i[14],$=i[3],O=i[7],z=i[11],iA=i[15];return s[0]=r*D+o*I+a*G+c*$,s[4]=r*h+o*R+a*V+c*O,s[8]=r*Q+o*H+a*j+c*z,s[12]=r*U+o*T+a*k+c*iA,s[1]=l*D+u*I+B*G+g*$,s[5]=l*h+u*R+B*V+g*O,s[9]=l*Q+u*H+B*j+g*z,s[13]=l*U+u*T+B*k+g*iA,s[2]=E*D+C*I+f*G+d*$,s[6]=E*h+C*R+f*V+d*O,s[10]=E*Q+C*H+f*j+d*z,s[14]=E*U+C*T+f*k+d*iA,s[3]=M*D+S*I+x*G+v*$,s[7]=M*h+S*R+x*V+v*O,s[11]=M*Q+S*H+x*j+v*z,s[15]=M*U+S*T+x*k+v*iA,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[12],r=A[1],o=A[5],a=A[9],c=A[13],l=A[2],u=A[6],B=A[10],g=A[14],E=A[3],C=A[7],f=A[11],d=A[15],M=a*g-c*B,S=o*g-c*u,x=o*B-a*u,v=r*g-c*l,D=r*B-a*l,h=r*u-o*l;return t*(C*M-f*S+d*x)-e*(E*M-f*v+d*D)+i*(E*S-C*v+d*h)-s*(E*x-C*D+f*h)}determinantAffine(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[1],r=A[5],o=A[9],a=A[2],c=A[6],l=A[10];return t*(r*l-o*c)-e*(s*l-o*a)+i*(s*c-r*a)}transpose(){let A=this.elements,t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,e){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=t,i[14]=e),this}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],r=A[4],o=A[5],a=A[6],c=A[7],l=A[8],u=A[9],B=A[10],g=A[11],E=A[12],C=A[13],f=A[14],d=A[15],M=t*o-e*r,S=t*a-i*r,x=t*c-s*r,v=e*a-i*o,D=e*c-s*o,h=i*c-s*a,Q=l*C-u*E,U=l*f-B*E,I=l*d-g*E,R=u*f-B*C,H=u*d-g*C,T=B*d-g*f,G=M*T-S*H+x*R+v*I-D*U+h*Q;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return A[0]=(o*T-a*H+c*R)*V,A[1]=(i*H-e*T-s*R)*V,A[2]=(C*h-f*D+d*v)*V,A[3]=(B*D-u*h-g*v)*V,A[4]=(a*I-r*T-c*U)*V,A[5]=(t*T-i*I+s*U)*V,A[6]=(f*x-E*h-d*S)*V,A[7]=(l*h-B*x+g*S)*V,A[8]=(r*H-o*I+c*Q)*V,A[9]=(e*I-t*H-s*Q)*V,A[10]=(E*D-C*x+d*M)*V,A[11]=(u*x-l*D-g*M)*V,A[12]=(o*U-r*R-a*Q)*V,A[13]=(t*R-e*U+i*Q)*V,A[14]=(C*S-E*v-f*M)*V,A[15]=(l*v-u*S+B*M)*V,this}scale(A){let t=this.elements,e=A.x,i=A.y,s=A.z;return t[0]*=e,t[4]*=i,t[8]*=s,t[1]*=e,t[5]*=i,t[9]*=s,t[2]*=e,t[6]*=i,t[10]*=s,t[3]*=e,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,e,i))}makeTranslation(A,t,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(A){let t=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){let e=Math.cos(t),i=Math.sin(t),s=1-e,r=A.x,o=A.y,a=A.z,c=s*r,l=s*o;return this.set(c*r+e,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+e,l*a-i*r,0,c*a-i*o,l*a+i*r,s*a*a+e,0,0,0,0,1),this}makeScale(A,t,e){return this.set(A,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,t,e,i,s,r){return this.set(1,e,s,0,A,1,r,0,t,i,1,0,0,0,0,1),this}compose(A,t,e){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,c=s+s,l=r+r,u=o+o,B=s*c,g=s*l,E=s*u,C=r*l,f=r*u,d=o*u,M=a*c,S=a*l,x=a*u,v=e.x,D=e.y,h=e.z;return i[0]=(1-(C+d))*v,i[1]=(g+x)*v,i[2]=(E-S)*v,i[3]=0,i[4]=(g-x)*D,i[5]=(1-(B+d))*D,i[6]=(f+M)*D,i[7]=0,i[8]=(E+S)*h,i[9]=(f-M)*h,i[10]=(1-(B+C))*h,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,t,e){let i=this.elements;A.x=i[12],A.y=i[13],A.z=i[14];let s=this.determinantAffine();if(s===0)return e.set(1,1,1),t.identity(),this;let r=hn.set(i[0],i[1],i[2]).length(),o=hn.set(i[4],i[5],i[6]).length(),a=hn.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Ae.copy(this);let c=1/r,l=1/o,u=1/a;return Ae.elements[0]*=c,Ae.elements[1]*=c,Ae.elements[2]*=c,Ae.elements[4]*=l,Ae.elements[5]*=l,Ae.elements[6]*=l,Ae.elements[8]*=u,Ae.elements[9]*=u,Ae.elements[10]*=u,t.setFromRotationMatrix(Ae),e.x=r,e.y=o,e.z=a,this}makePerspective(A,t,e,i,s,r,o=Kt,a=!1){let c=this.elements,l=2*s/(t-A),u=2*s/(e-i),B=(t+A)/(t-A),g=(e+i)/(e-i),E,C;if(a)E=s/(r-s),C=r*s/(r-s);else if(o===Kt)E=-(r+s)/(r-s),C=-2*r*s/(r-s);else if(o===Sn)E=-r/(r-s),C=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=B,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=E,c[14]=C,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(A,t,e,i,s,r,o=Kt,a=!1){let c=this.elements,l=2/(t-A),u=2/(e-i),B=-(t+A)/(t-A),g=-(e+i)/(e-i),E,C;if(a)E=1/(r-s),C=r/(r-s);else if(o===Kt)E=-2/(r-s),C=-(r+s)/(r-s);else if(o===Sn)E=-1/(r-s),C=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=B,c[1]=0,c[5]=u,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=E,c[14]=C,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<16;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<16;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A[t+9]=e[9],A[t+10]=e[10],A[t+11]=e[11],A[t+12]=e[12],A[t+13]=e[13],A[t+14]=e[14],A[t+15]=e[15],A}};Ar.prototype.isMatrix4=!0;var et=Ar,hn=new b,Ae=new et,$l=new b(0,0,0),AB=new b(1,1,1),Re=new b,Vi=new b,kt=new b,za=new et,Va=new de,fe=class n{constructor(A=0,t=0,e=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=e,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,e,i=this._order){return this._x=A,this._y=t,this._z=e,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,e=!0){let i=A.elements,s=i[0],r=i[4],o=i[8],a=i[1],c=i[5],l=i[9],u=i[2],B=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(zA(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,g),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(B,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zA(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(zA(B,-1,1)),Math.abs(B)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-zA(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(B,g),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(zA(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-zA(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(B,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,g),this._y=0);break;default:TA("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,e){return za.makeRotationFromQuaternion(A),this.setFromRotationMatrix(za,t,e)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return Va.setFromEuler(this),this.setFromQuaternion(Va,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fe.DEFAULT_ORDER="XYZ";var _n=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},tB=0,Wa=new b,un=new de,De=new et,Wi=new b,Wn=new b,eB=new b,nB=new de,Ja=new b(1,0,0),Ka=new b(0,1,0),Xa=new b(0,0,1),Za={type:"added"},iB={type:"removed"},gn={type:"childadded",child:null},no={type:"childremoved",child:null},io=!0,so=!0,Mt=class n extends ge{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tB++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new b,t=new fe,e=new de,i=new b(1,1,1);function s(){e.setFromEuler(t,!1)}function r(){t.setFromQuaternion(e,void 0,!1)}t._onChange(s),e._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new OA}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=io,this.matrixWorldAutoUpdate=so,this.matrixWorldNeedsUpdate=!1,this.layers=new _n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return un.setFromAxisAngle(A,t),this.quaternion.multiply(un),this}rotateOnWorldAxis(A,t){return un.setFromAxisAngle(A,t),this.quaternion.premultiply(un),this}rotateX(A){return this.rotateOnAxis(Ja,A)}rotateY(A){return this.rotateOnAxis(Ka,A)}rotateZ(A){return this.rotateOnAxis(Xa,A)}translateOnAxis(A,t){return Wa.copy(A).applyQuaternion(this.quaternion),this.position.add(Wa.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(Ja,A)}translateY(A){return this.translateOnAxis(Ka,A)}translateZ(A){return this.translateOnAxis(Xa,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(De.copy(this.matrixWorld).invert())}lookAt(A,t,e){A.isVector3?Wi.copy(A):Wi.set(A,t,e);let i=this.parent;this.updateWorldMatrix(!0,!1),Wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?De.lookAt(Wn,Wi,this.up):De.lookAt(Wi,Wn,this.up),this.quaternion.setFromRotationMatrix(De),i&&(De.extractRotation(i.matrixWorld),un.setFromRotationMatrix(De),this.quaternion.premultiply(un.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?(yA("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Za),gn.child=A,this.dispatchEvent(gn),gn.child=null):yA("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(iB),no.child=A,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),De.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),De.multiply(A.parent.matrixWorld)),A.applyMatrix4(De),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Za),gn.child=A,this.dispatchEvent(gn),gn.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let e=0,i=this.children.length;e<i;e++){let r=this.children[e].getObjectByProperty(A,t);if(r!==void 0)return r}}getObjectsByProperty(A,t,e=[]){this[A]===t&&e.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,t,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,A,eB),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wn,nB,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverseVisible(A)}traverseAncestors(A){let t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let t=A.x,e=A.y,i=A.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*e-s[8]*i,s[13]+=e-s[1]*t-s[5]*e-s[9]*i,s[14]+=i-s[2]*t-s[6]*e-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].updateMatrixWorld(A)}updateWorldMatrix(A,t,e=!1){let i=this.parent;if(A===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(e=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,e)}return e}toJSON(A){let t=A===void 0||typeof A=="string",e={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(A))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(A),i.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(A)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let u=a[c];s(A.shapes,u)}else s(A.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(s(A.materials,this.material[a]));i.material=o}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(A.animations,a))}}if(t){let o=r(A.geometries),a=r(A.materials),c=r(A.textures),l=r(A.images),u=r(A.shapes),B=r(A.skeletons),g=r(A.animations),E=r(A.nodes);o.length>0&&(e.geometries=o),a.length>0&&(e.materials=a),c.length>0&&(e.textures=c),l.length>0&&(e.images=l),u.length>0&&(e.shapes=u),B.length>0&&(e.skeletons=B),g.length>0&&(e.animations=g),E.length>0&&(e.nodes=E)}return e.object=i,e;function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let e=0;e<A.children.length;e++){let i=A.children[e];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),io}static set DEFAULT_MATRIX_AUTO_UPDATE(A){Xt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),io=A}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),so}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(A){Xt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),so=A}};Mt.DEFAULT_UP=new b(0,1,0);var he=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sB={type:"move"},Tn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let t=this._hand;if(t)for(let e of A.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,e){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,c=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(c&&A.hand){r=!0;for(let C of A.hand.values()){let f=t.getJointPose(C,e),d=this._getHandJoint(c,C);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],B=l.position.distanceTo(u.position),g=.02,E=.005;c.inputState.pinching&&B>g+E?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!c.inputState.pinching&&B<=g-E&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else a!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,e),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:A,target:this})));o!==null&&(i=t.getPose(A.targetRaySpace,e),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sB)))}return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){let e=new he;e.matrixAutoUpdate=!1,e.visible=!1,A.joints[t.jointName]=e,A.add(e)}return A.joints[t.jointName]}},el={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},te={h:0,s:0,l:0},je={h:0,s:0,l:0};function ro(n,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(A-n)*6*t:t<1/2?A:t<2/3?n+(A-n)*6*(2/3-t):n}var bA=class{constructor(A,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,e)}set(A,t,e){if(t===void 0&&e===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,t,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=Ut){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,JA.colorSpaceToWorking(this,t),this}setRGB(A,t,e,i=JA.workingColorSpace){return this.r=A,this.g=t,this.b=e,JA.colorSpaceToWorking(this,i),this}setHSL(A,t,e,i=JA.workingColorSpace){if(A=Jl(A,1),t=zA(t,0,1),e=zA(e,0,1),t===0)this.r=this.g=this.b=e;else{let s=e<=.5?e*(1+t):e+t-e*t,r=2*e-s;this.r=ro(r,s,A+1/3),this.g=ro(r,s,A),this.b=ro(r,s,A-1/3)}return JA.colorSpaceToWorking(this,i),this}setStyle(A,t=Ut){function e(s){s!==void 0&&parseFloat(s)<1&&TA("Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return e(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return e(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return e(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:TA("Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);TA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=Ut){let e=el[A.toLowerCase()];return e!==void 0?this.setHex(e,t):TA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Se(A.r),this.g=Se(A.g),this.b=Se(A.b),this}copyLinearToSRGB(A){return this.r=xn(A.r),this.g=xn(A.g),this.b=xn(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Ut){return JA.workingToColorSpace(It.copy(this),A),Math.round(zA(It.r*255,0,255))*65536+Math.round(zA(It.g*255,0,255))*256+Math.round(zA(It.b*255,0,255))}getHexString(A=Ut){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=JA.workingColorSpace){JA.workingToColorSpace(It.copy(this),t);let e=It.r,i=It.g,s=It.b,r=Math.max(e,i,s),o=Math.min(e,i,s),a,c,l=(o+r)/2;if(o===r)a=0,c=0;else{let u=r-o;switch(c=l<=.5?u/(r+o):u/(2-r-o),r){case e:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-e)/u+2;break;case s:a=(e-i)/u+4;break}a/=6}return A.h=a,A.s=c,A.l=l,A}getRGB(A,t=JA.workingColorSpace){return JA.workingToColorSpace(It.copy(this),t),A.r=It.r,A.g=It.g,A.b=It.b,A}getStyle(A=Ut){JA.workingToColorSpace(It.copy(this),A);let t=It.r,e=It.g,i=It.b;return A!==Ut?`color(${A} ${t.toFixed(3)} ${e.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(e*255)},${Math.round(i*255)})`}offsetHSL(A,t,e){return this.getHSL(te),this.setHSL(te.h+A,te.s+t,te.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,e){return this.r=A.r+(t.r-A.r)*e,this.g=A.g+(t.g-A.g)*e,this.b=A.b+(t.b-A.b)*e,this}lerpHSL(A,t){this.getHSL(te),A.getHSL(je),te.s===0&&(te.h=je.h),je.s===0&&(je.h=te.h);let e=jr(te.h,je.h,t),i=jr(te.s,je.s,t),s=jr(te.l,je.l,t);return this.setHSL(e,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let t=this.r,e=this.g,i=this.b,s=A.elements;return this.r=s[0]*t+s[3]*e+s[6]*i,this.g=s[1]*t+s[4]*e+s[7]*i,this.b=s[2]*t+s[5]*e+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new bA;bA.NAMES=el;var nn=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fe,this.environmentIntensity=1,this.environmentRotation=new fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ee=new b,Me=new b,oo=new b,xe=new b,dn=new b,fn=new b,qa=new b,ao=new b,co=new b,lo=new b,Bo=new ct,ho=new ct,uo=new ct,si=class n{constructor(A=new b,t=new b,e=new b){this.a=A,this.b=t,this.c=e}static getNormal(A,t,e,i){i.subVectors(e,t),ee.subVectors(A,t),i.cross(ee);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,t,e,i,s){ee.subVectors(i,t),Me.subVectors(e,t),oo.subVectors(A,t);let r=ee.dot(ee),o=ee.dot(Me),a=ee.dot(oo),c=Me.dot(Me),l=Me.dot(oo),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;let B=1/u,g=(c*a-o*l)*B,E=(r*l-o*a)*B;return s.set(1-g-E,E,g)}static containsPoint(A,t,e,i){return this.getBarycoord(A,t,e,i,xe)===null?!1:xe.x>=0&&xe.y>=0&&xe.x+xe.y<=1}static getInterpolation(A,t,e,i,s,r,o,a){return this.getBarycoord(A,t,e,i,xe)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,xe.x),a.addScaledVector(r,xe.y),a.addScaledVector(o,xe.z),a)}static getInterpolatedAttribute(A,t,e,i,s,r){return Bo.setScalar(0),ho.setScalar(0),uo.setScalar(0),Bo.fromBufferAttribute(A,t),ho.fromBufferAttribute(A,e),uo.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector(Bo,s.x),r.addScaledVector(ho,s.y),r.addScaledVector(uo,s.z),r}static isFrontFacing(A,t,e,i){return ee.subVectors(e,t),Me.subVectors(A,t),ee.cross(Me).dot(i)<0}set(A,t,e){return this.a.copy(A),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(A,t,e,i){return this.a.copy(A[t]),this.b.copy(A[e]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,t,e,i){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return ee.subVectors(this.c,this.b),Me.subVectors(this.a,this.b),ee.cross(Me).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return n.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,e,i,s){return n.getInterpolation(A,this.a,this.b,this.c,t,e,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){let e=this.a,i=this.b,s=this.c,r,o;dn.subVectors(i,e),fn.subVectors(s,e),ao.subVectors(A,e);let a=dn.dot(ao),c=fn.dot(ao);if(a<=0&&c<=0)return t.copy(e);co.subVectors(A,i);let l=dn.dot(co),u=fn.dot(co);if(l>=0&&u<=l)return t.copy(i);let B=a*u-l*c;if(B<=0&&a>=0&&l<=0&&a-l>0)return r=a/(a-l),t.copy(e).addScaledVector(dn,r);lo.subVectors(A,s);let g=dn.dot(lo),E=fn.dot(lo);if(E>=0&&g<=E)return t.copy(s);let C=g*c-a*E;if(C<=0&&c>=0&&E<=0)return o=c/(c-E),t.copy(e).addScaledVector(fn,o);let f=l*E-g*u;if(f<=0&&u-l>=0&&g-E>=0)return qa.subVectors(s,i),o=(u-l)/(u-l+(g-E)),t.copy(i).addScaledVector(qa,o);let d=1/(f+C+B);return r=C*d,o=B*d,t.copy(e).addScaledVector(dn,r).addScaledVector(fn,o)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Ee=class{constructor(A=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t+=3)this.expandByPoint(ne.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,e=A.count;t<e;t++)this.expandByPoint(ne.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){let e=ne.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let s=e.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)A.isMesh===!0?A.getVertexPosition(r,ne):ne.fromBufferAttribute(s,r),ne.applyMatrix4(A.matrixWorld),this.expandByPoint(ne);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Ji.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ji.copy(e.boundingBox)),Ji.applyMatrix4(A.matrixWorld),this.union(Ji)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return A.isEmpty()?!1:(this.clampPoint(A.center,ne),ne.distanceToSquared(A.center)<=A.radius*A.radius)}intersectsPlane(A){let t,e;return A.normal.x>0?(t=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),t<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty()||(this.getCenter(Jn),Ki.subVectors(this.max,Jn),En.subVectors(A.a,Jn),pn.subVectors(A.b,Jn),wn.subVectors(A.c,Jn),!go(rB,En,pn,wn,Ki)))return!1;Pe.subVectors(pn,En),Ne.subVectors(wn,pn),$e.subVectors(En,wn);let t=[0,-Pe.z,Pe.y,0,-Ne.z,Ne.y,0,-$e.z,$e.y,Pe.z,0,-Pe.x,Ne.z,0,-Ne.x,$e.z,0,-$e.x,-Pe.y,Pe.x,0,-Ne.y,Ne.x,0,-$e.y,$e.x,0];return go(t,En,pn,wn,Ki)?(Xi.crossVectors(Pe,Ne),t=[Xi.x,Xi.y,Xi.z],go(t,En,pn,wn,Ki)):!1}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,ne).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(ne).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(ve[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),ve[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),ve[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),ve[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),ve[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),ve[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),ve[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),ve[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(ve),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},ve=[new b,new b,new b,new b,new b,new b,new b,new b],ne=new b,Ji=new Ee,En=new b,pn=new b,wn=new b,Pe=new b,Ne=new b,$e=new b,Jn=new b,Ki=new b,Xi=new b,An=new b,rB=[1,0,0,0,1,0,0,0,1];function go(n,A,t,e,i){for(let s=0,r=n.length-3;s<=r;s+=3){An.fromArray(n,s);let o=i.x*Math.abs(An.x)+i.y*Math.abs(An.y)+i.z*Math.abs(An.z),a=A.dot(An),c=t.dot(An),l=e.dot(An);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var pt=new b,Zi=new MA,oB=0,Rt=class extends ge{constructor(A,t,e=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oB++}),this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=e,this.usage=qc,this.updateRanges=[],this.gpuType=Wt,this.version=0,this._normalizationScale=A!==void 0?ra(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,t,e){A*=this.itemSize,e*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=t.array[e+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)Zi.fromBufferAttribute(this,t),Zi.applyMatrix3(A),this.setXY(t,Zi.x,Zi.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(A),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(A){for(let t=0,e=this.count;t<e;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(A),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(A),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(A),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let e=this.array[A*this.itemSize+t];return this.normalized&&(e=this._denormalize(e)),e}setComponent(A,t,e){return this.normalized&&(e=this._normalize(e)),this.array[A*this.itemSize+t]=e,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(A,t){return this.normalized&&(t=this._normalize(t)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,e){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e)),this.array[A+0]=t,this.array[A+1]=e,this}setXYZ(A,t,e,i){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A*=this.itemSize,this.normalized&&(t=this._normalize(t),e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){let t=this._normalizationScale;return t!==void 0?Math.max(A/t,-1):Kl(A,this.array)}_normalize(A){let t=this._normalizationScale;return t!==void 0?Math.round(A*t):Xl(A,this.array)}};var ri=class extends Rt{constructor(A,t,e){super(new Uint16Array(A),t,e)}};var oi=class extends Rt{constructor(A,t,e){super(new Uint32Array(A),t,e)}};var Dt=class extends Rt{constructor(A,t,e){super(new Float32Array(A),t,e)}},aB=new Ee,Kn=new b,fo=new b,Le=class{constructor(A=new b,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){let e=this.center;t!==void 0?e.copy(t):aB.setFromPoints(A).getCenter(e);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,e.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return this.radius>=0&&A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){if(this.isEmpty()||A.isEmpty())return!1;let t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){let e=this.center.distanceToSquared(A);return t.copy(A),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Kn.subVectors(A,this.center);let t=Kn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),i=(e-this.radius)*.5;this.center.addScaledVector(Kn,i/e),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(fo.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Kn.copy(A.center).add(fo)),this.expandByPoint(Kn.copy(A.center).sub(fo))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},cB=0,Jt=new et,Eo=new Mt,Cn=new b,Ht=new Ee,Xn=new Ee,ce=new b,qi=new b,ji=new b,zt=class n extends ge{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cB++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(zl(A)?oi:ri)(A,1):this.index=A,this}setIndirect(A,t=0){return this.indirect=A,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,e=0){this.groups.push({start:A,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let s=new OA().getNormalMatrix(A);e.applyNormalMatrix(s),e.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return Jt.makeRotationFromQuaternion(A),this.applyMatrix4(Jt),this}rotateX(A){return Jt.makeRotationX(A),this.applyMatrix4(Jt),this}rotateY(A){return Jt.makeRotationY(A),this.applyMatrix4(Jt),this}rotateZ(A){return Jt.makeRotationZ(A),this.applyMatrix4(Jt),this}translate(A,t,e){return Jt.makeTranslation(A,t,e),this.applyMatrix4(Jt),this}scale(A,t,e){return Jt.makeScale(A,t,e),this.applyMatrix4(Jt),this}lookAt(A){return Eo.lookAt(A),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cn).negate(),this.translate(Cn.x,Cn.y,Cn.z),this}setFromPoints(A){let t=this.getAttribute("position");if(t===void 0){let e=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];e.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Dt(e,3))}else{let e=Math.min(A.length,t.count);for(let i=0;i<e;i++){let s=A[i];t.setXYZ(i,s.x,s.y,s.z||0)}A.length>t.count&&TA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ee);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){yA("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let e=0,i=t.length;e<i;e++){let s=t[e];Ht.setFromBufferAttribute(s),this.morphTargetsRelative?(qi.addVectors(this.boundingBox.min,Ht.min),ji.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(qi),this.boundingBox.expandByPoint(ji)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yA('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){yA("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(A){let e=this.boundingSphere.center;if(Ht.setFromBufferAttribute(A),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(qi.addVectors(Ht.min,Xn.min),ji.addVectors(Ht.max,Xn.max),Ht.expandByPoint(qi),Ht.expandByPoint(ji)):(Ht.expandByPoint(Xn.min),Ht.expandByPoint(Xn.max))}Ht.getCenter(e);let i=0;for(let s=0,r=A.count;s<r;s++)ce.fromBufferAttribute(A,s),i=Math.max(i,e.distanceToSquared(ce));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)ce.fromBufferAttribute(o,c),a&&(Cn.fromBufferAttribute(A,c),ce.add(Cn)),i=Math.max(i,e.distanceToSquared(ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&yA('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yA("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==e.count)&&(r=new Rt(new Float32Array(4*e.count),4),this.setAttribute("tangent",r));let o=[],a=[],c=new Uint8Array(e.count);for(let U=0;U<e.count;U++)o[U]=new b,a[U]=new b;let l=new b,u=new b,B=new b,g=new MA,E=new MA,C=new MA,f=new b,d=new b;function M(U,I,R){c[U]=c[I]=c[R]=1,l.fromBufferAttribute(e,U),u.fromBufferAttribute(e,I),B.fromBufferAttribute(e,R),g.fromBufferAttribute(s,U),E.fromBufferAttribute(s,I),C.fromBufferAttribute(s,R),u.sub(l),B.sub(l),E.sub(g),C.sub(g);let H=1/(E.x*C.y-C.x*E.y);isFinite(H)&&(f.copy(u).multiplyScalar(C.y).addScaledVector(B,-E.y).multiplyScalar(H),d.copy(B).multiplyScalar(E.x).addScaledVector(u,-C.x).multiplyScalar(H),o[U].add(f),o[I].add(f),o[R].add(f),a[U].add(d),a[I].add(d),a[R].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:A.count}]);for(let U=0,I=S.length;U<I;++U){let R=S[U],H=R.start,T=R.count;for(let G=H,V=Math.min(A.count,H+T);G<V;G+=3)M(A.getX(G+0),A.getX(G+1),A.getX(G+2))}let x=new b,v=new b,D=new b,h=new b;function Q(U){D.fromBufferAttribute(i,U),h.copy(D);let I=o[U];x.copy(I),x.sub(D.multiplyScalar(D.dot(I))).normalize(),x.lengthSq()===0&&(Math.abs(h.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(h,x).normalize()),v.crossVectors(h,I);let H=v.dot(a[U])<0?-1:1;r.setXYZW(U,x.x,x.y,x.z,H)}for(let U=0,I=e.count;U<I;++U)c[U]&&Q(U);this._transformed=!0}computeVertexNormals(){let A=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0||e.count!==t.count)e=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let B=0,g=e.count;B<g;B++)e.setXYZ(B,0,0,0);let i=new b,s=new b,r=new b,o=new b,a=new b,c=new b,l=new b,u=new b;if(A)for(let B=0,g=A.count;B<g;B+=3){let E=A.getX(B+0),C=A.getX(B+1),f=A.getX(B+2);i.fromBufferAttribute(t,E),s.fromBufferAttribute(t,C),r.fromBufferAttribute(t,f),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),o.fromBufferAttribute(e,E),a.fromBufferAttribute(e,C),c.fromBufferAttribute(e,f),o.add(l),a.add(l),c.add(l),e.setXYZ(E,o.x,o.y,o.z),e.setXYZ(C,a.x,a.y,a.z),e.setXYZ(f,c.x,c.y,c.z)}else for(let B=0,g=t.count;B<g;B+=3)i.fromBufferAttribute(t,B+0),s.fromBufferAttribute(t,B+1),r.fromBufferAttribute(t,B+2),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),e.setXYZ(B+0,l.x,l.y,l.z),e.setXYZ(B+1,l.x,l.y,l.z),e.setXYZ(B+2,l.x,l.y,l.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let t=0,e=A.count;t<e;t++)ce.fromBufferAttribute(A,t),ce.normalize(),A.setXYZ(t,ce.x,ce.y,ce.z)}toNonIndexed(){function A(o,a){let c=o.array,l=o.itemSize,u=o.normalized,B=new c.constructor(a.length*l),g=0,E=0;for(let C=0,f=a.length;C<f;C++){o.isInterleavedBufferAttribute?g=a[C]*o.data.stride+o.offset:g=a[C]*l;for(let d=0;d<l;d++)B[E++]=c[g++]}return new Rt(B,l,u)}if(this.index===null)return TA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,e=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=A(a,e);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let a=[],c=s[o];for(let l=0,u=c.length;l<u;l++){let B=c[l],g=A(B,e);a.push(g)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(A[c]=a[c]);return A}A.data={attributes:{}};let t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let e=this.attributes;for(let a in e){let c=e[a];A.data.attributes[a]=c.toJSON(A.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let u=0,B=c.length;u<B;u++){let g=c[u];l.push(g.toJSON(A.data))}l.length>0&&(i[a]=l,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(A.data.boundingSphere=o.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone());let i=A.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=A.morphAttributes;for(let c in s){let l=[],u=s[c];for(let B=0,g=u.length;B<g;B++)l.push(u[B].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=A.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=A.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var po=new b,lB=new b,BB=new OA,ie=class{constructor(A=new b(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,e,i){return this.normal.set(A,t,e),this.constant=i,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,e){let i=po.subVectors(e,t).cross(lB.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t,e=!0){let i=A.delta(po),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;let r=-(A.start.dot(this.normal)+this.constant)/s;return e===!0&&(r<0||r>1)?null:t.copy(A.start).addScaledVector(i,r)}intersectsLine(A){let t=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return t<0&&e>0||e<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){let e=t||BB.getNormalMatrix(A),i=this.coplanarPoint(po).applyMatrix4(A),s=this.normal.applyMatrix3(e).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}},hB=0,Ie=class extends ge{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hB++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Nn,this.side=We,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=Lo,this.blendEquation=on,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bA(0,0,0),this.blendAlpha=0,this.depthFunc=vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let t in A){let e=A[t];if(e===void 0){TA(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){TA(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(e):i&&i.isVector2&&e&&e.isVector2||i&&i.isEuler&&e&&e.isEuler||i&&i.isVector3&&e&&e.isVector3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});let e={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,e.blending=this.blending,e.side=this.side,e.shadowSide=this.shadowSide,e.vertexColors=this.vertexColors,e.opacity=this.opacity,e.transparent=this.transparent,e.blendSrc=this.blendSrc,e.blendDst=this.blendDst,e.blendEquation=this.blendEquation,e.blendSrcAlpha=this.blendSrcAlpha,e.blendDstAlpha=this.blendDstAlpha,e.blendEquationAlpha=this.blendEquationAlpha,e.blendColor=this.blendColor.getHex(),e.blendAlpha=this.blendAlpha,e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.clipIntersection=this.clipIntersection,e.clipShadows=this.clipShadows,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,e.stencilWrite=this.stencilWrite,e.polygonOffset=this.polygonOffset,e.polygonOffsetFactor=this.polygonOffsetFactor,e.polygonOffsetUnits=this.polygonOffsetUnits,e.dithering=this.dithering,e.alphaTest=this.alphaTest,e.alphaHash=this.alphaHash,e.alphaToCoverage=this.alphaToCoverage,e.premultipliedAlpha=this.premultipliedAlpha,e.forceSinglePass=this.forceSinglePass,e.allowOverride=this.allowOverride,e.visible=this.visible,e.toneMapped=this.toneMapped,e.name=this.name,this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(e.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(e.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(e.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(e.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(e.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(e.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(e.rotation=this.rotation),this.depthPacking!==void 0&&(e.depthPacking=this.depthPacking),this.linewidth!==void 0&&(e.linewidth=this.linewidth),this.linecap!==void 0&&(e.linecap=this.linecap),this.linejoin!==void 0&&(e.linejoin=this.linejoin),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.wireframe!==void 0&&(e.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(e.flatShading=this.flatShading),this.fog!==void 0&&(e.fog=this.fog),Object.keys(this.userData).length>0&&(e.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(A.textures),r=i(A.images);s.length>0&&(e.textures=s),r.length>0&&(e.images=r)}return e}fromJSON(A,t){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new bA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance===null?1/0:A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(e=>new ie().fromJSON(e))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=t[A.map]||null),A.matcap!==void 0&&(this.matcap=t[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=t[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=t[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=t[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let e=A.normalScale;Array.isArray(e)===!1&&(e=[e,e]),this.normalScale=new MA().fromArray(e)}return A.displacementMap!==void 0&&(this.displacementMap=t[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=t[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=t[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=t[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=t[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=t[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=t[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=t[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=t[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=t[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=t[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new MA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=t[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=t[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=t[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=t[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=t[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let t=A.clippingPlanes,e=null;if(t!==null){let i=t.length;e=new Array(i);for(let s=0;s!==i;++s)e[s]=t[s].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}};var Fe=new b,wo=new b,$i=new b,As=new b,ai=class{constructor(A=new b,t=new b(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,Fe)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);let e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let t=Fe.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(Fe.copy(this.origin).addScaledVector(this.direction,t),Fe.distanceToSquared(A))}distanceSqToSegment(A,t,e,i){wo.copy(A).add(t).multiplyScalar(.5),$i.copy(t).sub(A).normalize(),As.copy(this.origin).sub(wo);let s=A.distanceTo(t)*.5,r=-this.direction.dot($i),o=As.dot(this.direction),a=-As.dot($i),c=As.lengthSq(),l=Math.abs(1-r*r),u,B,g,E;if(l>0)if(u=r*a-o,B=r*o-a,E=s*l,u>=0)if(B>=-E)if(B<=E){let C=1/l;u*=C,B*=C,g=u*(u+r*B+2*o)+B*(r*u+B+2*a)+c}else B=s,u=Math.max(0,-(r*B+o)),g=-u*u+B*(B+2*a)+c;else B=-s,u=Math.max(0,-(r*B+o)),g=-u*u+B*(B+2*a)+c;else B<=-E?(u=Math.max(0,-(-r*s+o)),B=u>0?-s:Math.min(Math.max(-s,-a),s),g=-u*u+B*(B+2*a)+c):B<=E?(u=0,B=Math.min(Math.max(-s,-a),s),g=B*(B+2*a)+c):(u=Math.max(0,-(r*s+o)),B=u>0?s:Math.min(Math.max(-s,-a),s),g=-u*u+B*(B+2*a)+c);else B=r>0?-s:s,u=Math.max(0,-(r*B+o)),g=-u*u+B*(B+2*a)+c;return e&&e.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wo).addScaledVector($i,B),g}intersectSphere(A,t){if(A.radius<0)return null;Fe.subVectors(A.center,this.origin);let e=Fe.dot(this.direction),i=Fe.dot(Fe)-e*e,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=e-r,a=e+r;return a<0?null:o<0?this.at(a,t):this.at(o,t)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/t;return e>=0?e:null}intersectPlane(A,t){let e=this.distanceToPlane(A);return e===null?null:this.at(e,t)}intersectsPlane(A){let t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let e,i,s,r,o,a,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,B=this.origin;return c>=0?(e=(A.min.x-B.x)*c,i=(A.max.x-B.x)*c):(e=(A.max.x-B.x)*c,i=(A.min.x-B.x)*c),l>=0?(s=(A.min.y-B.y)*l,r=(A.max.y-B.y)*l):(s=(A.max.y-B.y)*l,r=(A.min.y-B.y)*l),e>r||s>i||((s>e||isNaN(e))&&(e=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(A.min.z-B.z)*u,a=(A.max.z-B.z)*u):(o=(A.max.z-B.z)*u,a=(A.min.z-B.z)*u),e>a||o>i)||((o>e||e!==e)&&(e=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(e>=0?e:i,t)}intersectsBox(A){return this.intersectBox(A,Fe)!==null}intersectTriangle(A,t,e,i,s){let r=this.origin,o=this.direction,a=o.x,c=o.y,l=o.z,u=A.x-r.x,B=A.y-r.y,g=A.z-r.z,E=t.x-r.x,C=t.y-r.y,f=t.z-r.z,d=e.x-r.x,M=e.y-r.y,S=e.z-r.z,x=Math.abs(a),v=Math.abs(c),D=Math.abs(l),h,Q,U,I,R,H,T,G,V,j,k,$;if(x>=v&&x>=D?(U=a,H=u,V=E,$=d,a>=0?(h=c,Q=l,I=B,R=g,T=C,G=f,j=M,k=S):(h=l,Q=c,I=g,R=B,T=f,G=C,j=S,k=M)):v>=D?(U=c,H=B,V=C,$=M,c>=0?(h=l,Q=a,I=g,R=u,T=f,G=E,j=S,k=d):(h=a,Q=l,I=u,R=g,T=E,G=f,j=d,k=S)):(U=l,H=g,V=f,$=S,l>=0?(h=a,Q=c,I=u,R=B,T=E,G=C,j=d,k=M):(h=c,Q=a,I=B,R=u,T=C,G=E,j=M,k=d)),U===0)return null;let O=h/U,z=Q/U,iA=1/U,Z=I-O*H,RA=R-z*H,W=T-O*V,rA=G-z*V,pA=j-O*$,vA=k-z*$,uA=pA*rA-vA*W,wA=Z*vA-RA*pA,ut=W*RA-rA*Z;if(i){if(uA<0||wA<0||ut<0)return null}else if((uA<0||wA<0||ut<0)&&(uA>0||wA>0||ut>0))return null;let SA=uA+wA+ut;if(SA===0)return null;let KA=iA*(uA*H+wA*V+ut*$);return(SA>0?KA<0:KA>0)?null:this.at(KA/SA,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Ie{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fe,this.combine=tr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},ja=new et,tn=new ai,ts=new Le,$a=new b,es=new b,ns=new b,is=new b,Ac=new b,tc=new b,ec=new b,ss=new MA,rs=new MA,os=new MA,Co=new ct,as=new ct,nc=new b,cs=new b,ht=class extends Mt{constructor(A=new zt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this.count=A.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(A,t){return this.getVertexAttribute("position",A,t)}getVertexAttribute(A,t,e){let i=this.geometry,s=i.attributes[A],r=i.morphAttributes[A],o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){as.setScalar(0);for(let c=0,l=r.length;c<l;c++){let u=a[c];u!==0&&(Co.fromBufferAttribute(r[c],t),o?as.addScaledVector(Co,u):as.addScaledVector(Co.sub(e),u))}e.add(as)}return e}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,t){let e=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere),ts.applyMatrix4(s),tn.copy(A.ray).recast(A.near),!(ts.containsPoint(tn.origin)===!1&&(tn.intersectSphere(ts,$a)===null||tn.origin.distanceToSquared($a)>(A.far-A.near)**2))&&(ja.copy(s).invert(),tn.copy(A.ray).applyMatrix4(ja),!(e.boundingBox!==null&&tn.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,t,tn)))}_computeIntersections(A,t,e){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,B=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(r))for(let E=0,C=B.length;E<C;E++){let f=B[E],d=r[f.materialIndex],M=Math.max(f.start,g.start),S=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let x=M,v=S;x<v;x+=3){let D=o.getX(x),h=o.getX(x+1),Q=o.getX(x+2);i=ls(this,d,A,e,c,l,u,D,h,Q),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let E=Math.max(0,g.start),C=Math.min(o.count,g.start+g.count);for(let f=E,d=C;f<d;f+=3){let M=o.getX(f),S=o.getX(f+1),x=o.getX(f+2);i=ls(this,r,A,e,c,l,u,M,S,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let E=0,C=B.length;E<C;E++){let f=B[E],d=r[f.materialIndex],M=Math.max(f.start,g.start),S=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let x=M,v=S;x<v;x+=3){let D=x,h=x+1,Q=x+2;i=ls(this,d,A,e,c,l,u,D,h,Q),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=f.materialIndex,t.push(i))}}else{let E=Math.max(0,g.start),C=Math.min(a.count,g.start+g.count);for(let f=E,d=C;f<d;f+=3){let M=f,S=f+1,x=f+2;i=ls(this,r,A,e,c,l,u,M,S,x),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}}}};function uB(n,A,t,e,i,s,r,o){let a;if(A.side===xt?a=e.intersectTriangle(r,s,i,!0,o):a=e.intersectTriangle(i,s,r,A.side===We,o),a===null)return null;cs.copy(o),cs.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cs);return c<t.near||c>t.far?null:{distance:c,point:cs.clone(),object:n}}function ls(n,A,t,e,i,s,r,o,a,c){n.getVertexAttribute("position",o,es),n.getVertexAttribute("position",a,ns),n.getVertexAttribute("position",c,is);let l=uB(n,A,t,e,es,ns,is,nc);if(l){let u=new b;si.getBarycoord(nc,es,ns,is,u),i&&(n.getVertexAttribute("uv",o,ss),n.getVertexAttribute("uv",a,rs),n.getVertexAttribute("uv",c,os),l.uv=new MA().addScaledVector(ss,u.x).addScaledVector(rs,u.y).addScaledVector(os,u.z)),s&&(n.getVertexAttribute("uv1",o,ss),n.getVertexAttribute("uv1",a,rs),n.getVertexAttribute("uv1",c,os),l.uv1=new MA().addScaledVector(ss,u.x).addScaledVector(rs,u.y).addScaledVector(os,u.z)),r&&(n.getVertexAttribute("normal",o,Ac),n.getVertexAttribute("normal",a,tc),n.getVertexAttribute("normal",c,ec),l.normal=new b().addScaledVector(Ac,u.x).addScaledVector(tc,u.y).addScaledVector(ec,u.z),l.normal.dot(e.direction)>0&&l.normal.multiplyScalar(-1));let B={a:o,b:a,c,normal:new b,materialIndex:0};si.getNormal(es,ns,is,B.normal),l.face=B,l.barycoord=u}return l}var ci=class extends Nt{constructor(A=null,t=1,e=1,i,s,r,o,a,c=dt,l=dt,u,B){super(null,r,o,a,c,l,i,s,u,B),this.isDataTexture=!0,this.image={data:A,width:t,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends Rt{constructor(A,t,e,i=1){super(A,t,e),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Qn=new et,ic=new et,Bs=[],sc=new Ee,gB=new et,Zn=new ht,qn=new Le,sn=class extends ht{constructor(A,t,e){super(A,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(e*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=e,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<e;i++)this.setMatrixAt(i,gB)}computeBoundingBox(){let A=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ee),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,Qn),sc.copy(A.boundingBox).applyMatrix4(Qn),this.boundingBox.union(sc)}computeBoundingSphere(){let A=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Le),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let e=0;e<t;e++)this.getMatrixAt(e,Qn),qn.copy(A.boundingSphere).applyMatrix4(Qn),this.boundingSphere.union(qn)}copy(A,t){return super.copy(A,t),this.instanceMatrix.copy(A.instanceMatrix),this.morphTexture=A.morphTexture!==null?A.morphTexture.clone():null,this.instanceColor=A.instanceColor!==null?A.instanceColor.clone():null,this.count=A.count,this.boundingBox=A.boundingBox!==null?A.boundingBox.clone():null,this.boundingSphere=A.boundingSphere!==null?A.boundingSphere.clone():null,this}getColorAt(A,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,t){return t.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,t){let e=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e.length+1,r=A*s+1;for(let o=0;o<e.length;o++)e[o]=i[r+o]}raycast(A,t){let e=this.matrixWorld,i=this.count;if(Zn.geometry=this.geometry,Zn.material=this.material,Zn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qn.copy(this.boundingSphere),qn.applyMatrix4(e),A.ray.intersectsSphere(qn)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Qn),ic.multiplyMatrices(e,Qn),Zn.matrixWorld=ic,Zn.raycast(A,Bs);for(let r=0,o=Bs.length;r<o;r++){let a=Bs[r];a.instanceId=s,a.object=this,t.push(a)}Bs.length=0}}setColorAt(A,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,t){return t.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,t){let e=t.morphTargetInfluences,i=e.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(i*this.count),i,this.count,rr,Wt));let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<e.length;c++)r+=e[c];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*A;return s[a]=o,s.set(e,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},en=new Le,dB=new MA(.5,.5),hs=new b,Ge=class{constructor(A=new ie,t=new ie,e=new ie,i=new ie,s=new ie,r=new ie){this.planes=[A,t,e,i,s,r]}set(A,t,e,i,s,r){let o=this.planes;return o[0].copy(A),o[1].copy(t),o[2].copy(e),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(A){let t=this.planes;for(let e=0;e<6;e++)t[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,t=Kt,e=!1){let i=this.planes,s=A.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],B=s[6],g=s[7],E=s[8],C=s[9],f=s[10],d=s[11],M=s[12],S=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-r,g-l,d-E,v-M).normalize(),i[1].setComponents(c+r,g+l,d+E,v+M).normalize(),i[2].setComponents(c+o,g+u,d+C,v+S).normalize(),i[3].setComponents(c-o,g-u,d-C,v-S).normalize(),e)i[4].setComponents(a,B,f,x).normalize(),i[5].setComponents(c-a,g-B,d-f,v-x).normalize();else if(i[4].setComponents(c-a,g-B,d-f,v-x).normalize(),t===Kt)i[5].setComponents(c+a,g+B,d+f,v+x).normalize();else if(t===Sn)i[5].setComponents(a,B,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),en.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),en.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(en)}intersectsSprite(A){en.center.set(0,0,0);let t=dB.distanceTo(A.center);return en.radius=.7071067811865476+t,en.applyMatrix4(A.matrixWorld),this.intersectsSphere(en)}intersectsSphere(A){let t=this.planes,e=A.center,i=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<i)return!1;return!0}intersectsBox(A){let t=this.planes;for(let e=0;e<6;e++){let i=t[e];if(hs.x=i.normal.x>0?A.max.x:A.min.x,hs.y=i.normal.y>0?A.max.y:A.min.y,hs.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(hs)<0)return!1}return!0}containsPoint(A){let t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new et,Ts=class n{constructor(){this.coordinateSystem=Kt,this._frustums=[],this._count=0}setFromArrayCamera(A){let t=A.cameras,e=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];rc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),e[i]===void 0&&(e[i]=new Ge),e[i].setFromProjectionMatrix(rc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsObject(A))return!0;return!1}intersectsSprite(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSprite(A))return!0;return!1}intersectsSphere(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsSphere(A))return!0;return!1}intersectsBox(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].intersectsBox(A))return!0;return!1}containsPoint(A){let t=this._frustums;for(let e=0;e<this._count;e++)if(t[e].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;let t=this._frustums,e=A._frustums;for(let i=0;i<A._count;i++)t[i]===void 0&&(t[i]=new Ge),t[i].copy(e[i]);return this._count=A._count,this}clone(){return new n().copy(this)}};var Bi=class extends Nt{constructor(A=[],t=Te,e,i,s,r,o,a,c,l){super(A,t,e,i,s,r,o,a,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},hi=class extends Nt{constructor(A,t,e,i,s,r,o,a,c){super(A,t,e,i,s,r,o,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ye=class extends Nt{constructor(A,t,e=se,i,s,r,o=dt,a=dt,c,l=ue,u=1){if(l!==ue&&l!==Ce)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let B={width:A,height:t,depth:u};super(B,i,s,r,o,a,l,e,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new yn(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let t=super.toJSON(A);return t.compareFunction=this.compareFunction,t}},ui=class extends ye{constructor(A,t=se,e=Te,i,s,r=dt,o=dt,a,c=ue){let l={width:A,height:A,depth:1},u=[l,l,l,l,l,l];super(A,A,t,e,i,s,r,o,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},gi=class extends Nt{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},ke=class n extends zt{constructor(A=1,t=1,e=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:e,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],c=[],l=[],u=[],B=0,g=0;E("z","y","x",-1,-1,e,t,A,r,s,0),E("z","y","x",1,-1,e,t,-A,r,s,1),E("x","z","y",1,1,A,e,t,i,r,2),E("x","z","y",1,-1,A,e,-t,i,r,3),E("x","y","z",1,-1,A,t,e,i,s,4),E("x","y","z",-1,-1,A,t,-e,i,s,5),this.setIndex(a),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(u,2));function E(C,f,d,M,S,x,v,D,h,Q,U){let I=x/h,R=v/Q,H=x/2,T=v/2,G=D/2,V=h+1,j=Q+1,k=0,$=0,O=new b;for(let z=0;z<j;z++){let iA=z*R-T;for(let Z=0;Z<V;Z++){let RA=Z*I-H;O[C]=RA*M,O[f]=iA*S,O[d]=G,c.push(O.x,O.y,O.z),O[C]=0,O[f]=0,O[d]=D>0?1:-1,l.push(O.x,O.y,O.z),u.push(Z/h),u.push(1-z/Q),k+=1}}for(let z=0;z<Q;z++)for(let iA=0;iA<h;iA++){let Z=B+iA+V*z,RA=B+iA+V*(z+1),W=B+(iA+1)+V*(z+1),rA=B+(iA+1)+V*z;a.push(Z,RA,rA),a.push(RA,W,rA),$+=6}o.addGroup(g,$,U),g+=$,B+=k}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};var Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){TA("Curve: .getPoint() not implemented.")}getPointAt(A,t){let e=this.getUtoTmapping(A);return this.getPoint(e,t)}getPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return t}getSpacedPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPointAt(e/A));return t}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],e,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=A;r++)e=this.getPoint(r/A),s+=e.distanceTo(i),t.push(s),i=e;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t=null){let e=this.getLengths(),i=0,s=e.length,r;t?r=t:r=A*e[s-1];let o=0,a=s-1,c;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),c=e[i]-r,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,e[i]===r)return i/(s-1);let l=e[i],B=e[i+1]-l,g=(r-l)/B;return(i+g)/(s-1)}getTangent(A,t){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new MA:new b);return a.copy(o).sub(r).normalize(),a}getTangentAt(A,t){let e=this.getUtoTmapping(A);return this.getTangent(e,t)}computeFrenetFrames(A,t=!1){let e=new b,i=[],s=[],r=[],o=new b,a=new et;for(let g=0;g<=A;g++){let E=g/A;i[g]=this.getTangentAt(E,new b)}s[0]=new b,r[0]=new b;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),u=Math.abs(i[0].y),B=Math.abs(i[0].z);l<=c&&(c=l,e.set(1,0,0)),u<=c&&(c=u,e.set(0,1,0)),B<=c&&e.set(0,0,1),o.crossVectors(i[0],e).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let g=1;g<=A;g++){if(s[g]=s[g-1].clone(),r[g]=r[g-1].clone(),o.crossVectors(i[g-1],i[g]),o.length()>Number.EPSILON){o.normalize();let E=Math.acos(zA(i[g-1].dot(i[g]),-1,1));s[g].applyMatrix4(a.makeRotationAxis(o,E))}r[g].crossVectors(i[g],s[g])}if(t===!0){let g=Math.acos(zA(s[0].dot(s[A]),-1,1));g/=A,i[0].dot(o.crossVectors(s[0],s[A]))>0&&(g=-g);for(let E=1;E<=A;E++)s[E].applyMatrix4(a.makeRotationAxis(i[E],g*E)),r[E].crossVectors(i[E],s[E])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}},di=class extends Zt{constructor(A=0,t=0,e=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=t,this.xRadius=e,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(A,t=new MA){let e=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+A*s,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),B=a-this.aX,g=c-this.aY;a=B*l-g*u+this.aX,c=B*u+g*l+this.aY}return e.set(a,c)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},bs=class extends di{constructor(A,t,e,i,s,r){super(A,t,e,e,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function oa(){let n=0,A=0,t=0,e=0;function i(s,r,o,a){n=s,A=o,t=-3*s+3*r-2*o-a,e=2*s-2*r+o+a}return{initCatmullRom:function(s,r,o,a,c){i(r,o,c*(o-s),c*(a-r))},initNonuniformCatmullRom:function(s,r,o,a,c,l,u){let B=(r-s)/c-(o-s)/(c+l)+(o-r)/l,g=(o-r)/l-(a-r)/(l+u)+(a-o)/u;B*=l,g*=l,i(r,o,B,g)},calc:function(s){let r=s*s,o=r*s;return n+A*s+t*r+e*o}}}var oc=new b,ac=new b,Qo=new oa,mo=new oa,Do=new oa,Un=class extends Zt{constructor(A=[],t=!1,e="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=e,this.tension=i}getPoint(A,t=new b){let e=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*A,o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:a===0&&o===s-1&&(o=s-2,a=1);let c,l;this.closed||o>0?c=i[(o-1)%s]:(ac.subVectors(i[0],i[1]).add(i[0]),c=ac);let u=i[o%s],B=i[(o+1)%s];if(this.closed||o+2<s?l=i[(o+2)%s]:(oc.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=oc),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,E=Math.pow(c.distanceToSquared(u),g),C=Math.pow(u.distanceToSquared(B),g),f=Math.pow(B.distanceToSquared(l),g);C<1e-4&&(C=1),E<1e-4&&(E=C),f<1e-4&&(f=C),Qo.initNonuniformCatmullRom(c.x,u.x,B.x,l.x,E,C,f),mo.initNonuniformCatmullRom(c.y,u.y,B.y,l.y,E,C,f),Do.initNonuniformCatmullRom(c.z,u.z,B.z,l.z,E,C,f)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(c.x,u.x,B.x,l.x,this.tension),mo.initCatmullRom(c.y,u.y,B.y,l.y,this.tension),Do.initCatmullRom(c.z,u.z,B.z,l.z,this.tension));return e.set(Qo.calc(a),mo.calc(a),Do.calc(a)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new b().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function cc(n,A,t,e,i){let s=(e-A)*.5,r=(i-t)*.5,o=n*n,a=n*o;return(2*t-2*e+s+r)*a+(-3*t+3*e-2*s-r)*o+s*n+t}function fB(n,A){let t=1-n;return t*t*A}function EB(n,A){return 2*(1-n)*n*A}function pB(n,A){return n*n*A}function jn(n,A,t,e){return fB(n,A)+EB(n,t)+pB(n,e)}function wB(n,A){let t=1-n;return t*t*t*A}function CB(n,A){let t=1-n;return 3*t*t*n*A}function QB(n,A){return 3*(1-n)*n*n*A}function mB(n,A){return n*n*n*A}function $n(n,A,t,e,i){return wB(n,A)+CB(n,t)+QB(n,e)+mB(n,i)}var Us=class extends Zt{constructor(A=new MA,t=new MA,e=new MA,i=new MA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new MA){let e=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return e.set($n(A,i.x,s.x,r.x,o.x),$n(A,i.y,s.y,r.y,o.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Rs=class extends Zt{constructor(A=new b,t=new b,e=new b,i=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=t,this.v2=e,this.v3=i}getPoint(A,t=new b){let e=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return e.set($n(A,i.x,s.x,r.x,o.x),$n(A,i.y,s.y,r.y,o.y),$n(A,i.z,s.z,r.z,o.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ps=class extends Zt{constructor(A=new MA,t=new MA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=t}getPoint(A,t=new MA){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new MA){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Ns=class extends Zt{constructor(A=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=t}getPoint(A,t=new b){let e=t;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,t){return this.getPoint(A,t)}getTangent(A,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,t){return this.getTangent(A,t)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Os=class extends Zt{constructor(A=new MA,t=new MA,e=new MA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new MA){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(jn(A,i.x,s.x,r.x),jn(A,i.y,s.y,r.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},fi=class extends Zt{constructor(A=new b,t=new b,e=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=t,this.v2=e}getPoint(A,t=new b){let e=t,i=this.v0,s=this.v1,r=this.v2;return e.set(jn(A,i.x,s.x,r.x),jn(A,i.y,s.y,r.y),jn(A,i.z,s.z,r.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Ls=class extends Zt{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,t=new MA){let e=t,i=this.points,s=(i.length-1)*A,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],c=i[r],l=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return e.set(cc(o,a.x,c.x,l.x,u.x),cc(o,a.y,c.y,l.y,u.y)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new MA().fromArray(i))}return this}},DB=Object.freeze({__proto__:null,ArcCurve:bs,CatmullRomCurve3:Un,CubicBezierCurve:Us,CubicBezierCurve3:Rs,EllipseCurve:di,LineCurve:Ps,LineCurve3:Ns,QuadraticBezierCurve:Os,QuadraticBezierCurve3:fi,SplineCurve:Ls});var Ei=class n extends zt{constructor(A=1,t=1,e=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:e,heightSegments:i};let s=A/2,r=t/2,o=Math.floor(e),a=Math.floor(i),c=o+1,l=a+1,u=A/o,B=t/a,g=[],E=[],C=[],f=[];for(let d=0;d<l;d++){let M=d*B-r;for(let S=0;S<c;S++){let x=S*u-s;E.push(x,-M,0),C.push(0,0,1),f.push(S/o),f.push(1-d/a)}}for(let d=0;d<a;d++)for(let M=0;M<o;M++){let S=M+c*d,x=M+c*(d+1),v=M+1+c*(d+1),D=M+1+c*d;g.push(S,x,D),g.push(x,v,D)}this.setIndex(g),this.setAttribute("position",new Dt(E,3)),this.setAttribute("normal",new Dt(C,3)),this.setAttribute("uv",new Dt(f,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}};var pi=class n extends zt{constructor(A=1,t=32,e=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:t,heightSegments:e,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),e=Math.max(2,Math.floor(e));let a=Math.min(r+o,Math.PI),c=0,l=[],u=new b,B=new b,g=[],E=[],C=[],f=[];for(let d=0;d<=e;d++){let M=[],S=d/e,x=r+S*o,v=A*Math.cos(x),D=Math.sqrt(A*A-v*v),h=0;d===0&&r===0?h=.5/t:d===e&&a===Math.PI&&(h=-.5/t);for(let Q=0;Q<=t;Q++){let U=Q/t,I=i+U*s;u.x=-D*Math.cos(I),u.y=v,u.z=D*Math.sin(I),E.push(u.x,u.y,u.z),B.copy(u).normalize(),C.push(B.x,B.y,B.z),f.push(U+h,1-S),M.push(c++)}l.push(M)}for(let d=0;d<e;d++)for(let M=0;M<t;M++){let S=l[d][M+1],x=l[d][M],v=l[d+1][M],D=l[d+1][M+1];(d!==0||r>0)&&g.push(S,x,D),(d!==e-1||a<Math.PI)&&g.push(x,v,D)}this.setIndex(g),this.setAttribute("position",new Dt(E,3)),this.setAttribute("normal",new Dt(C,3)),this.setAttribute("uv",new Dt(f,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var wi=class n extends zt{constructor(A=new fi(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,e=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:A,tubularSegments:t,radius:e,radialSegments:i,closed:s};let r=A.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new b,a=new b,c=new MA,l=new b,u=[],B=[],g=[],E=[];C(),this.setIndex(E),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(B,3)),this.setAttribute("uv",new Dt(g,2));function C(){for(let S=0;S<t;S++)f(S);f(s===!1?t:0),M(),d()}function f(S){l=A.getPointAt(S/t,l);let x=r.normals[S],v=r.binormals[S];for(let D=0;D<=i;D++){let h=D/i*Math.PI*2,Q=Math.sin(h),U=-Math.cos(h);a.x=U*x.x+Q*v.x,a.y=U*x.y+Q*v.y,a.z=U*x.z+Q*v.z,a.normalize(),B.push(a.x,a.y,a.z),o.x=l.x+e*a.x,o.y=l.y+e*a.y,o.z=l.z+e*a.z,u.push(o.x,o.y,o.z)}}function d(){for(let S=1;S<=t;S++)for(let x=1;x<=i;x++){let v=(i+1)*(S-1)+(x-1),D=(i+1)*S+(x-1),h=(i+1)*S+x,Q=(i+1)*(S-1)+x;E.push(v,D,Q),E.push(D,h,Q)}}function M(){for(let S=0;S<=t;S++)for(let x=0;x<=i;x++)c.x=S/t,c.y=x/i,g.push(c.x,c.y)}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this.tangents=A.tangents,this.normals=A.normals,this.binormals=A.binormals,this}toJSON(){let A=super.toJSON();return A.path=this.parameters.path.toJSON(),A}static fromJSON(A){return new n(new DB[A.path.type]().fromJSON(A.path),A.tubularSegments,A.radius,A.radialSegments,A.closed)}};function ln(n){let A={};for(let t in n){A[t]={};for(let e in n[t]){let i=n[t][e];if(lc(i))i.isRenderTargetTexture?(TA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][e]=null):A[t][e]=i.clone();else if(Array.isArray(i))if(lc(i[0])){let s=[];for(let r=0,o=i.length;r<o;r++)s[r]=i[r].clone();A[t][e]=s}else A[t][e]=i.slice();else A[t][e]=i}}return A}function _t(n){let A={};for(let t=0;t<n.length;t++){let e=ln(n[t]);for(let i in e)A[i]=e[i]}return A}function lc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function MB(n){let A=[];for(let t=0;t<n.length;t++)A.push(n[t].clone());return A}function aa(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:JA.workingColorSpace}var nl={clone:ln,merge:_t},xB=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vB=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends Ie{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xB,this.fragmentShader=vB,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=ln(A.uniforms),this.uniformsGroups=MB(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.linewidth=A.linewidth,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let e={};for(let i in this.extensions)this.extensions[i]===!0&&(e[i]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}fromJSON(A,t){if(super.fromJSON(A,t),A.uniforms!==void 0)for(let e in A.uniforms){let i=A.uniforms[e];switch(this.uniforms[e]={},i.type){case"t":this.uniforms[e].value=t[i.value]||null;break;case"c":this.uniforms[e].value=new bA().setHex(i.value);break;case"v2":this.uniforms[e].value=new MA().fromArray(i.value);break;case"v3":this.uniforms[e].value=new b().fromArray(i.value);break;case"v4":this.uniforms[e].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[e].value=new OA().fromArray(i.value);break;case"m4":this.uniforms[e].value=new et().fromArray(i.value);break;default:this.uniforms[e].value=i.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let e in A.extensions)this.extensions[e]=A.extensions[e];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},Gs=class extends pe{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends Ie{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oi,this.normalScale=new MA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},He=class extends _e{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new MA(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(A){this._diffuseRoughness>0!=A>0&&this.version++,this._diffuseRoughness=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get reflectivity(){return zA(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(A){this.ior=(1+.4*A)/(1-.4*A)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(A){this._retroreflectivity>0!=A>0&&this.version++,this._retroreflectivity=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}get iridescenceThicknessRange(){return Xt('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(A){Xt('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=A[0],this.iridescenceThicknessMaximum=A[1]}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.diffuseRoughness=A.diffuseRoughness,this.diffuseRoughnessMap=A.diffuseRoughnessMap,this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum,this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.retroreflectivity=A.retroreflectivity,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var Ci=class extends Ie{constructor(A){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oi,this.normalScale=new MA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fe,this.combine=tr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},ks=class extends Ie{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Hs=class extends Ie{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function mn(n,A){return!n||n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function us(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ye=class{constructor(A,t,e,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(e),this.sampleValues=t,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let t=this.parameterPositions,e=this._cachedIndex,i=t[e],s=t[e-1];e:{A:{let r;t:{n:if(!(A<i)){for(let o=e+2;;){if(i===void 0){if(A<s)break n;return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===o)break;if(s=i,i=t[++e],A<i)break A}r=t.length;break t}if(!(A>=s)){let o=t[1];A<o&&(e=2,s=o);for(let a=e-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===a)break;if(i=s,s=t[--e-1],A>=s)break A}r=e,e=0;break t}break e}for(;e<r;){let o=e+r>>>1;A<t[o]?r=o:e=o+1}if(i=t[e],s=t[e-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,s,i)}return this.interpolate_(e,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let t=this.resultBuffer,e=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)t[r]=e[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ys=class extends Ye{constructor(A,t,e,i){super(A,t,e,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vo,endingEnd:vo}}intervalChanged_(A,t,e){let i=this.parameterPositions,s=A-2,r=A+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Fo:s=A,o=2*t-e;break;case So:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=A,o=e}if(a===void 0)switch(this.getSettings_().endingEnd){case Fo:r=A,a=2*e-t;break;case So:r=1,a=e+i[1]-i[0];break;default:r=A-1,a=t}let c=(e-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(a-e),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=A*o,c=a-o,l=this._offsetPrev,u=this._offsetNext,B=this._weightPrev,g=this._weightNext,E=(e-t)/(i-t),C=E*E,f=C*E,d=-B*f+2*B*C-B*E,M=(1+B)*f+(-1.5-2*B)*C+(-.5+B)*E+1,S=(-1-g)*f+(1.5+g)*C+.5*E,x=g*f-g*C;for(let v=0;v!==o;++v)s[v]=d*r[l+v]+M*r[c+v]+S*r[a+v]+x*r[u+v];return s}},zs=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=A*o,c=a-o,l=(e-t)/(i-t),u=1-l;for(let B=0;B!==o;++B)s[B]=r[c+B]*u+r[a+B]*l;return s}},Vs=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A){return this.copySampleValue_(A-1)}},Ws=class extends Ye{interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=A*o,c=a-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let E=(e-t)/(i-t),C=1-E;for(let f=0;f!==o;++f)s[f]=r[c+f]*C+r[a+f]*E;return s}let B=o*2,g=A-1;for(let E=0;E!==o;++E){let C=r[c+E],f=r[a+E],d=g*B+E*2,M=u[d],S=u[d+1],x=A*B+E*2,v=l[x],D=l[x+1],h=SB(e,t,M,v,i);s[E]=il(h,C,S,D,f)}return s}};function il(n,A,t,e,i){let s=1-n;return s*s*s*A+3*s*s*n*t+3*s*n*n*e+n*n*n*i}function FB(n,A,t,e,i){let s=1-n;return 3*s*s*(t-A)+6*s*n*(e-t)+3*n*n*(i-e)}function SB(n,A,t,e,i){let s=(n-A)/(i-A);for(let r=0;r<8;r++){let o=il(s,A,t,e,i)-n;if(Math.abs(o)<1e-10)break;let a=FB(s,A,t,e,i);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-o/a))}return s}var Vt=class{constructor(A,t,e,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=mn(t,this.TimeBufferType),this.values=mn(e,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let t=A.constructor,e;if(t.toJSON!==this.toJSON)e=t.toJSON(A);else{e={name:A.name,times:mn(A.times,Array),values:mn(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(e.interpolation=i),us(A.settings)&&(e.settings={inTangents:mn(A.settings.inTangents,Array),outTangents:mn(A.settings.outTangents,Array)})}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new Vs(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new zs(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new Ys(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let t=new Ws(this.times,this.values,this.getValueSize(),A);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(A){let t;switch(A){case Ai:t=this.InterpolantFactoryMethodDiscrete;break;case Fs:t=this.InterpolantFactoryMethodLinear;break;case Es:t=this.InterpolantFactoryMethodSmooth;break;case xo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return TA("KeyframeTrack:",e),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ai;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return Es;case this.InterpolantFactoryMethodBezier:return xo}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]+=A;us(this.settings)&&(Bc(this.settings.inTangents,A),Bc(this.settings.outTangents,A))}return this}scale(A){if(A!==1){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]*=A;us(this.settings)&&(hc(this.settings.inTangents,A),hc(this.settings.outTangents,A))}return this}trim(A,t){let e=this.times,i=e.length,s=0,r=i-1;for(;s!==i&&e[s]<A;)++s;for(;r!==-1&&e[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=e.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let A=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yA("KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,i=this.values,s=e.length;s===0&&(yA("KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let o=0;o!==s;o++){let a=e[o];if(typeof a=="number"&&isNaN(a)){yA("KeyframeTrack: Time is not a valid number.",this,o,a),A=!1;break}if(r!==null&&r>a){yA("KeyframeTrack: Out of order keys.",this,o,a,r),A=!1;break}r=a}if(i!==void 0&&Wl(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){yA("KeyframeTrack: Value is not a valid number.",this,o,c),A=!1;break}}return A}optimize(){let A=this.times.slice(),t=this.values.slice(),e=this.getValueSize(),i=this.getInterpolation()===Es,s=A.length-1,r=1;for(let o=1;o<s;++o){let a=!1,c=A[o],l=A[o+1];if(c!==l&&(o!==1||c!==A[0]))if(i)a=!0;else{let u=o*e,B=u-e,g=u+e;for(let E=0;E!==e;++E){let C=t[u+E];if(C!==t[B+E]||C!==t[g+E]){a=!0;break}}}if(a){if(o!==r){A[r]=A[o];let u=o*e,B=r*e;for(let g=0;g!==e;++g)t[B+g]=t[u+g]}++r}}if(s>0){A[r]=A[s];for(let o=s*e,a=r*e,c=0;c!==e;++c)t[a+c]=t[o+c];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=t.slice(0,r*e)):(this.times=A,this.values=t),this}clone(){let A=this.times.slice(),t=this.values.slice(),e=this.constructor,i=new e(this.name,A,t);return i.createInterpolant=this.createInterpolant,us(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Bc(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]+=A}function hc(n,A){for(let t=0,e=n.length;t!==e;t+=2)n[t]*=A}Vt.prototype.ValueTypeName="";Vt.prototype.TimeBufferType=Float32Array;Vt.prototype.ValueBufferType=Float32Array;Vt.prototype.DefaultInterpolation=Fs;var ze=class extends Vt{constructor(A,t,e){super(A,t,e)}};ze.prototype.ValueTypeName="bool";ze.prototype.ValueBufferType=Array;ze.prototype.DefaultInterpolation=Ai;ze.prototype.InterpolantFactoryMethodLinear=void 0;ze.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Vt{constructor(A,t,e,i){super(A,t,e,i)}};Js.prototype.ValueTypeName="color";var Ks=class extends Vt{constructor(A,t,e,i){super(A,t,e,i)}};Ks.prototype.ValueTypeName="number";var Xs=class extends Ye{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(e-t)/(i-t),c=A*o;for(let l=c+o;c!==l;c+=4)de.slerpFlat(s,0,r,c-o,r,c,a);return s}},Qi=class extends Vt{constructor(A,t,e,i){super(A,t,e,i)}InterpolantFactoryMethodLinear(A){return new Xs(this.times,this.values,this.getValueSize(),A)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ve=class extends Vt{constructor(A,t,e){super(A,t,e)}};Ve.prototype.ValueTypeName="string";Ve.prototype.ValueBufferType=Array;Ve.prototype.DefaultInterpolation=Ai;Ve.prototype.InterpolantFactoryMethodLinear=void 0;Ve.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends Vt{constructor(A,t,e,i){super(A,t,e,i)}};Zs.prototype.ValueTypeName="vector";var qs=class{constructor(A,t,e){let i=this,s=!1,r=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=e,this._abortController=null,this.itemStart=function(l){o++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,B=c.length;u<B;u+=2){let g=c[u],E=c[u+1];if(g.global&&(g.lastIndex=0),g.test(l))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sl=new qs,js=class{constructor(A){this.manager=A!==void 0?A:sl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,t){let e=this;return new Promise(function(i,s){e.load(A,i,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}setPriority(A){return this.priority=A,this}setCache(A){return this.cache=A,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi=class extends Mt{static registerNode(A){this.prototype._lightNode=A}constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bA(A),this.intensity=t}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Mo=new et,uc=new b,gc=new b,Di=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new MA(512,512),this.mapType=Gt,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ge,this._frameExtents=new MA(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){let t=this.camera;uc.setFromMatrixPosition(A.matrixWorld),t.position.copy(uc),gc.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(gc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(A,t,e,i){Mo.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),e.setFromProjectionMatrix(Mo,A.coordinateSystem,A.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,c=i?i.y/s.y:0;A.coordinateSystem===Sn||A.reversedDepth?t.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mo)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this.filterNode=A.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.autoUpdate=this.autoUpdate,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},gs=new b,ds=new de,le=new b,Mi=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(gs,ds,le),le.x===1&&le.y===1&&le.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gs,ds,le.set(1,1,1)).invert()}updateWorldMatrix(A,t,e=!1){let i=super.updateWorldMatrix(A,t,e);return this.matrixWorld.decompose(gs,ds,le),le.x===1&&le.y===1&&le.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gs,ds,le.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Oe=new b,dc=new MA,fc=new MA,yt=class extends Mi{constructor(A=50,t=1,e=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let t=.5*this.getFilmHeight()/A;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,e){Oe.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oe.x,Oe.y).multiplyScalar(-A/Oe.z),Oe.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oe.x,Oe.y).multiplyScalar(-A/Oe.z)}getViewSize(A,t){return this.getViewBounds(A,dc,fc),t.subVectors(fc,dc)}setViewOffset(A,t,e,i,s,r){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,t=A*Math.tan(qr*.5*this.fov)/this.zoom,e=2*t,i=this.aspect*e,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let a=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/a,t-=r.offsetY*e/c,i*=r.width/a,e*=r.height/c}let o=this.filmOffset;o!==0&&(s+=A*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-e,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Io=class extends Di{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0}},xi=class extends mi{constructor(A,t,e=0,i=2){super(A,t),this.isPointLight=!0,this.type="PointLight",this.distance=e,this.decay=i,this.shadow=new Io}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(A,t){return super.copy(A,t),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}toJSON(A){let t=super.toJSON(A);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vi=class extends Mi{constructor(A=-1,t=1,e=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=e,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,e,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=e-A,r=e+A,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yo=class extends Di{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends mi{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new yo}dispose(){super.dispose(),this.shadow.dispose()}copy(A,t){return super.copy(A,t),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let t=super.toJSON(A);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dn=-90,Mn=1,Rn=class extends Mt{constructor(A,t,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yt(Dn,Mn,A,t);i.layers=this.layers,this.add(i);let s=new yt(Dn,Mn,A,t);s.layers=this.layers,this.add(s);let r=new yt(Dn,Mn,A,t);r.layers=this.layers,this.add(r);let o=new yt(Dn,Mn,A,t);o.layers=this.layers,this.add(o);let a=new yt(Dn,Mn,A,t);a.layers=this.layers,this.add(a);let c=new yt(Dn,Mn,A,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let A=this.coordinateSystem,t=this.children.concat(),[e,i,s,r,o,a]=t;for(let c of t)this.remove(c);if(A===Kt)e.up.set(0,1,0),e.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(A===Sn)e.up.set(0,-1,0),e.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let c of t)this.add(c),c.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,a,c,l]=this.children,u=A.getRenderTarget(),B=A.getActiveCubeFace(),g=A.getActiveMipmapLevel(),E=A.xr.enabled;A.xr.enabled=!1;let C=e.texture.mipmapsAutoUpdate;e.texture.mipmapsAutoUpdate=!1;let f=!1;A.isWebGLRenderer===!0?f=A.state.buffers.depth.getReversed():f=A.reversedDepthBuffer,A.setRenderTarget(e,0,i),f&&A.autoClear===!1&&A.clearDepth(),A.render(t,s),A.setRenderTarget(e,1,i),f&&A.autoClear===!1&&A.clearDepth(),A.render(t,r),A.setRenderTarget(e,2,i),f&&A.autoClear===!1&&A.clearDepth(),A.render(t,o),A.setRenderTarget(e,3,i),f&&A.autoClear===!1&&A.clearDepth(),A.render(t,a),A.setRenderTarget(e,4,i),f&&A.autoClear===!1&&A.clearDepth(),A.render(t,c),e.texture.mipmapsAutoUpdate=C,A.setRenderTarget(e,5,i),f&&A.autoClear===!1&&A.clearDepth(),A.render(t,l),A.setRenderTarget(u,B,g),A.xr.enabled=E,e.texture.needsPMREMUpdate=!0}},$s=class extends yt{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}};var ca="\\[\\]\\.:\\/",IB=new RegExp("["+ca+"]","g"),la="[^"+ca+"]",yB="[^"+ca.replace("\\.","")+"]",_B=/((?:WC+[\/:])*)/.source.replace("WC",la),TB=/(WCOD+)?/.source.replace("WCOD",yB),bB=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",la),UB=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",la),RB=new RegExp("^"+_B+TB+bB+UB+"$"),PB=["material","materials","bones","map"],fs=["__proto__","constructor","prototype"],_o=class{constructor(A,t,e){let i=e||Bt.parseTrackName(t);this._targetGroup=A,this._bindings=A.subscribe_(t,i)}getValue(A,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(A,t)}setValue(A,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].setValue(A,t)}bind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].bind()}unbind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].unbind()}},Bt=class n{constructor(A,t,e){this.path=t,this.parsedPath=e||n.parseTrackName(t),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,t,e){return A&&A.isAnimationObjectGroup?new n.Composite(A,t,e):new n(A,t,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(IB,"")}static parseTrackName(A){let t=RB.exec(A);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=e.nodeName&&e.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=e.nodeName.substring(i+1);PB.indexOf(s)!==-1&&(e.nodeName=e.nodeName.substring(0,i),e.objectName=s)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,t){if(t===void 0||t===""||t==="."||t===-1||t===A.name||t===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(t);if(e!==void 0)return e}if(A.children){let e=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=e(o.children);if(a)return a}return null},i=e(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,t){A[t]=this.targetObject[this.propertyName]}_getValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)A[t++]=e[i]}_getValue_arrayElement(A,t){A[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,t){this.resolvedProperty.toArray(A,t)}_setValue_direct(A,t){this.targetObject[this.propertyName]=A[t]}_setValue_direct_setNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++]}_setValue_array_setNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,t){this.resolvedProperty[this.propertyIndex]=A[t]}_setValue_arrayElement_setNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,t){this.resolvedProperty.fromArray(A,t)}_setValue_fromArray_setNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,t){this.bind(),this.getValue(A,t)}_setValue_unbound(A,t){this.bind(),this.setValue(A,t)}bind(){let A=this.node,t=this.parsedPath,e=t.objectName,i=t.propertyName,s=t.propertyIndex;if(A||(A=n.findNode(this.rootNode,t.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){TA("PropertyBinding: No target node found for track: "+this.path+".");return}if(fs.includes(e)||fs.includes(t.objectIndex)||fs.includes(i)||fs.includes(s)){yA("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(e){let c=t.objectIndex;switch(e){case"materials":if(!A.material){yA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){yA("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){yA("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let l=0;l<A.length;l++)if(A[l].name===c){c=l;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){yA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){yA("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){yA("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(c!==void 0){if(A[c]===void 0){yA("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[c]}}let r=A[i];if(r===void 0){let c=t.nodeName;yA("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",A);return}let o=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?o=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){yA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){yA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}if(r[s]===void 0){yA("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",A);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=_o;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var If=new Float32Array(1);var Ec=new et,Si=class{constructor(A,t,e=0,i=1/0){this.ray=new ai(A,t),this.near=e,this.far=i,this.camera=null,this.layers=new _n,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yA("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return Ec.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ec),this}intersectObject(A,t=!0,e=[]){return To(A,this,e,t),e.sort(pc),e}intersectObjects(A,t=!0,e=[]){for(let i=0,s=A.length;i<s;i++)To(A[i],this,e,t);return e.sort(pc),e}};function pc(n,A){return n.distance-A.distance}function To(n,A,t,e){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,t)===!1&&(i=!1),i===!0&&e===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)To(s[r],A,t,!0)}}var fa=class fa{constructor(A,t,e,i){this.elements=[1,0,0,1],A!==void 0&&this.set(A,t,e,i)}identity(){return this.set(1,0,0,1),this}fromArray(A,t=0){for(let e=0;e<4;e++)this.elements[e]=A[e+t];return this}set(A,t,e,i){let s=this.elements;return s[0]=A,s[2]=t,s[1]=e,s[3]=i,this}};fa.prototype.isMatrix2=!0;var bo=fa;function Ba(n,A,t,e){let i=NB(e);switch(t){case $o:return n*A;case rr:return n*A/i.components*i.byteLength;case or:return n*A/i.components*i.byteLength;case Ke:return n*A*2/i.components*i.byteLength;case ar:return n*A*2/i.components*i.byteLength;case Aa:return n*A*3/i.components*i.byteLength;case oe:return n*A*4/i.components*i.byteLength;case cr:return n*A*4/i.components*i.byteLength;case Ti:case bi:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Ui:case Ri:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Br:case ur:return Math.max(n,16)*Math.max(A,8)/4;case lr:case hr:return Math.max(n,8)*Math.max(A,8)/2;case gr:case dr:case Er:case pr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case fr:case Pi:case wr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Cr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Qr:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case mr:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case Dr:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case Mr:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case xr:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case vr:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case Fr:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case Sr:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case Ir:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case yr:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case _r:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case Tr:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case br:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case Ur:case Rr:case Pr:return Math.ceil(n/4)*Math.ceil(A/4)*16;case Nr:case Or:return Math.ceil(n/4)*Math.ceil(A/4)*8;case Ni:case Lr:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function NB(n){switch(n){case Gt:case Xo:return{byteLength:1,components:1};case On:case Zo:case re:return{byteLength:2,components:1};case ir:case sr:return{byteLength:2,components:4};case se:case nr:case Wt:return{byteLength:4,components:1};case qo:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?TA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fl(){let n=null,A=!1,t=null,e=null;function i(s,r){e=n.requestAnimationFrame(i),t(s,r)}return{start:function(){A!==!0&&t!==null&&n!==null&&(e=n.requestAnimationFrame(i),A=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function LB(n){let A=new WeakMap;function t(a,c){let l=a.array,u=a.usage,B=l.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,l,u),a.onUploadCallback();let E;if(l instanceof Float32Array)E=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)E=n.HALF_FLOAT;else if(l instanceof Uint16Array)E=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)E=n.SHORT;else if(l instanceof Uint32Array)E=n.UNSIGNED_INT;else if(l instanceof Int32Array)E=n.INT;else if(l instanceof Int8Array)E=n.BYTE;else if(l instanceof Uint8Array)E=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)E=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:E,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:B}}function e(a,c,l){let u=c.array,B=c.updateRanges;if(n.bindBuffer(l,a),B.length===0)n.bufferSubData(l,0,u);else{B.sort(i);let g=0;for(let E=1;E<B.length;E++){let C=B[g],f=B[E];f.start<=C.start+C.count+1?C.count=Math.max(C.count,f.start+f.count-C.start):(++g,B[g]=f)}B.length=g+1;for(let E=0,C=B.length;E<C;E++){let f=B[E];n.bufferSubData(l,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a,c){return a.start-c.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=A.get(a);c&&(n.deleteBuffer(c.buffer),A.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=A.get(a);(!u||u.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=A.get(a);if(l===void 0)A.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var GB=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kB=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,HB=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,YB=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zB=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VB=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WB=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,JB=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KB=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,XB=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZB=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qB=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jB=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$B=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ah=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,th=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ah=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ch=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dh="gl_FragColor = linearToOutputTexel( gl_FragColor );",fh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ch=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ih=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,_h=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Th=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bh=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ph=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nh=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Oh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kh=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$h=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Au=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,iu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,su=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ou=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,au=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,du=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Du=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Su=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Iu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_u=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Uu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ou=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hu=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ju=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ku=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ju=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$u=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ig=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,og=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,HA={alphahash_fragment:GB,alphahash_pars_fragment:kB,alphamap_fragment:HB,alphamap_pars_fragment:YB,alphatest_fragment:zB,alphatest_pars_fragment:VB,aomap_fragment:WB,aomap_pars_fragment:JB,batching_pars_vertex:KB,batching_vertex:XB,begin_vertex:ZB,beginnormal_vertex:qB,bsdfs:jB,iridescence_fragment:$B,bumpmap_pars_fragment:Ah,clipping_planes_fragment:th,clipping_planes_pars_fragment:eh,clipping_planes_pars_vertex:nh,clipping_planes_vertex:ih,color_fragment:sh,color_pars_fragment:rh,color_pars_vertex:oh,color_vertex:ah,common:ch,defaultnormal_vertex:lh,displacementmap_pars_vertex:Bh,displacementmap_vertex:hh,emissivemap_fragment:uh,emissivemap_pars_fragment:gh,colorspace_fragment:dh,colorspace_pars_fragment:fh,envmap_fragment:Eh,envmap_common_pars_fragment:ph,envmap_pars_fragment:wh,envmap_pars_vertex:Ch,envmap_physical_pars_fragment:_h,envmap_vertex:Qh,fog_vertex:mh,fog_pars_vertex:Dh,fog_fragment:Mh,fog_pars_fragment:xh,gradientmap_pars_fragment:vh,lightmap_pars_fragment:Fh,lights_lambert_fragment:Sh,lights_lambert_pars_fragment:Ih,lights_pars_begin:yh,lights_toon_fragment:Th,lights_toon_pars_fragment:bh,lights_phong_fragment:Uh,lights_phong_pars_fragment:Rh,lights_physical_fragment:Ph,lights_physical_pars_fragment:Nh,lights_fragment_begin:Oh,lights_fragment_maps:Lh,lights_fragment_end:Gh,lightprobes_pars_fragment:kh,logdepthbuf_fragment:Hh,logdepthbuf_pars_fragment:Yh,logdepthbuf_pars_vertex:zh,logdepthbuf_vertex:Vh,map_fragment:Wh,map_pars_fragment:Jh,map_particle_fragment:Kh,map_particle_pars_fragment:Xh,metalnessmap_fragment:Zh,metalnessmap_pars_fragment:qh,morphinstance_vertex:jh,morphcolor_vertex:$h,morphnormal_vertex:Au,morphtarget_pars_vertex:tu,morphtarget_vertex:eu,normal_fragment_begin:nu,normal_fragment_maps:iu,normal_pars_fragment:su,normal_pars_vertex:ru,normal_vertex:ou,normalmap_pars_fragment:au,clearcoat_normal_fragment_begin:cu,clearcoat_normal_fragment_maps:lu,clearcoat_pars_fragment:Bu,iridescence_pars_fragment:hu,opaque_fragment:uu,packing:gu,premultiplied_alpha_fragment:du,project_vertex:fu,dithering_fragment:Eu,dithering_pars_fragment:pu,roughnessmap_fragment:wu,roughnessmap_pars_fragment:Cu,shadowmap_pars_fragment:Qu,shadowmap_pars_vertex:mu,shadowmap_vertex:Du,shadowmask_pars_fragment:Mu,skinbase_vertex:xu,skinning_pars_vertex:vu,skinning_vertex:Fu,skinnormal_vertex:Su,specularmap_fragment:Iu,specularmap_pars_fragment:yu,tonemapping_fragment:_u,tonemapping_pars_fragment:Tu,transmission_fragment:bu,transmission_pars_fragment:Uu,uv_pars_fragment:Ru,uv_pars_vertex:Pu,uv_vertex:Nu,worldpos_vertex:Ou,background_vert:Lu,background_frag:Gu,backgroundCube_vert:ku,backgroundCube_frag:Hu,cube_vert:Yu,cube_frag:zu,depth_vert:Vu,depth_frag:Wu,distance_vert:Ju,distance_frag:Ku,equirect_vert:Xu,equirect_frag:Zu,linedashed_vert:qu,linedashed_frag:ju,meshbasic_vert:$u,meshbasic_frag:Ag,meshlambert_vert:tg,meshlambert_frag:eg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:og,meshphong_frag:ag,meshphysical_vert:cg,meshphysical_frag:lg,meshtoon_vert:Bg,meshtoon_frag:hg,points_vert:ug,points_frag:gg,shadow_vert:dg,shadow_frag:fg,sprite_vert:Eg,sprite_frag:pg},Hi=class extends Yt{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},i=[e,e,e,e,e,e];this.texture=new Bi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ke(5,5,5),s=new pe({name:"CubemapFromEquirect",uniforms:ln(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:xt,blending:rn});s.uniforms.tEquirect.value=t;let r=new ht(i,s),o=t.minFilter;return t.minFilter===an&&(t.minFilter=Pt),new Rn(1,10,this).update(A,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(A,t=!0,e=!0,i=!0){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(t,e,i);A.setRenderTarget(s)}},Yr=class{constructor(A,t){this._renderer=A,this._name=t,this._cubeCamera=new Rn(1,10,null),this._boxMesh=new ht(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(A,t){let e;return A.mapping===Te||A.mapping===Je?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol(this._name)),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rl(this._name)),e=this._equirectMaterial),e.uniforms.envMap.value=A,this.render(t,0,e),t}render(A,t,e){let i=this._boxMesh,s=this._cubeCamera;i.material=e,s.renderTarget=A,s.activeMipmapLevel=t;let r=A.width>>t;A.viewport.set(0,0,r,r),s.update(this._renderer,i),A.viewport.set(0,0,A.width,A.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zr(n,A,t){return new Hi(n,{minFilter:an,generateMipmaps:A,type:re,colorSpace:ti,depthBuffer:t})}function kn(n,A,t){return new pe({name:n,uniforms:A,vertexShader:HA.cube_vert,fragmentShader:t,side:xt,blending:rn,depthTest:!1,depthWrite:!1})}function rl(n){return kn(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ol(n){return kn(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wg=256,al=256,Cg=512,wa=class{constructor(A){this._cubeMapGenerator=new Yr(A,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(A,t,e=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Gr(6/s),16),wg),o=Math.min(2*r,al),a=2/o,c=2/r,l=Math.max(Math.sqrt(Math.max(s*s-c*c/3-a*a/6,0)),.25*c);e!==null&&e.width!==r&&(e.dispose(),e=null),e===null&&(e=zr(r,!1,!1),e.texture.minFilter=Pt);let u=this._getSourceTarget(A);this._blurMaterial===null&&(this._blurMaterial=Qg());let B=this._blurMaterial.uniforms;return B.envMap.value=u.texture,B.falloff.value=-.5/(l*l),B.level.value=Math.log2(u.width/o),B.sourceSize.value=o,B.radius.value=r>16?Math.ceil(4*l/a):0,this._cubeMapGenerator.render(e,0,this._blurMaterial),e}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(A){let t=A.image,i=A.mapping===Te||A.mapping===Je?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Gr(i),al),Cg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zr(s,!0,!1)),this._cubeMapGenerator.fromTexture(A,this._sourceTarget),this._sourceTarget}};function Qg(){return kn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var fA={common:{diffuse:{value:new bA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new OA},alphaMap:{value:null},alphaMapTransform:{value:new OA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new OA}},envmap:{envMap:{value:null},envMapRotation:{value:new OA},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new OA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new OA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new OA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new OA},normalScale:{value:new MA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new OA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new OA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new OA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new OA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bA(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new OA},alphaTest:{value:0},uvTransform:{value:new OA}},sprite:{diffuse:{value:new bA(16777215)},opacity:{value:1},center:{value:new MA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new OA},alphaMap:{value:null},alphaMapTransform:{value:new OA},alphaTest:{value:0}}},me={basic:{uniforms:_t([fA.common,fA.specularmap,fA.envmap,fA.aomap,fA.lightmap,fA.fog]),vertexShader:HA.meshbasic_vert,fragmentShader:HA.meshbasic_frag},lambert:{uniforms:_t([fA.common,fA.specularmap,fA.envmap,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.fog,fA.lights,{emissive:{value:new bA(0)},envMapIntensity:{value:1}}]),vertexShader:HA.meshlambert_vert,fragmentShader:HA.meshlambert_frag},phong:{uniforms:_t([fA.common,fA.specularmap,fA.envmap,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.fog,fA.lights,{emissive:{value:new bA(0)},specular:{value:new bA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:HA.meshphong_vert,fragmentShader:HA.meshphong_frag},standard:{uniforms:_t([fA.common,fA.envmap,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.roughnessmap,fA.metalnessmap,fA.fog,fA.lights,{emissive:{value:new bA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:HA.meshphysical_vert,fragmentShader:HA.meshphysical_frag},toon:{uniforms:_t([fA.common,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.gradientmap,fA.fog,fA.lights,{emissive:{value:new bA(0)}}]),vertexShader:HA.meshtoon_vert,fragmentShader:HA.meshtoon_frag},matcap:{uniforms:_t([fA.common,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.fog,{matcap:{value:null}}]),vertexShader:HA.meshmatcap_vert,fragmentShader:HA.meshmatcap_frag},points:{uniforms:_t([fA.points,fA.fog]),vertexShader:HA.points_vert,fragmentShader:HA.points_frag},dashed:{uniforms:_t([fA.common,fA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:HA.linedashed_vert,fragmentShader:HA.linedashed_frag},depth:{uniforms:_t([fA.common,fA.displacementmap]),vertexShader:HA.depth_vert,fragmentShader:HA.depth_frag},normal:{uniforms:_t([fA.common,fA.bumpmap,fA.normalmap,fA.displacementmap,{opacity:{value:1}}]),vertexShader:HA.meshnormal_vert,fragmentShader:HA.meshnormal_frag},sprite:{uniforms:_t([fA.sprite,fA.fog]),vertexShader:HA.sprite_vert,fragmentShader:HA.sprite_frag},background:{uniforms:{uvTransform:{value:new OA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:HA.background_vert,fragmentShader:HA.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new OA}},vertexShader:HA.backgroundCube_vert,fragmentShader:HA.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:HA.cube_vert,fragmentShader:HA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:HA.equirect_vert,fragmentShader:HA.equirect_frag},distance:{uniforms:_t([fA.common,fA.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:HA.distance_vert,fragmentShader:HA.distance_frag},shadow:{uniforms:_t([fA.lights,fA.fog,{color:{value:new bA(0)},opacity:{value:1}}]),vertexShader:HA.shadow_vert,fragmentShader:HA.shadow_frag}};me.physical={uniforms:_t([me.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new OA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new OA},clearcoatNormalScale:{value:new MA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new OA},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new OA},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new OA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new OA},sheen:{value:0},sheenColor:{value:new bA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new OA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new OA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new OA},transmissionSamplerSize:{value:new MA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new OA},attenuationDistance:{value:0},attenuationColor:{value:new bA(0)},specularColor:{value:new bA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new OA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new OA},anisotropyVector:{value:new MA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new OA}}]),vertexShader:HA.meshphysical_vert,fragmentShader:HA.meshphysical_frag};var kr={r:0,b:0,g:0},mg=new et,Sl=new OA;Sl.set(-1,0,0,0,1,0,0,0,1);function Dg(n,A,t,e,i,s){let r=new bA(0),o=i===!0?0:1,a,c,l=null,u=0,B=null,g=new WeakMap,E=null;function C(v){let D=v.isScene===!0?v.background:null;if(D&&D.isTexture){let h=D.mapping;(h===Te||h===Je||h===yi||h===_i)&&v.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=f(v):D=A.get(D)}return D}function f(v){let D=v.background,h=g.get(v);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(v,h));let Q=v.backgroundBlurriness;if(h.texture!==D||h.version!==D.pmremVersion||h.blurriness!==Q){let U=D.image;if(!(U&&(D.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;E===null&&(E=new wa(n)),h.renderTarget=E.fromTexture(D,Q,h.renderTarget),h.texture!==D&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),D.addEventListener("dispose",h.onTextureDispose),h.texture=D),h.version=D.pmremVersion,h.blurriness=Q}return h.renderTarget.texture}function d(v){let D=!1,h=C(v);h===null?S(r,o):h&&h.isColor&&(S(h,1),D=!0);let Q=n.xr.getEnvironmentBlendMode();Q==="additive"?t.buffers.color.setClear(0,0,0,1,s):Q==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,D){let h=C(D);h&&h.isCubeTexture?(c===void 0&&(c=new ht(new ke(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:ln(me.backgroundCube.uniforms),vertexShader:me.backgroundCube.vertexShader,fragmentShader:me.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(Q,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),e.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(D.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sl),c.material.toneMapped=JA.getTransfer(h.colorSpace)!==tt,(l!==h||u!==h.version||B!==n.toneMapping)&&(c.material.needsUpdate=!0,l=h,u=h.version,B=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(a===void 0&&(a=new ht(new Ei(2,2),new pe({name:"BackgroundMaterial",uniforms:ln(me.background.uniforms),vertexShader:me.background.vertexShader,fragmentShader:me.background.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),e.update(a)),a.material.uniforms.t2D.value=h,a.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,a.material.toneMapped=JA.getTransfer(h.colorSpace)!==tt,h.matrixAutoUpdate===!0&&h.updateMatrix(),a.material.uniforms.uvTransform.value.copy(h.matrix),(l!==h||u!==h.version||B!==n.toneMapping)&&(a.material.needsUpdate=!0,l=h,u=h.version,B=n.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))}function S(v,D){v.getRGB(kr,aa(n)),t.buffers.color.setClear(kr.r,kr.g,kr.b,D,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),g=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return r},setClearColor:function(v,D=1){r.set(v),o=D,S(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,S(r,o)},render:d,addToRenderList:M,dispose:x}}function Mg(n,A){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),e={},i=B(null),s=i,r=!1;function o(R,H,T,G,V){let j=!1,k=u(R,G,T,H);s!==k&&(s=k,c(s.object)),j=g(R,G,T,V),j&&E(R,G,T,V),V!==null&&A.update(V,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,x(R,H,T,G),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(V).buffer))}function a(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function l(R){return n.deleteVertexArray(R)}function u(R,H,T,G){let V=G.wireframe===!0,j=e[H.id];j===void 0&&(j={},e[H.id]=j);let k=R.isInstancedMesh===!0?R.id:0,$=j[k];$===void 0&&($={},j[k]=$);let O=$[T.id];O===void 0&&(O={},$[T.id]=O);let z=O[V];return z===void 0&&(z=B(a()),O[V]=z),z}function B(R){let H=[],T=[],G=[];for(let V=0;V<t;V++)H[V]=0,T[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:T,attributeDivisors:G,object:R,attributes:{},index:null}}function g(R,H,T,G){let V=s.attributes,j=H.attributes,k=0,$=T.getAttributes();for(let O in $)if($[O].location>=0){let iA=V[O],Z=j[O];if(Z===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),iA===void 0||iA.attribute!==Z||Z&&iA.data!==Z.data)return!0;k++}return s.attributesNum!==k||s.index!==G}function E(R,H,T,G){let V={},j=H.attributes,k=0,$=T.getAttributes();for(let O in $)if($[O].location>=0){let iA=j[O];iA===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(iA=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(iA=R.instanceColor));let Z={};Z.attribute=iA,iA&&iA.data&&(Z.data=iA.data),V[O]=Z,k++}s.attributes=V,s.attributesNum=k,s.index=G}function C(){let R=s.newAttributes;for(let H=0,T=R.length;H<T;H++)R[H]=0}function f(R){d(R,0)}function d(R,H){let T=s.newAttributes,G=s.enabledAttributes,V=s.attributeDivisors;T[R]=1,G[R]===0&&(n.enableVertexAttribArray(R),G[R]=1),V[R]!==H&&(n.vertexAttribDivisor(R,H),V[R]=H)}function M(){let R=s.newAttributes,H=s.enabledAttributes;for(let T=0,G=H.length;T<G;T++)H[T]!==R[T]&&(n.disableVertexAttribArray(T),H[T]=0)}function S(R,H,T,G,V,j,k){k===!0?n.vertexAttribIPointer(R,H,T,V,j):n.vertexAttribPointer(R,H,T,G,V,j)}function x(R,H,T,G){C();let V=G.attributes,j=T.getAttributes(),k=H.defaultAttributeValues;for(let $ in j){let O=j[$];if(O.location>=0){let z=V[$];if(z===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),z!==void 0){let iA=z.normalized,Z=z.itemSize,RA=A.get(z);if(RA===void 0)continue;let W=RA.buffer,rA=RA.type,pA=RA.bytesPerElement,vA=rA===n.INT||rA===n.UNSIGNED_INT||z.gpuType===nr;if(z.isInterleavedBufferAttribute){let uA=z.data,wA=uA.isInterleavedBuffer===!0?uA.stride:uA.itemSize,ut=z.offset;if(uA.isInstancedInterleavedBuffer||uA.isInstancedBufferAttribute){for(let SA=0;SA<O.locationSize;SA++)d(O.location+SA,uA.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=uA.meshPerAttribute*uA.count)}else for(let SA=0;SA<O.locationSize;SA++)f(O.location+SA);n.bindBuffer(n.ARRAY_BUFFER,W);for(let SA=0;SA<O.locationSize;SA++)S(O.location+SA,Z/O.locationSize,rA,iA,wA*pA,(ut+Z/O.locationSize*SA)*pA,vA)}else{if(z.isInstancedBufferAttribute){for(let uA=0;uA<O.locationSize;uA++)d(O.location+uA,z.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let uA=0;uA<O.locationSize;uA++)f(O.location+uA);n.bindBuffer(n.ARRAY_BUFFER,W);for(let uA=0;uA<O.locationSize;uA++)S(O.location+uA,Z/O.locationSize,rA,iA,Z*pA,Z/O.locationSize*uA*pA,vA)}}else if(k!==void 0){let iA=k[$];if(iA!==void 0)switch(iA.length){case 2:n.vertexAttrib2fv(O.location,iA);break;case 3:n.vertexAttrib3fv(O.location,iA);break;case 4:n.vertexAttrib4fv(O.location,iA);break;default:n.vertexAttrib1fv(O.location,iA)}}}}M()}function v(){U();for(let R in e){let H=e[R];for(let T in H){let G=H[T];for(let V in G){let j=G[V];for(let k in j)l(j[k].object),delete j[k];delete G[V]}}delete e[R]}}function D(R){if(e[R.id]===void 0)return;let H=e[R.id];for(let T in H){let G=H[T];for(let V in G){let j=G[V];for(let k in j)l(j[k].object),delete j[k];delete G[V]}}delete e[R.id]}function h(R){for(let H in e){let T=e[H];for(let G in T){let V=T[G];if(V[R.id]===void 0)continue;let j=V[R.id];for(let k in j)l(j[k].object),delete j[k];delete V[R.id]}}}function Q(R){for(let H in e){let T=e[H],G=R.isInstancedMesh===!0?R.id:0,V=T[G];if(V!==void 0){for(let j in V){let k=V[j];for(let $ in k)l(k[$].object),delete k[$];delete V[j]}delete T[G],Object.keys(T).length===0&&delete e[H]}}}function U(){I(),r=!0,s!==i&&(s=i,c(s.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:v,releaseStatesOfGeometry:D,releaseStatesOfObject:Q,releaseStatesOfProgram:h,initAttributes:C,enableAttribute:f,disableUnusedAttributes:M}}function xg(n,A,t){let e;function i(a){e=a}function s(a,c){n.drawArrays(e,a,c),t.update(c,e,1)}function r(a,c,l){l!==0&&(n.drawArraysInstanced(e,a,c,l),t.update(c,e,l))}function o(a,c,l){if(l===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,a,0,c,0,l);let B=0;for(let g=0;g<l;g++)B+=c[g];t.update(B,e,1)}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function vg(n,A,t,e){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let h=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(h){return!(h!==oe&&e.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let Q=h===re&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(h!==Gt&&h!==Wt&&!Q&&e.convert(h)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(h){if(h==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=a(c);l!==c&&(TA("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),B=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&TA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&TA("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),D=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:B,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,maxSamples:v,samples:D}}function Fg(n){let A=this,t=null,e=0,i=!1,s=!1,r=new ie,o=new OA,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,B){let g=u.length!==0||B||e!==0||i;return i=B,e=u.length,g},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,B){t=l(u,B,0)},this.setState=function(u,B,g){let E=u.clippingPlanes,C=u.clipIntersection,f=u.clipShadows,d=n.get(u);if(!i||E===null||E.length===0||s&&!f)s?l(null):c();else{let M=s?0:e,S=M*4,x=d.clippingState||null;a.value=x,x=l(E,B,S,g);for(let v=0;v!==S;++v)x[v]=t[v];d.clippingState=x,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function l(u,B,g,E){let C=u!==null?u.length:0,f=null;if(C!==0){if(f=a.value,E!==!0||f===null){let d=g+C*4,M=B.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<d)&&(f=new Float32Array(d));for(let S=0,x=g;S!==C;++S,x+=4)r.copy(u[S]).applyMatrix4(M,o),r.normal.toArray(f,x),f[x+3]=r.constant}a.value=f,a.needsUpdate=!0}return A.numPlanes=C,A.numIntersection=0,f}}var cl=256,Sg=3,Ig=20,Il=256,yl=16,yg=3,_g=new b,Tg=new bA,Gn=class n{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yr(A,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,t=0,e=.1,i=100,s={}){let{size:r=256,position:o=_g}=s,a=this._renderer;this._setSize(r);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,B=a.autoClearColor,g=a.autoClearDepth,E=a.autoClearStencil,C=A.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,C===null&&(A.background=a.getClearColor(Tg));let f=new Rn(e,i,l);return f.position.copy(o),f.update(a,A),a.autoClear=u,a.autoClearColor=B,a.autoClearDepth=g,a.autoClearStencil=E,A.background=C,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(A,t){return t>0?1-Math.sqrt(1-A/t):0}_setSize(A){this._cubeSize=Math.max(cl,Gr(A))}_fromTexture(A,t){A.mapping===Te||A.mapping===Je?this._setSize(A.image.length===0?cl:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);let e=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(A,this._getSourceTarget()),this._applyPMREM(e),e}_allocateTarget(){let A=this._cubeSize,t=zr(A,!1,!1),e=Math.log2(A)-Sg;for(let i=0;i<=e;i++)t.texture.mipmaps.push({width:A>>i,height:A>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(A=!1){let t=this._cubeSize,e=this._sourceTarget;return(e===null||e.width!==t||A&&e.depthBuffer===!1)&&(e!==null&&e.dispose(),this._sourceTarget=zr(t,!0,A)),this._sourceTarget}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=Ug());let t=this._cubeSize,e=A.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yl);for(let r=0;r<=e;r++){let o=n.lodToRoughness(r,e);if(r>e-yg)s.roughness.value=o,this._cubeMapGenerator.render(A,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+.5*Math.log2(6/(Il*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(A,r,this._ggxMaterial)}}}_blur(A,t){this._blurMaterial===null&&(this._blurMaterial=Rg());let e=this._blurMaterial,i=e.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(A,0,e),i.envMap.value=A.texture,this._cubeMapGenerator.render(s,0,e)}};function bg(){return kn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Il}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ug(){return kn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return kn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pg(n){let A=new WeakMap,t=new WeakMap,e=null;function i(B,g=!1){return B==null?null:g?r(B):s(B)}function s(B){if(B&&B.isTexture){let g=B.mapping;if(g===yi||g===_i)if(A.has(B)){let E=A.get(B).texture;return o(E,B.mapping)}else{let E=B.image;if(E&&E.height>0){let C=new Hi(E.height);return C.fromEquirectangularTexture(n,B),A.set(B,C),B.addEventListener("dispose",c),o(C.texture,B.mapping)}else return null}}return B}function r(B){if(B&&B.isTexture&&B.isPMREMTexture!==!0){let g=B.mapping,E=g===yi||g===_i,C=g===Te||g===Je;if(E||C){let f=t.get(B),d=f!==void 0?f.texture.pmremVersion:0;if(B.isRenderTargetTexture&&B.pmremVersion!==d)return e===null&&(e=new Gn(n)),f=E?e.fromEquirectangular(B,f):e.fromCubemap(B,f),f.texture.pmremVersion=B.pmremVersion,t.set(B,f),f.texture;if(f!==void 0)return f.texture;{let M=B.image;return E&&M&&M.height>0||C&&M&&a(M)?(e===null&&(e=new Gn(n)),f=E?e.fromEquirectangular(B):e.fromCubemap(B),f.texture.pmremVersion=B.pmremVersion,t.set(B,f),B.addEventListener("dispose",l),f.texture):null}}}return B}function o(B,g){return g===yi?B.mapping=Te:g===_i&&(B.mapping=Je),B}function a(B){let g=0,E=6;for(let C=0;C<E;C++)B[C]!==void 0&&g++;return g===E}function c(B){let g=B.target;g.removeEventListener("dispose",c);let E=A.get(g);E!==void 0&&(A.delete(g),E.dispose())}function l(B){let g=B.target;g.removeEventListener("dispose",l);let E=t.get(g);E!==void 0&&(t.delete(g),E.dispose())}function u(){A=new WeakMap,t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:u}}function Ng(n){let A={};function t(e){if(A[e]!==void 0)return A[e];let i=n.getExtension(e);return A[e]=i,i}return{has:function(e){return t(e)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(e){let i=t(e);return i===null&&Xt("WebGLRenderer: "+e+" extension not supported."),i}}}function Og(n,A,t,e){let i={},s=new WeakMap,r=new FinalizationRegistry(E=>delete i[E]);function o(E){a(E.target)}function a(E){E.index!==null&&A.remove(E.index);for(let f in E.attributes)A.remove(E.attributes[f]);E.removeEventListener("dispose",o),delete i[E.id],r.unregister(E);let C=s.get(E);C&&(A.remove(C),s.delete(E)),e.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function c(E,C){return i[C.id]!==void 0||(C.addEventListener("dispose",o),i[C.id]=new WeakRef(C),r.register(C,C.id,C),t.memory.geometries++),C}function l(E){let C=E.attributes;for(let f in C)A.update(C[f],n.ARRAY_BUFFER)}function u(E){let C=E.index,f=E.attributes.position,d=0;if(f===void 0)return;let M=C!==null?C.count:f.count-1,S=f.count>=65535?oi:ri,x=new S(Math.ceil(M/3)*6,1),v=x.array;if(C!==null){let h=C.array;d=C.version;for(let Q=0,U=0;Q<M;Q+=3){let I=h[Q+0],R=h[Q+1],H=h[Q+2];v[U++]=I,v[U++]=R,v[U++]=R,v[U++]=H,v[U++]=H,v[U++]=I}}else{d=f.version;for(let h=0,Q=0;h<M;h+=3){let U=h+0,I=h+1,R=h+2;v[Q++]=U,v[Q++]=I,v[Q++]=I,v[Q++]=R,v[Q++]=R,v[Q++]=U}}x.version=d;let D=s.get(E);D&&A.remove(D),s.set(E,x)}function B(E){let C=s.get(E);if(C){let f=E.index;f!==null&&C.version<f.version&&u(E)}else u(E);return s.get(E)}function g(){for(let E in i){let C=i[E].deref();C!==void 0&&a(C)}}return{get:c,update:l,getWireframeAttribute:B,dispose:g}}function Lg(n,A,t){let e;function i(u){e=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function a(u,B){n.drawElements(e,B,s,u*r),t.update(B,e,1)}function c(u,B,g){g!==0&&(n.drawElementsInstanced(e,B,s,u*r,g),t.update(B,e,g))}function l(u,B,g){if(g===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,B,0,s,u,0,g);let C=0;for(let f=0;f<g;f++)C+=B[f];t.update(C,e,1)}this.setMode=i,this.setIndex=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Gg(n){let A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(s,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:yA("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:i,update:e}}function kg(n,A,t){let e=new WeakMap,i=new ct;function s(r,o,a){let c=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,B=e.get(o);if(B===void 0||B.count!==u){let U=function(){h.dispose(),e.delete(o),o.removeEventListener("dispose",U)};B!==void 0&&B.texture.dispose();let g=o.morphAttributes.position!==void 0,E=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;g===!0&&(S=1),E===!0&&(S=2),C===!0&&(S=3);let x=o.attributes.position.count*S,v=1;x>A.maxTextureSize&&(v=Math.ceil(x/A.maxTextureSize),x=A.maxTextureSize);let D=new Float32Array(x*v*4*u),h=new ii(D,x,v,u);h.type=Wt,h.needsUpdate=!0;let Q=S*4;for(let I=0;I<u;I++){let R=f[I],H=d[I],T=M[I],G=x*v*4*I;for(let V=0;V<R.count;V++){let j=V*Q;g===!0&&(i.fromBufferAttribute(R,V),D[G+j+0]=i.x,D[G+j+1]=i.y,D[G+j+2]=i.z,D[G+j+3]=0),E===!0&&(i.fromBufferAttribute(H,V),D[G+j+4]=i.x,D[G+j+5]=i.y,D[G+j+6]=i.z,D[G+j+7]=0),C===!0&&(i.fromBufferAttribute(T,V),D[G+j+8]=i.x,D[G+j+9]=i.y,D[G+j+10]=i.z,D[G+j+11]=T.itemSize===4?i.w:1)}}B={count:u,texture:h,size:new MA(x,v)},e.set(o,B),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let C=0;C<c.length;C++)g+=c[C];let E=o.morphTargetsRelative?1:1-g;a.getUniforms().setValue(n,"morphTargetBaseInfluence",E),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",B.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",B.size)}return{update:s}}function Hg(n,A,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,B=A.get(c,u);if(s.get(B)!==l&&(A.update(B),s.set(B,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return B}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Yg={[Go]:"LINEAR_TONE_MAPPING",[ko]:"REINHARD_TONE_MAPPING",[Ho]:"CINEON_TONE_MAPPING",[Yo]:"ACES_FILMIC_TONE_MAPPING",[Vo]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[zo]:"CUSTOM_TONE_MAPPING"};function zg(n,A,t,e,i,s){let r=new Yt(A,t,{type:n,depthBuffer:i,stencilBuffer:s,samples:e?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,a=null,c=null,l=new zt;l.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let u=new Gs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),B=new ht(l,u),g=new vi(-1,1,1,-1,0,1),E=null,C=null,f=!1,d,M=null,S=[],x=!1,v=performance.now();this.setSize=function(D,h){r.setSize(D,h),o!==null&&o.setSize(D,h),a!==null&&a.setSize(D,h);for(let Q=0;Q<S.length;Q++){let U=S[Q];U.setSize&&U.setSize(D,h)}},this.setEffects=function(D){S=D,x=S.length>0&&S[0].isRenderPass===!0;let h=r.width,Q=r.height;S.length>0&&o===null&&(o=new Yt(h,Q,{type:re,depthBuffer:!1,stencilBuffer:!1}),a=new Yt(h,Q,{type:re,depthBuffer:!1,stencilBuffer:!1}));let U=i===!0&&S.some(I=>I.needsDepthTexture===!0);U!==(r.depthTexture!==null)&&(U===!0&&c===null&&(c=new ye(h,Q),s===!0&&(c.format=Ce,c.type=cn)),r.dispose(),r.depthTexture=U?c:null,r.resolveDepthBuffer=U,r.storeMultisampledDepthBuffer=U);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(h,Q),U&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(D,h){if(f||D.toneMapping===qt&&S.length===0)return!1;if(M=h,h!==null){let Q=h.width,U=h.height;(r.width!==Q||r.height!==U)&&this.setSize(Q,U)}return x===!1&&D.setRenderTarget(r),d=D.toneMapping,D.toneMapping=qt,!0},this.hasRenderPass=function(){return x},this.end=function(D){D.toneMapping=d,f=!0;let h=performance.now(),Q=(h-v)/1e3;v=h;let U=r,I=o;for(let R=0;R<S.length;R++){let H=S[R];H.enabled!==!1&&(H.render(D,I,U,Q),H.needsSwap!==!1&&(U=I,I=I===o?a:o))}if(E!==D.outputColorSpace||C!==D.toneMapping){E=D.outputColorSpace,C=D.toneMapping,u.defines={},JA.getTransfer(E)===tt&&(u.defines.SRGB_TRANSFER="");let R=Yg[C];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,D.setRenderTarget(M),D.render(B,g),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var _l=new Nt,Tl=new ye(1,1),bl=new ui(1),Ul=new ii,Rl=new _s,Pl=new Bi,ll=[],Bl=[],hl=new Float32Array(16),ul=new Float32Array(9),gl=new Float32Array(4);function Hn(n,A,t){let e=n[0];if(e<=0||e>0)return n;let i=A*t,s=ll[i];if(s===void 0&&(s=new Float32Array(i),ll[i]=s),A!==0){e.toArray(s,0);for(let r=1,o=0;r!==A;++r)o+=t,n[r].toArray(s,o)}return s}function Ct(n,A){if(n.length!==A.length)return!1;for(let t=0,e=n.length;t<e;t++)if(n[t]!==A[t])return!1;return!0}function Qt(n,A){for(let t=0,e=A.length;t<e;t++)n[t]=A[t]}function Wr(n,A){let t=Bl[A];t===void 0&&(t=new Int32Array(A),Bl[A]=t);for(let e=0;e!==A;++e)t[e]=n.allocateTextureUnit();return t}function Vg(n,A){let t=this.cache;t[0]!==A&&(n.uniform1f(this.addr,A),t[0]=A)}function Wg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(Ct(t,A))return;n.uniform2fv(this.addr,A),Qt(t,A)}}function Jg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if(Ct(t,A))return;n.uniform3fv(this.addr,A),Qt(t,A)}}function Kg(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(Ct(t,A))return;n.uniform4fv(this.addr,A),Qt(t,A)}}function Xg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(Ct(t,A))return;n.uniformMatrix2fv(this.addr,!1,A),Qt(t,A)}else{if(Ct(t,e))return;gl.set(e),n.uniformMatrix2fv(this.addr,!1,gl),Qt(t,e)}}function Zg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(Ct(t,A))return;n.uniformMatrix3fv(this.addr,!1,A),Qt(t,A)}else{if(Ct(t,e))return;ul.set(e),n.uniformMatrix3fv(this.addr,!1,ul),Qt(t,e)}}function qg(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(Ct(t,A))return;n.uniformMatrix4fv(this.addr,!1,A),Qt(t,A)}else{if(Ct(t,e))return;hl.set(e),n.uniformMatrix4fv(this.addr,!1,hl),Qt(t,e)}}function jg(n,A){let t=this.cache;A=Number(A),t[0]!==A&&(n.uniform1i(this.addr,A),t[0]=A)}function $g(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(Ct(t,A))return;n.uniform2iv(this.addr,A),Qt(t,A)}}function Ad(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(Ct(t,A))return;n.uniform3iv(this.addr,A),Qt(t,A)}}function td(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(Ct(t,A))return;n.uniform4iv(this.addr,A),Qt(t,A)}}function ed(n,A){let t=this.cache;t[0]!==A&&(n.uniform1ui(this.addr,A),t[0]=A)}function nd(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(Ct(t,A))return;n.uniform2uiv(this.addr,A),Qt(t,A)}}function id(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(Ct(t,A))return;n.uniform3uiv(this.addr,A),Qt(t,A)}}function sd(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(Ct(t,A))return;n.uniform4uiv(this.addr,A),Qt(t,A)}}function Jr(n){return n.version===0&&(n.compareFunction=na,n.needsUpdate=!0),n}function rd(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?s=Jr(Tl):s=_l,t.setTexture2D(A||s,i)}function od(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture3D(A||Rl,i)}function ad(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Jr(bl):s=Pl,t.setTextureCube(A||s,i)}function cd(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture2DArray(A||Ul,i)}function ld(n){switch(n){case 5126:return Vg;case 35664:return Wg;case 35665:return Jg;case 35666:return Kg;case 35674:return Xg;case 35675:return Zg;case 35676:return qg;case 5124:case 35670:return jg;case 35667:case 35671:return $g;case 35668:case 35672:return Ad;case 35669:case 35673:return td;case 5125:return ed;case 36294:return nd;case 36295:return id;case 36296:return sd;case 35678:case 36198:case 36298:case 36306:case 35682:return rd;case 35679:case 36299:case 36307:return od;case 35680:case 36300:case 36308:case 36293:return ad;case 36289:case 36303:case 36311:case 36292:return cd}}function Bd(n,A){n.uniform1fv(this.addr,A)}function hd(n,A){let t=Hn(A,this.size,2);n.uniform2fv(this.addr,t)}function ud(n,A){let t=Hn(A,this.size,3);n.uniform3fv(this.addr,t)}function gd(n,A){let t=Hn(A,this.size,4);n.uniform4fv(this.addr,t)}function dd(n,A){let t=Hn(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fd(n,A){let t=Hn(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ed(n,A){let t=Hn(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pd(n,A){n.uniform1iv(this.addr,A)}function wd(n,A){n.uniform2iv(this.addr,A)}function Cd(n,A){n.uniform3iv(this.addr,A)}function Qd(n,A){n.uniform4iv(this.addr,A)}function md(n,A){n.uniform1uiv(this.addr,A)}function Dd(n,A){n.uniform2uiv(this.addr,A)}function Md(n,A){n.uniform3uiv(this.addr,A)}function xd(n,A){n.uniform4uiv(this.addr,A)}function vd(n,A,t){let e=this.cache,i=A.length,s=Wr(t,i);Ct(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));let r;this.type===n.SAMPLER_2D_SHADOW?r=Jr(Tl):r=_l;for(let o=0;o!==i;++o)t.setTexture2D(A[o]||r,s[o])}function Fd(n,A,t){let e=this.cache,i=A.length,s=Wr(t,i);Ct(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));for(let r=0;r!==i;++r)t.setTexture3D(A[r]||Rl,s[r])}function Sd(n,A,t){let e=this.cache,i=A.length,s=Wr(t,i);Ct(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jr(bl):r=Pl;for(let o=0;o!==i;++o)t.setTextureCube(A[o]||r,s[o])}function Id(n,A,t){let e=this.cache,i=A.length,s=Wr(t,i);Ct(e,s)||(n.uniform1iv(this.addr,s),Qt(e,s));for(let r=0;r!==i;++r)t.setTexture2DArray(A[r]||Ul,s[r])}function yd(n){switch(n){case 5126:return Bd;case 35664:return hd;case 35665:return ud;case 35666:return gd;case 35674:return dd;case 35675:return fd;case 35676:return Ed;case 5124:case 35670:return pd;case 35667:case 35671:return wd;case 35668:case 35672:return Cd;case 35669:case 35673:return Qd;case 5125:return md;case 36294:return Dd;case 36295:return Md;case 36296:return xd;case 35678:case 36198:case 36298:case 36306:case 35682:return vd;case 35679:case 36299:case 36307:return Fd;case 35680:case 36300:case 36308:case 36293:return Sd;case 36289:case 36303:case 36311:case 36292:return Id}}var Ca=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.setValue=ld(t.type)}},Qa=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yd(t.type)}},ma=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,e){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(A,t[o.id],e)}}},Ea=/(\w+)(\])?(\[|\.)?/g;function dl(n,A){n.seq.push(A),n.map[A.id]=A}function _d(n,A,t){let e=n.name,i=e.length;for(Ea.lastIndex=0;;){let s=Ea.exec(e),r=Ea.lastIndex,o=s[1],a=s[2]==="]",c=s[3];if(a&&(o=o|0),c===void 0||c==="["&&r+2===i){dl(t,c===void 0?new Ca(o,n,A):new Qa(o,n,A));break}else{let u=t.map[o];u===void 0&&(u=new ma(o),dl(t,u)),t=u}}}var Ln=class{constructor(A,t){this.seq=[],this.map={};let e=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let r=0;r<e;++r){let o=A.getActiveUniform(t,r),a=A.getUniformLocation(t,o.name);_d(o,a,this)}let i=[],s=[];for(let r of this.seq)r.type===A.SAMPLER_2D_SHADOW||r.type===A.SAMPLER_CUBE_SHADOW||r.type===A.SAMPLER_2D_ARRAY_SHADOW?i.push(r):s.push(r);i.length>0&&(this.seq=i.concat(s))}setValue(A,t,e,i){let s=this.map[t];s!==void 0&&s.setValue(A,e,i)}setOptional(A,t,e){let i=t[e];i!==void 0&&this.setValue(A,e,i)}static upload(A,t,e,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=e[o.id];a.needsUpdate!==!1&&o.setValue(A,a.value,i)}}static seqWithValue(A,t){let e=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in t&&e.push(r)}return e}};function fl(n,A,t){let e=n.createShader(A);return n.shaderSource(e,t),n.compileShader(e),e}var Td=37297,bd=0;function Ud(n,A){let t=n.split(`
`),e=[],i=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let r=i;r<s;r++){let o=r+1;e.push(`${o===A?">":" "} ${o}: ${t[r]}`)}return e.join(`
`)}var El=new OA;function Rd(n){JA._getMatrix(El,JA.workingColorSpace,n);let A=`mat3( ${El.elements.map(t=>t.toFixed(4))} )`;switch(JA.getTransfer(n)){case ei:return[A,"LinearTransferOETF"];case tt:return[A,"sRGBTransferOETF"];default:return TA("WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function pl(n,A,t){let e=n.getShaderParameter(A,n.COMPILE_STATUS),s=(n.getShaderInfoLog(A)||"").trim();if(e&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ud(n.getShaderSource(A),o)}else return s}function Pd(n,A){let t=Rd(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nd={[Go]:"Linear",[ko]:"Reinhard",[Ho]:"Cineon",[Yo]:"ACESFilmic",[Vo]:"AgX",[Wo]:"Neutral",[zo]:"Custom"};function Od(n,A){let t=Nd[A];return t===void 0?(TA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hr=new b;function Ld(){JA.getLuminanceCoefficients(Hr);let n=Hr.x.toFixed(4),A=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gd(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function kd(n){let A=[];for(let t in n){let e=n[t];e!==!1&&A.push("#define "+t+" "+e)}return A.join(`
`)}function Hd(n,A){let t={},e=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<e;i++){let s=n.getActiveAttrib(A,i),r=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:n.getAttribLocation(A,r),locationSize:o}}return t}function ki(n){return n!==""}function wl(n,A){let t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function Cl(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var Yd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(n){return n.replace(Yd,zd)}function zd(n,A){let t=HA[A];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return Da(t)}var Vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(n){return n.replace(Vd,Wd)}function Wd(n,A,t,e){let i="";for(let s=parseInt(A);s<parseInt(t);s++)i+=e.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ml(n){let A=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?A+=`
#define HIGH_PRECISION`:n.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}var Jd={[Ii]:"SHADOWMAP_TYPE_PCF",[Pn]:"SHADOWMAP_TYPE_VSM"};function Kd(n){return Jd[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xd={[Je]:"ENVMAP_MODE_REFRACTION"};function Zd(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xd[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qd={[tr]:"ENVMAP_BLENDING_MULTIPLY",[Gc]:"ENVMAP_BLENDING_MIX",[kc]:"ENVMAP_BLENDING_ADD"};function jd(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qd[n.combine]||"ENVMAP_BLENDING_NONE"}function $d(n,A,t,e){let i=n.getContext(),s=t.defines,r=t.vertexShader,o=t.fragmentShader,a=Kd(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Zd(t),u=jd(t),B=Gd(t),g=kd(s),E=i.createProgram(),C,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ki).join(`
`),C.length>0&&(C+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ki).join(`
`),f.length>0&&(f+=`
`)):(C=[ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),f=[ml(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qt?"#define TONE_MAPPING":"",t.toneMapping!==qt?HA.tonemapping_pars_fragment:"",t.toneMapping!==qt?Od("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",HA.colorspace_pars_fragment,Pd("linearToOutputTexel",t.outputColorSpace),Ld(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ki).join(`
`)),r=Da(r),r=wl(r,t),r=Cl(r,t),o=Da(o),o=wl(o,t),o=Cl(o,t),r=Ql(r),o=Ql(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,C=[B,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,f=["#define varying in",t.glslVersion===ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=d+C+r,S=d+f+o,x=fl(i,i.VERTEX_SHADER,M),v=fl(i,i.FRAGMENT_SHADER,S);i.attachShader(E,x),i.attachShader(E,v),t.index0AttributeName!==void 0?i.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(E,0,"position"),i.linkProgram(E);function D(I){if(n.debug.checkShaderErrors){let R=i.getProgramInfoLog(E)||"",H=i.getShaderInfoLog(x)||"",T=i.getShaderInfoLog(v)||"",G=R.trim(),V=H.trim(),j=T.trim(),k=!0,$=!0;if(i.getProgramParameter(E,i.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,E,x,v);else{let O=pl(i,x,"vertex"),z=pl(i,v,"fragment");yA("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(E,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+O+`
`+z)}else G!==""?TA("WebGLProgram: Program Info Log:",G):(V===""||j==="")&&($=!1);$&&(I.diagnostics={runnable:k,programLog:G,vertexShader:{log:V,prefix:C},fragmentShader:{log:j,prefix:f}})}i.deleteShader(x),i.deleteShader(v),h=new Ln(i,E),Q=Hd(i,E)}let h;this.getUniforms=function(){return h===void 0&&D(this),h};let Q;this.getAttributes=function(){return Q===void 0&&D(this),Q};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(E,Td)),U},this.destroy=function(){e.releaseStatesOfProgram(this),i.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bd++,this.cacheKey=A,this.usedTimes=1,this.program=E,this.vertexShader=x,this.fragmentShader=v,this}var Af=0,Ma=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,t,e){let i=this._getShaderCacheForMaterial(A);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(e)===!1&&(i.add(e),e.usedTimes++),this}remove(A){let t=this.materialCache.get(A);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let t=this.materialCache,e=t.get(A);return e===void 0&&(e=new Set,t.set(A,e)),e}_getShaderStage(A){let t=this.shaderCache,e=t.get(A);return e===void 0&&(e=new xa(A),t.set(A,e)),e}},xa=class{constructor(A){this.id=Af++,this.code=A,this.usedTimes=0}};function tf(n){return n===Ke||n===Pi||n===Ni}function ef(n,A,t,e,i,s){let r=new _n,o=new Ma,a=new Set,c=[],l=new Map,u=e.logarithmicDepthBuffer,B={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return a.add(h),h===0?"uv":`uv${h}`}function E(h,Q,U,I,R,H){let T=I.fog,G=R.geometry,V=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?I.environment:null,j=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,k=A.get(h.envMap||V,j),$=B[h.type],O=e.precision;h.precision!==null&&(O=e.getMaxPrecision(h.precision),O!==h.precision&&TA("WebGLProgram.getParameters:",h.precision,"not supported, using",O,"instead."));let z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,iA=z!==void 0?z.length:0,Z=0;G.morphAttributes.position!==void 0&&(Z=1),G.morphAttributes.normal!==void 0&&(Z=2),G.morphAttributes.color!==void 0&&(Z=3);let RA,W,rA,pA;if($){let dA=me[$];RA=dA.vertexShader,W=dA.fragmentShader}else{RA=h.vertexShader,W=h.fragmentShader;let dA=o.getVertexShaderStage(h),kA=o.getFragmentShaderStage(h);o.update(h,dA,kA),rA=dA.id,pA=kA.id}let vA=n.getRenderTarget(),uA=n.state.buffers.depth.getReversed(),wA=R.isInstancedMesh===!0,ut=R.isBatchedMesh===!0,SA=!!h.map,KA=!!h.matcap,$A=!!k,GA=$A&&k.isPMREMTexture===!0,gt=!!h.aoMap,rt=!!h.lightMap,Ot=!!h.bumpMap&&h.wireframe===!1,qA=!!h.normalMap,Tt=!!h.displacementMap,PA=!!h.emissiveMap,YA=!!h.metalnessMap,ot=!!h.roughnessMap,it=h.anisotropy>0,_=h.clearcoat>0,Lt=h.diffuseRoughness>0,At=h.dispersion>0,nt=h.retroreflectivity>0,AA=h.iridescence>0,ZA=h.sheen>0,IA=h.transmission>0,NA=it&&!!h.anisotropyMap,m=_&&!!h.clearcoatMap,p=_&&!!h.clearcoatNormalMap,P=_&&!!h.clearcoatRoughnessMap,tA=Lt&&!!h.diffuseRoughnessMap,q=AA&&!!h.iridescenceMap,oA=AA&&!!h.iridescenceThicknessMap,cA=ZA&&!!h.sheenColorMap,K=ZA&&!!h.sheenRoughnessMap,X=!!h.specularMap,aA=!!h.specularColorMap,CA=!!h.specularIntensityMap,F=IA&&!!h.transmissionMap,J=IA&&!!h.thicknessMap,eA=!!h.gradientMap,sA=!!h.alphaMap,hA=h.alphaTest>0,gA=!!h.alphaHash,_A=!!h.extensions,nA=qt;h.toneMapped&&(vA===null||vA.isXRRenderTarget===!0)&&(nA=n.toneMapping);let LA=GA?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,xA={shaderID:$,shaderType:h.type,shaderName:h.name,vertexShader:RA,fragmentShader:W,defines:h.defines,customVertexShaderID:rA,customFragmentShaderID:pA,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:O,batching:ut,batchingColor:ut&&R._colorsTexture!==null,instancing:wA,instancingColor:wA&&R.instanceColor!==null,instancingMorph:wA&&R.morphTexture!==null,outputColorSpace:vA===null?n.outputColorSpace:vA.isXRRenderTarget===!0?vA.texture.colorSpace:JA.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:SA,matcap:KA,envMap:$A,envMapMode:$A&&k.mapping,envMapPMREM:GA,envMapMaxLod:GA?LA.length-1:null,envMapSize:GA?LA[0].width:null,aoMap:gt,lightMap:rt,bumpMap:Ot,normalMap:qA,displacementMap:Tt,emissiveMap:PA,normalMapObjectSpace:qA&&h.normalMapType===zc,normalMapTangentSpace:qA&&h.normalMapType===Oi,packedNormalMap:qA&&h.normalMapType===Oi&&tf(h.normalMap.format),metalnessMap:YA,roughnessMap:ot,anisotropy:it,anisotropyMap:NA,clearcoat:_,clearcoatMap:m,clearcoatNormalMap:p,clearcoatRoughnessMap:P,diffuseRoughness:Lt,diffuseRoughnessMap:tA,dispersion:At,retroreflection:nt,iridescence:AA,iridescenceMap:q,iridescenceThicknessMap:oA,sheen:ZA,sheenColorMap:cA,sheenRoughnessMap:K,specularMap:X,specularColorMap:aA,specularIntensityMap:CA,transmission:IA,transmissionMap:F,thicknessMap:J,gradientMap:eA,opaque:h.transparent===!1&&h.blending===Nn&&h.alphaToCoverage===!1,alphaMap:sA,alphaTest:hA,alphaHash:gA,combine:h.combine,mapUv:SA&&g(h.map.channel),aoMapUv:gt&&g(h.aoMap.channel),lightMapUv:rt&&g(h.lightMap.channel),bumpMapUv:Ot&&g(h.bumpMap.channel),normalMapUv:qA&&g(h.normalMap.channel),displacementMapUv:Tt&&g(h.displacementMap.channel),emissiveMapUv:PA&&g(h.emissiveMap.channel),metalnessMapUv:YA&&g(h.metalnessMap.channel),roughnessMapUv:ot&&g(h.roughnessMap.channel),anisotropyMapUv:NA&&g(h.anisotropyMap.channel),clearcoatMapUv:m&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:p&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tA&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:q&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:oA&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:cA&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(h.sheenRoughnessMap.channel),specularMapUv:X&&g(h.specularMap.channel),specularColorMapUv:aA&&g(h.specularColorMap.channel),specularIntensityMapUv:CA&&g(h.specularIntensityMap.channel),transmissionMapUv:F&&g(h.transmissionMap.channel),thicknessMapUv:J&&g(h.thicknessMap.channel),alphaMapUv:sA&&g(h.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(qA||it),vertexNormals:!!G.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!G.attributes.uv&&(SA||sA),fog:!!T,useFog:h.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||G.attributes.normal===void 0&&qA===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:uA,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:iA,morphTextureStride:Z,numSunLights:Q.sun.length,numDirLights:Q.directional.length,numPointLights:Q.point.length,numSpotLights:Q.spot.length,numSpotLightMaps:Q.spotLightMap.length,numRectAreaLights:Q.rectArea.length,numHemiLights:Q.hemi.length,numSunLightShadows:Q.sunShadowMap.length,numDirLightShadows:Q.directionalShadowMap.length,numPointLightShadows:Q.pointShadowMap.length,numSpotLightShadows:Q.spotShadowMap.length,numSpotLightShadowsWithMaps:Q.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(dA=>dA.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:nA,decodeVideoTexture:SA&&h.map.isVideoTexture===!0&&JA.getTransfer(h.map.colorSpace)===tt,decodeVideoTextureEmissive:PA&&h.emissiveMap.isVideoTexture===!0&&JA.getTransfer(h.emissiveMap.colorSpace)===tt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===we,flipSided:h.side===xt,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:_A&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_A&&h.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return xA.vertexUv1s=a.has(1),xA.vertexUv2s=a.has(2),xA.vertexUv3s=a.has(3),a.clear(),xA}function C(h){let Q=[];if(h.shaderID?Q.push(h.shaderID):(Q.push(h.customVertexShaderID),Q.push(h.customFragmentShaderID)),h.defines!==void 0)for(let U in h.defines)Q.push(U),Q.push(h.defines[U]);return h.isRawShaderMaterial===!1&&(f(Q,h),d(Q,h)),Q.push(h.customProgramCacheKey),Q.join()}function f(h,Q){h.push(Q.precision),h.push(Q.outputColorSpace),h.push(Q.envMapMode),h.push(Q.envMapPMREM),h.push(Q.envMapMaxLod),h.push(Q.envMapSize),h.push(Q.mapUv),h.push(Q.alphaMapUv),h.push(Q.lightMapUv),h.push(Q.aoMapUv),h.push(Q.bumpMapUv),h.push(Q.normalMapUv),h.push(Q.displacementMapUv),h.push(Q.emissiveMapUv),h.push(Q.metalnessMapUv),h.push(Q.roughnessMapUv),h.push(Q.anisotropyMapUv),h.push(Q.clearcoatMapUv),h.push(Q.clearcoatNormalMapUv),h.push(Q.clearcoatRoughnessMapUv),h.push(Q.diffuseRoughnessMapUv),h.push(Q.iridescenceMapUv),h.push(Q.iridescenceThicknessMapUv),h.push(Q.sheenColorMapUv),h.push(Q.sheenRoughnessMapUv),h.push(Q.specularMapUv),h.push(Q.specularColorMapUv),h.push(Q.specularIntensityMapUv),h.push(Q.transmissionMapUv),h.push(Q.thicknessMapUv),h.push(Q.combine),h.push(Q.fogExp2),h.push(Q.sizeAttenuation),h.push(Q.morphTargetsCount),h.push(Q.numSunLights),h.push(Q.numDirLights),h.push(Q.numPointLights),h.push(Q.numSpotLights),h.push(Q.numSpotLightMaps),h.push(Q.numHemiLights),h.push(Q.numRectAreaLights),h.push(Q.numSunLightShadows),h.push(Q.numDirLightShadows),h.push(Q.numPointLightShadows),h.push(Q.numSpotLightShadows),h.push(Q.numSpotLightShadowsWithMaps),h.push(Q.numLightProbeGrids),h.push(Q.shadowMapType),h.push(Q.toneMapping),h.push(Q.numClippingPlanes),h.push(Q.numClipIntersection),h.push(Q.depthPacking)}function d(h,Q){r.disableAll(),Q.instancing&&r.enable(0),Q.instancingColor&&r.enable(1),Q.instancingMorph&&r.enable(2),Q.matcap&&r.enable(3),Q.envMap&&r.enable(4),Q.normalMapObjectSpace&&r.enable(5),Q.normalMapTangentSpace&&r.enable(6),Q.clearcoat&&r.enable(7),Q.iridescence&&r.enable(8),Q.alphaTest&&r.enable(9),Q.vertexColors&&r.enable(10),Q.vertexAlphas&&r.enable(11),Q.vertexUv1s&&r.enable(12),Q.vertexUv2s&&r.enable(13),Q.vertexUv3s&&r.enable(14),Q.vertexTangents&&r.enable(15),Q.anisotropy&&r.enable(16),Q.alphaHash&&r.enable(17),Q.batching&&r.enable(18),Q.dispersion&&r.enable(19),Q.retroreflection&&r.enable(24),Q.diffuseRoughness&&r.enable(25),Q.batchingColor&&r.enable(20),Q.gradientMap&&r.enable(21),Q.packedNormalMap&&r.enable(22),Q.vertexNormals&&r.enable(23),h.push(r.mask),r.disableAll(),Q.fog&&r.enable(0),Q.useFog&&r.enable(1),Q.flatShading&&r.enable(2),Q.logarithmicDepthBuffer&&r.enable(3),Q.reversedDepthBuffer&&r.enable(4),Q.skinning&&r.enable(5),Q.morphTargets&&r.enable(6),Q.morphNormals&&r.enable(7),Q.morphColors&&r.enable(8),Q.premultipliedAlpha&&r.enable(9),Q.shadowMapEnabled&&r.enable(10),Q.doubleSided&&r.enable(11),Q.flipSided&&r.enable(12),Q.useDepthPacking&&r.enable(13),Q.dithering&&r.enable(14),Q.transmission&&r.enable(15),Q.sheen&&r.enable(16),Q.opaque&&r.enable(17),Q.pointsUvs&&r.enable(18),Q.decodeVideoTexture&&r.enable(19),Q.decodeVideoTextureEmissive&&r.enable(20),Q.alphaToCoverage&&r.enable(21),Q.numLightProbeGrids>0&&r.enable(22),Q.hasPositionAttribute&&r.enable(23),h.push(r.mask)}function M(h){let Q=B[h.type],U;if(Q){let I=me[Q];U=nl.clone(I.uniforms)}else U=h.uniforms;return U}function S(h,Q){let U=l.get(Q);return U!==void 0?++U.usedTimes:(U=new $d(n,Q,h,i),c.push(U),l.set(Q,U)),U}function x(h){if(--h.usedTimes===0){let Q=c.indexOf(h);c[Q]=c[c.length-1],c.pop(),l.delete(h.cacheKey),h.destroy()}}function v(h){o.remove(h)}function D(){o.dispose()}return{getParameters:E,getProgramCacheKey:C,getUniforms:M,acquireProgram:S,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:D}}function nf(){let n=new WeakMap;function A(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{has:A,get:t,remove:e,update:i,dispose:s}}function sf(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.materialVariant!==A.materialVariant?n.materialVariant-A.materialVariant:n.z!==A.z?n.z-A.z:n.id-A.id}function Dl(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function Ml(){let n=[],A=0,t=[],e=[],i=[];function s(){A=0,t.length=0,e.length=0,i.length=0}function r(B){let g=0;return B.isInstancedMesh&&(g+=2),B.isSkinnedMesh&&(g+=1),g}function o(B,g,E,C,f,d){let M=n[A];return M===void 0?(M={id:B.id,object:B,geometry:g,material:E,materialVariant:r(B),groupOrder:C,renderOrder:B.renderOrder,z:f,group:d},n[A]=M):(M.id=B.id,M.object=B,M.geometry=g,M.material=E,M.materialVariant=r(B),M.groupOrder=C,M.renderOrder=B.renderOrder,M.z=f,M.group=d),A++,M}function a(B,g,E,C,f,d,M){M.reversedDepth===!0&&(f=-f);let S=o(B,g,E,C,f,d);E.transmission>0?e.push(S):E.transparent===!0?i.push(S):t.push(S)}function c(B,g,E,C,f,d){let M=o(B,g,E,C,f,d);E.transmission>0?e.unshift(M):E.transparent===!0?i.unshift(M):t.unshift(M)}function l(B,g){t.length>1&&t.sort(B||sf),e.length>1&&e.sort(g||Dl),i.length>1&&i.sort(g||Dl)}function u(){for(let B=A,g=n.length;B<g;B++){let E=n[B];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:e,transparent:i,init:s,push:a,unshift:c,finish:u,sort:l}}function rf(){let n=new WeakMap;function A(e,i){let s=n.get(e),r;return s===void 0?(r=new Ml,n.set(e,[r])):i>=s.length?(r=new Ml,s.push(r)):r=s[i],r}function t(){n=new WeakMap}return{get:A,dispose:t}}function of(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={direction:new b,color:new bA};break;case"SpotLight":t={position:new b,direction:new b,color:new bA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new bA,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new bA,groundColor:new bA};break;case"RectAreaLight":t={color:new bA,position:new b,halfWidth:new b,halfHeight:new b};break}return n[A.id]=t,t}}}function af(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new MA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new MA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new MA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=t,t}}}var cf=0;function lf(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function Bf(n){let A=new of,t=af(),e={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new b,s=new et,r=new et;function o(c){let l=0,u=0,B=0,g=0,E=0,C=0,f=0,d=0,M=0,S=0,x=0,v=0,D=0,h=0,Q=0,U=0;c.sort(lf);for(let R=0,H=c.length;R<H;R++){let T=c[R],G=T.color,V=T.intensity,j=T.distance,k=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ke?k=T.shadow.map.texture:k=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)l+=G.r*V,u+=G.g*V,B+=G.b*V;else if(T.isSunLight){let $=A.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,z=t.get(T);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),e.sunShadow[E]=z,e.sunShadowMap[E]=k;let iA=O.getViewportCount();for(let Z=0;Z<iA;Z++)e.sunShadowMatrix[C+Z]=O.getMatrix(Z),e.sunShadowCascade[C+Z]=O._cascadeData[Z];C+=iA,E++}e.sun[g]=$,g++}else if(T.isDirectionalLight){let $=A.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,z=t.get(T);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,e.directionalShadow[f]=z,e.directionalShadowMap[f]=k,e.directionalShadowMatrix[f]=T.shadow.matrix,v++}e.directional[f]=$,f++}else if(T.isSpotLight){let $=A.get(T);$.position.setFromMatrixPosition(T.matrixWorld),$.color.copy(G).multiplyScalar(V),$.distance=j,$.coneCos=Math.cos(T.angle),$.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),$.decay=T.decay,e.spot[M]=$;let O=T.shadow;if(T.map&&(e.spotLightMap[Q]=T.map,Q++,O.updateMatrices(T),T.castShadow&&U++),e.spotLightMatrix[M]=O.matrix,T.castShadow){let z=t.get(T);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,e.spotShadow[M]=z,e.spotShadowMap[M]=k,h++}M++}else if(T.isRectAreaLight){let $=A.get(T);$.color.copy(G).multiplyScalar(V),$.halfWidth.set(T.width*.5,0,0),$.halfHeight.set(0,T.height*.5,0),e.rectArea[S]=$,S++}else if(T.isPointLight){let $=A.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),$.distance=T.distance,$.decay=T.decay,T.castShadow){let O=T.shadow,z=t.get(T);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,e.pointShadow[d]=z,e.pointShadowMap[d]=k,e.pointShadowMatrix[d]=T.shadow.matrix,D++}e.point[d]=$,d++}else if(T.isHemisphereLight){let $=A.get(T);$.skyColor.copy(T.color).multiplyScalar(V),$.groundColor.copy(T.groundColor).multiplyScalar(V),e.hemi[x]=$,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=fA.LTC_FLOAT_1,e.rectAreaLTC2=fA.LTC_FLOAT_2):(e.rectAreaLTC1=fA.LTC_HALF_1,e.rectAreaLTC2=fA.LTC_HALF_2)),e.ambient[0]=l,e.ambient[1]=u,e.ambient[2]=B;let I=e.hash;(I.sunLength!==g||I.directionalLength!==f||I.pointLength!==d||I.spotLength!==M||I.rectAreaLength!==S||I.hemiLength!==x||I.numSunShadows!==E||I.numDirectionalShadows!==v||I.numPointShadows!==D||I.numSpotShadows!==h||I.numSpotMaps!==Q)&&(e.sun.length=g,e.directional.length=f,e.spot.length=M,e.rectArea.length=S,e.point.length=d,e.hemi.length=x,e.sunShadow.length=E,e.sunShadowMap.length=E,e.sunShadowMatrix.length=C,e.sunShadowCascade.length=C,e.directionalShadow.length=v,e.directionalShadowMap.length=v,e.directionalShadowMatrix.length=v,e.pointShadow.length=D,e.pointShadowMap.length=D,e.pointShadowMatrix.length=D,e.spotShadow.length=h,e.spotShadowMap.length=h,e.spotLightMatrix.length=h+Q-U,e.spotLightMap.length=Q,e.numSpotLightShadowsWithMaps=U,I.sunLength=g,I.directionalLength=f,I.pointLength=d,I.spotLength=M,I.rectAreaLength=S,I.hemiLength=x,I.numSunShadows=E,I.numDirectionalShadows=v,I.numPointShadows=D,I.numSpotShadows=h,I.numSpotMaps=Q,e.version=cf++)}function a(c,l){let u=0,B=0,g=0,E=0,C=0,f=0,d=l.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let x=c[M];if(x.isSunLight){let v=e.sun[u];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(d),u++}else if(x.isDirectionalLight){let v=e.directional[B];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(d),B++}else if(x.isSpotLight){let v=e.spot[E];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(d),E++}else if(x.isRectAreaLight){let v=e.rectArea[C];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),r.identity(),s.copy(x.matrixWorld),s.premultiply(d),r.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),C++}else if(x.isPointLight){let v=e.point[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(d),g++}else if(x.isHemisphereLight){let v=e.hemi[f];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(d),f++}}}return{setup:o,setupView:a,state:e}}function xl(n){let A=new Bf(n),t=[],e=[],i=[];function s(u){l.camera=u,t.length=0,e.length=0,i.length=0}function r(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){e.push(u)}function a(){A.setup(t),i.sort((u,B)=>u.priority-B.priority||u.id-B.id)}function c(u){A.setupView(t,u)}let l={lightsArray:t,shadowsArray:e,lightProbeGridArray:i,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hf(n){let A=new WeakMap;function t(i,s=0){let r=A.get(i),o;return r===void 0?(o=new xl(n),A.set(i,[o])):s>=r.length?(o=new xl(n),r.push(o)):o=r[s],o}function e(){A=new WeakMap}return{get:t,dispose:e}}var uf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gf=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,df=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],ff=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],vl=new et,Gi=new b,pa=new b;function Ef(n,A,t){let e=new Ge,i=new MA,s=new MA,r=new ct,o=new ks,a=new Hs,c={},l=t.maxTextureSize,u={[We]:xt,[xt]:We,[we]:we},B=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new MA},radius:{value:4}},vertexShader:uf,fragmentShader:gf}),g=B.clone();g.defines.HORIZONTAL_PASS=1;let E=new zt;E.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new ht(E,B),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ii;let d=this.type;this.render=function(D,h,Q){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||D.length===0)return;this.type===Qc&&(TA("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ii);let U=n.getRenderTarget(),I=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),H=n.state;H.setBlending(rn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let T=d!==this.type;T&&h.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=D.length;G<V;G++){let j=D[G],k=j.shadow;if(k===void 0){TA("WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let $=k.getFrameExtents();i.multiply($),s.copy(k.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/$.x),i.x=s.x*$.x,k.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/$.y),i.y=s.y*$.y,k.mapSize.y=s.y));let O=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||T===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Pn){if(j.isPointLight){TA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Yt(i.x,i.y,{format:Ke,type:re,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),k.map.texture.name=j.name+".shadowMap",k.map.depthTexture=new ye(i.x,i.y,Wt),k.map.depthTexture.name=j.name+".shadowMapDepth",k.map.depthTexture.format=ue,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=dt,k.map.depthTexture.magFilter=dt}else j.isPointLight?(k.map=new Hi(i.x),k.map.depthTexture=new ui(i.x,se)):(k.map=new Yt(i.x,i.y),k.map.depthTexture=new ye(i.x,i.y,se)),k.map.depthTexture.name=j.name+".shadowMap",k.map.depthTexture.format=ue,this.type===Ii?(k.map.depthTexture.compareFunction=O?ea:ta,k.map.depthTexture.minFilter=Pt,k.map.depthTexture.magFilter=Pt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=dt,k.map.depthTexture.magFilter=dt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();j.isPointLight!==!0&&k.updateMatrices(j,Q);let iA=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:Q.layers;for(let Z=0;Z<z;Z++){let RA=k.getCamera(Z);if(j.isPointLight){let W=k.camera,rA=k.matrix,pA=j.distance||W.far;pA!==W.far&&(W.far=pA,W.updateProjectionMatrix()),Gi.setFromMatrixPosition(j.matrixWorld),W.position.copy(Gi),pa.copy(W.position),pa.add(df[Z]),W.up.copy(ff[Z]),W.lookAt(pa),W.updateMatrixWorld(),rA.makeTranslation(-Gi.x,-Gi.y,-Gi.z),vl.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(vl,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(k.map),n.clear());let W=k.getViewport(Z);r.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),H.viewport(r)}e=k.getFrustum(Z),x(h,Q,RA,j,iA,this.type)}k.isPointLightShadow!==!0&&this.type===Pn&&M(k,Q),k.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(U,I,R)};function M(D,h){let Q=A.update(C);B.defines.VSM_SAMPLES!==D.blurSamples&&(B.defines.VSM_SAMPLES=D.blurSamples,g.defines.VSM_SAMPLES=D.blurSamples,B.needsUpdate=!0,g.needsUpdate=!0),D.mapPass===null?D.mapPass=new Yt(i.x,i.y,{format:Ke,type:re}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),B.uniforms.shadow_pass.value=D.map.depthTexture,B.uniforms.resolution.value.set(D.map.width,D.map.height),B.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(h,null,Q,B,C,null),g.uniforms.shadow_pass.value=D.mapPass.texture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(h,null,Q,g,C,null)}function S(D,h,Q,U){let I=null,R=Q.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(R!==void 0)I=R;else if(I=Q.isPointLight===!0?a:o,n.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let H=I.uuid,T=h.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let V=G[T];V===void 0&&(V=I.clone(),G[T]=V,h.addEventListener("dispose",v)),I=V}if(I.visible=h.visible,I.wireframe=h.wireframe,U===Pn?I.side=h.shadowSide!==null?h.shadowSide:h.side:I.side=h.shadowSide!==null?h.shadowSide:u[h.side],I.alphaMap=h.alphaMap,I.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,I.map=h.map,I.clipShadows=h.clipShadows,I.clippingPlanes=h.clippingPlanes,I.clipIntersection=h.clipIntersection,I.displacementMap=h.displacementMap,I.displacementScale=h.displacementScale,I.displacementBias=h.displacementBias,I.wireframeLinewidth=h.wireframeLinewidth,I.linewidth=h.linewidth,Q.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=n.properties.get(I);H.light=Q}return I}function x(D,h,Q,U,I,R){if(D.visible===!1)return;if(D.layers.test(I)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&R===Pn)&&(!D.frustumCulled||D.intersectsFrustum(e))){D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld);let G=A.update(D),V=D.material;if(Array.isArray(V)){let j=G.groups;for(let k=0,$=j.length;k<$;k++){let O=j[k],z=V[O.materialIndex];if(z&&z.visible){let iA=S(D,z,U,R);D.onBeforeShadow(n,D,h,Q,G,iA,O),n.renderBufferDirect(Q,null,G,iA,D,O),D.onAfterShadow(n,D,h,Q,G,iA,O)}}}else if(V.visible){let j=S(D,V,U,R);D.onBeforeShadow(n,D,h,Q,G,j,null),n.renderBufferDirect(Q,null,G,j,D,null),D.onAfterShadow(n,D,h,Q,G,j,null)}}let T=D.children;for(let G=0,V=T.length;G<V;G++)x(T[G],h,Q,U,I,R)}function v(D){D.target.removeEventListener("dispose",v);for(let Q in c){let U=c[Q],I=D.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function pf(n,A){function t(){let F=!1,J=new ct,eA=null,sA=new ct(0,0,0,0);return{setMask:function(hA){eA!==hA&&!F&&(n.colorMask(hA,hA,hA,hA),eA=hA)},setLocked:function(hA){F=hA},setClear:function(hA,gA,_A,nA,LA){LA===!0&&(hA*=nA,gA*=nA,_A*=nA),J.set(hA,gA,_A,nA),sA.equals(J)===!1&&(n.clearColor(hA,gA,_A,nA),sA.copy(J))},reset:function(){F=!1,eA=null,sA.set(-1,0,0,0)}}}function e(){let F=!1,J=!1,eA=null,sA=null,hA=null;return{setReversed:function(gA){if(J!==gA){let _A=A.get("EXT_clip_control");gA?_A.clipControlEXT(_A.LOWER_LEFT_EXT,_A.ZERO_TO_ONE_EXT):_A.clipControlEXT(_A.LOWER_LEFT_EXT,_A.NEGATIVE_ONE_TO_ONE_EXT),J=gA;let nA=hA;hA=null,this.setClear(nA)}},getReversed:function(){return J},setTest:function(gA){gA?uA(n.DEPTH_TEST):wA(n.DEPTH_TEST)},setMask:function(gA){eA!==gA&&!F&&(n.depthMask(gA),eA=gA)},setFunc:function(gA){if(J&&(gA=tl[gA]),sA!==gA){switch(gA){case ws:n.depthFunc(n.NEVER);break;case Cs:n.depthFunc(n.ALWAYS);break;case Qs:n.depthFunc(n.LESS);break;case vn:n.depthFunc(n.LEQUAL);break;case ms:n.depthFunc(n.EQUAL);break;case Ds:n.depthFunc(n.GEQUAL);break;case Ms:n.depthFunc(n.GREATER);break;case xs:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}sA=gA}},setLocked:function(gA){F=gA},setClear:function(gA){hA!==gA&&(hA=gA,J&&(gA=1-gA),n.clearDepth(gA))},reset:function(){F=!1,eA=null,sA=null,hA=null,J=!1}}}function i(){let F=!1,J=null,eA=null,sA=null,hA=null,gA=null,_A=null,nA=null,LA=null;return{setTest:function(xA){F||(xA?uA(n.STENCIL_TEST):wA(n.STENCIL_TEST))},setMask:function(xA){J!==xA&&!F&&(n.stencilMask(xA),J=xA)},setFunc:function(xA,dA,kA){(eA!==xA||sA!==dA||hA!==kA)&&(n.stencilFunc(xA,dA,kA),eA=xA,sA=dA,hA=kA)},setOp:function(xA,dA,kA){(gA!==xA||_A!==dA||nA!==kA)&&(n.stencilOp(xA,dA,kA),gA=xA,_A=dA,nA=kA)},setLocked:function(xA){F=xA},setClear:function(xA){LA!==xA&&(n.clearStencil(xA),LA=xA)},reset:function(){F=!1,J=null,eA=null,sA=null,hA=null,gA=null,_A=null,nA=null,LA=null}}}let s=new t,r=new e,o=new i,a={},c=new WeakMap,l={},u={},B={},g=new WeakMap,E=[],C=null,f=!1,d=null,M=null,S=null,x=null,v=null,D=null,h=null,Q=new bA(0,0,0),U=0,I=!1,R=null,H=null,T=null,G=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=$>=2);let z=null,iA={},Z=n.getParameter(n.SCISSOR_BOX),RA=n.getParameter(n.VIEWPORT),W=new ct().fromArray(Z),rA=new ct().fromArray(RA);function pA(F,J,eA,sA){let hA=new Uint8Array(4),gA=n.createTexture();n.bindTexture(F,gA),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _A=0;_A<eA;_A++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,sA,0,n.RGBA,n.UNSIGNED_BYTE,hA):n.texImage2D(J+_A,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,hA);return gA}let vA={};vA[n.TEXTURE_2D]=pA(n.TEXTURE_2D,n.TEXTURE_2D,1),vA[n.TEXTURE_CUBE_MAP]=pA(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vA[n.TEXTURE_2D_ARRAY]=pA(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vA[n.TEXTURE_3D]=pA(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),uA(n.DEPTH_TEST),r.setFunc(vn),qA(!1),Tt(Uo),uA(n.CULL_FACE),rt(rn);function uA(F){l[F]!==!0&&(n.enable(F),l[F]=!0)}function wA(F){l[F]!==!1&&(n.disable(F),l[F]=!1)}function ut(F,J){return F===n.FRAMEBUFFER?B[n.DRAW_FRAMEBUFFER]===J&&B[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),B[n.DRAW_FRAMEBUFFER]=J,B[n.READ_FRAMEBUFFER]=J,!0):B[F]===J?!1:(n.bindFramebuffer(F,J),B[F]=J,!0)}function SA(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),B[F]||null}function KA(F,J){let eA=E,sA=!1;if(F){eA=g.get(J),eA===void 0&&(eA=[],g.set(J,eA));let hA=F.textures;if(eA.length!==hA.length||eA[0]!==n.COLOR_ATTACHMENT0){for(let gA=0,_A=hA.length;gA<_A;gA++)eA[gA]=n.COLOR_ATTACHMENT0+gA;eA.length=hA.length,sA=!0}}else eA[0]!==n.BACK&&(eA[0]=n.BACK,sA=!0);sA&&n.drawBuffers(eA)}function $A(F){return C!==F?(n.useProgram(F),C=F,!0):!1}let GA={[on]:n.FUNC_ADD,[Dc]:n.FUNC_SUBTRACT,[Mc]:n.FUNC_REVERSE_SUBTRACT};GA[xc]=n.MIN,GA[vc]=n.MAX;let gt={[Fc]:n.ZERO,[Sc]:n.ONE,[Ic]:n.SRC_COLOR,[Oo]:n.SRC_ALPHA,[Rc]:n.SRC_ALPHA_SATURATE,[bc]:n.DST_COLOR,[_c]:n.DST_ALPHA,[yc]:n.ONE_MINUS_SRC_COLOR,[Lo]:n.ONE_MINUS_SRC_ALPHA,[Uc]:n.ONE_MINUS_DST_COLOR,[Tc]:n.ONE_MINUS_DST_ALPHA,[Pc]:n.CONSTANT_COLOR,[Nc]:n.ONE_MINUS_CONSTANT_COLOR,[Oc]:n.CONSTANT_ALPHA,[Lc]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(F,J,eA,sA,hA,gA,_A,nA,LA,xA){if(F===rn){f===!0&&(wA(n.BLEND),f=!1);return}if(f===!1&&(uA(n.BLEND),f=!0),F!==mc){if(F!==d||xA!==I){if((M!==on||v!==on)&&(n.blendEquation(n.FUNC_ADD),M=on,v=on),xA)switch(F){case Nn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFunc(n.ONE,n.ONE);break;case Po:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case No:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yA("WebGLState: Invalid blending: ",F);break}else switch(F){case Nn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Po:yA("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case No:yA("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yA("WebGLState: Invalid blending: ",F);break}S=null,x=null,D=null,h=null,Q.set(0,0,0),U=0,d=F,I=xA}return}hA=hA||J,gA=gA||eA,_A=_A||sA,(J!==M||hA!==v)&&(n.blendEquationSeparate(GA[J],GA[hA]),M=J,v=hA),(eA!==S||sA!==x||gA!==D||_A!==h)&&(n.blendFuncSeparate(gt[eA],gt[sA],gt[gA],gt[_A]),S=eA,x=sA,D=gA,h=_A),(nA.equals(Q)===!1||LA!==U)&&(n.blendColor(nA.r,nA.g,nA.b,LA),Q.copy(nA),U=LA),d=F,I=!1}function Ot(F,J){F.side===we?wA(n.CULL_FACE):uA(n.CULL_FACE);let eA=F.side===xt;J&&(eA=!eA),qA(eA),F.blending===Nn&&F.transparent===!1?rt(rn):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let sA=F.stencilWrite;o.setTest(sA),sA&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),YA(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?uA(n.SAMPLE_ALPHA_TO_COVERAGE):wA(n.SAMPLE_ALPHA_TO_COVERAGE)}function qA(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function Tt(F){F!==wc?(uA(n.CULL_FACE),F!==H&&(F===Uo?n.cullFace(n.BACK):F===Cc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wA(n.CULL_FACE),H=F}function PA(F){F!==T&&(k&&n.lineWidth(F),T=F)}function YA(F,J,eA){F?(uA(n.POLYGON_OFFSET_FILL),(G!==J||V!==eA)&&(G=J,V=eA,r.getReversed()&&(J=-J,eA=-eA),n.polygonOffset(J,eA))):wA(n.POLYGON_OFFSET_FILL)}function ot(F){F?uA(n.SCISSOR_TEST):wA(n.SCISSOR_TEST)}function it(F){F===void 0&&(F=n.TEXTURE0+j-1),z!==F&&(n.activeTexture(F),z=F)}function _(F,J,eA){eA===void 0&&(z===null?eA=n.TEXTURE0+j-1:eA=z);let sA=iA[eA];sA===void 0&&(sA={type:void 0,texture:void 0},iA[eA]=sA),(sA.type!==F||sA.texture!==J)&&(z!==eA&&(n.activeTexture(eA),z=eA),n.bindTexture(F,J||vA[F]),sA.type=F,sA.texture=J)}function Lt(){let F=iA[z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(F){yA("WebGLState:",F)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(F){yA("WebGLState:",F)}}function AA(){try{n.texSubImage2D(...arguments)}catch(F){yA("WebGLState:",F)}}function ZA(){try{n.texSubImage3D(...arguments)}catch(F){yA("WebGLState:",F)}}function IA(){try{n.compressedTexSubImage2D(...arguments)}catch(F){yA("WebGLState:",F)}}function NA(){try{n.compressedTexSubImage3D(...arguments)}catch(F){yA("WebGLState:",F)}}function m(){try{n.texStorage2D(...arguments)}catch(F){yA("WebGLState:",F)}}function p(){try{n.texStorage3D(...arguments)}catch(F){yA("WebGLState:",F)}}function P(){try{n.texImage2D(...arguments)}catch(F){yA("WebGLState:",F)}}function tA(){try{n.texImage3D(...arguments)}catch(F){yA("WebGLState:",F)}}function q(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function oA(F,J){u[F]!==J&&(n.pixelStorei(F,J),u[F]=J)}function cA(F){W.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function K(F){rA.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),rA.copy(F))}function X(F,J){let eA=c.get(J);eA===void 0&&(eA=new WeakMap,c.set(J,eA));let sA=eA.get(F);sA===void 0&&(sA=n.getUniformBlockIndex(J,F.name),n.uniformBlockBinding(J,sA,sA),eA.set(F,sA))}function aA(F,J,eA){let hA=c.get(J).get(F);a[hA]!==eA&&(n.bindBufferBase(n.UNIFORM_BUFFER,hA,eA),a[hA]=eA)}function CA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},u={},z=null,iA={},B={},a={},g=new WeakMap,E=[],C=null,f=!1,d=null,M=null,S=null,x=null,v=null,D=null,h=null,Q=new bA(0,0,0),U=0,I=!1,R=null,H=null,T=null,G=null,V=null,W.set(0,0,n.canvas.width,n.canvas.height),rA.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:uA,disable:wA,bindFramebuffer:ut,getBoundFramebuffer:SA,drawBuffers:KA,useProgram:$A,setBlending:rt,setMaterial:Ot,setFlipSided:qA,setCullFace:Tt,setLineWidth:PA,setPolygonOffset:YA,setScissorTest:ot,activeTexture:it,bindTexture:_,unbindTexture:Lt,compressedTexImage2D:At,compressedTexImage3D:nt,texImage2D:P,texImage3D:tA,pixelStorei:oA,getParameter:q,updateUBOMapping:X,uniformBlockBinding:aA,texStorage2D:m,texStorage3D:p,texSubImage2D:AA,texSubImage3D:ZA,compressedTexSubImage2D:IA,compressedTexSubImage3D:NA,scissor:cA,viewport:K,reset:CA}}function wf(n,A,t,e,i,s,r){let o=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new MA,l=new WeakMap,u=new Set,B,g=new WeakMap,E=new Set,C=new FinalizationRegistry(m=>E.delete(m)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(m,p){return f?new OffscreenCanvas(m,p):ni("canvas")}function M(m,p,P){let tA=1,q=NA(m);if((q.width>P||q.height>P)&&(tA=P/Math.max(q.width,q.height)),tA<1)if(typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap||typeof VideoFrame<"u"&&m instanceof VideoFrame){let oA=Math.floor(tA*q.width),cA=Math.floor(tA*q.height);B===void 0&&(B=d(oA,cA));let K=p?d(oA,cA):B;return K.width=oA,K.height=cA,K.getContext("2d").drawImage(m,0,0,oA,cA),TA("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+oA+"x"+cA+")."),K}else return"data"in m&&TA("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),m;return m}function S(m){return m.type===Wt&&(A.has("OES_texture_float_linear")===!1||A.has("EXT_color_buffer_float")===!1)?!1:m.generateMipmaps}function x(m){n.generateMipmap(m)}function v(m){return m.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:m.isWebGL3DRenderTarget?n.TEXTURE_3D:m.isWebGLArrayRenderTarget||m.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function D(m,p,P,tA,q,oA=!1){if(m!==null){if(n[m]!==void 0)return n[m];TA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+m+"'")}let cA;tA&&(cA=A.get("EXT_texture_norm16"),cA||TA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=p;if(p===n.RED&&(P===n.FLOAT&&(K=n.R32F),P===n.HALF_FLOAT&&(K=n.R16F),P===n.UNSIGNED_BYTE&&(K=n.R8),P===n.UNSIGNED_SHORT&&cA&&(K=cA.R16_EXT),P===n.SHORT&&cA&&(K=cA.R16_SNORM_EXT)),p===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(K=n.R8UI),P===n.UNSIGNED_SHORT&&(K=n.R16UI),P===n.UNSIGNED_INT&&(K=n.R32UI),P===n.BYTE&&(K=n.R8I),P===n.SHORT&&(K=n.R16I),P===n.INT&&(K=n.R32I)),p===n.RG&&(P===n.FLOAT&&(K=n.RG32F),P===n.HALF_FLOAT&&(K=n.RG16F),P===n.UNSIGNED_BYTE&&(K=n.RG8),P===n.UNSIGNED_SHORT&&cA&&(K=cA.RG16_EXT),P===n.SHORT&&cA&&(K=cA.RG16_SNORM_EXT)),p===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(K=n.RG8UI),P===n.UNSIGNED_SHORT&&(K=n.RG16UI),P===n.UNSIGNED_INT&&(K=n.RG32UI),P===n.BYTE&&(K=n.RG8I),P===n.SHORT&&(K=n.RG16I),P===n.INT&&(K=n.RG32I)),p===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(K=n.RGB8UI),P===n.UNSIGNED_SHORT&&(K=n.RGB16UI),P===n.UNSIGNED_INT&&(K=n.RGB32UI),P===n.BYTE&&(K=n.RGB8I),P===n.SHORT&&(K=n.RGB16I),P===n.INT&&(K=n.RGB32I)),p===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),P===n.UNSIGNED_INT&&(K=n.RGBA32UI),P===n.BYTE&&(K=n.RGBA8I),P===n.SHORT&&(K=n.RGBA16I),P===n.INT&&(K=n.RGBA32I)),p===n.RGB&&(P===n.UNSIGNED_SHORT&&cA&&(K=cA.RGB16_EXT),P===n.SHORT&&cA&&(K=cA.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),p===n.RGBA){let X=oA?ei:JA.getTransfer(q);P===n.FLOAT&&(K=n.RGBA32F),P===n.HALF_FLOAT&&(K=n.RGBA16F),P===n.UNSIGNED_BYTE&&(K=X===tt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&cA&&(K=cA.RGBA16_EXT),P===n.SHORT&&cA&&(K=cA.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&A.get("EXT_color_buffer_float"),K}function h(m,p){let P;return m?p===null||p===se||p===cn?P=n.DEPTH24_STENCIL8:p===Wt?P=n.DEPTH32F_STENCIL8:p===On&&(P=n.DEPTH24_STENCIL8,TA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):p===null||p===se||p===cn?P=n.DEPTH_COMPONENT24:p===Wt?P=n.DEPTH_COMPONENT32F:p===On&&(P=n.DEPTH_COMPONENT16),P}function Q(m,p){return S(m)===!0||m.isFramebufferTexture&&m.minFilter!==dt&&m.minFilter!==Pt?Math.log2(Math.max(p.width,p.height))+1:m.mipmaps.length>0?m.mipmaps.length:m.isCompressedTexture&&Array.isArray(m.image)?p.mipmaps.length:1}function U(m){let p=new WeakRef(m);e.get(m).__ref=p,E.add(p),C.register(m,p,p)}function I(m){let p=e.get(m).__ref;p!==void 0&&(E.delete(p),C.unregister(p))}function R(m){T(m.target)}function H(m){G(m.target)}function T(m){m.removeEventListener("dispose",R),I(m),j(m),m.isVideoTexture&&l.delete(m),m.isHTMLTexture&&u.delete(m)}function G(m){m.removeEventListener("dispose",H),I(m),$(m)}function V(){for(let m of E){let p=m.deref();p!==void 0&&(p.isRenderTarget===!0?G(p):T(p))}E.clear(),u.clear()}function j(m){let p=e.get(m);if(p.__webglInit===void 0)return;let P=m.source,tA=g.get(P);if(tA){let q=tA[p.__cacheKey];q.usedTimes--,q.usedTimes===0&&k(m),Object.keys(tA).length===0&&g.delete(P)}e.remove(m)}function k(m){let p=e.get(m);n.deleteTexture(p.__webglTexture);let P=m.source,tA=g.get(P);delete tA[p.__cacheKey],r.memory.textures--}function $(m){let p=e.get(m);p.__depthDisposeCallback&&p.__depthDisposeCallback();let P=m.depthTexture;if(P&&P.renderTarget===m&&T(P),m.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(p.__webglFramebuffer[q]))for(let oA=0;oA<p.__webglFramebuffer[q].length;oA++)n.deleteFramebuffer(p.__webglFramebuffer[q][oA]);else n.deleteFramebuffer(p.__webglFramebuffer[q]);p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer[q])}else{if(Array.isArray(p.__webglFramebuffer))for(let q=0;q<p.__webglFramebuffer.length;q++)n.deleteFramebuffer(p.__webglFramebuffer[q]);else n.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&n.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let q=0;q<p.__webglColorRenderbuffer.length;q++)p.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(p.__webglColorRenderbuffer[q]);p.__webglDepthRenderbuffer&&n.deleteRenderbuffer(p.__webglDepthRenderbuffer)}let tA=m.textures;for(let q=0,oA=tA.length;q<oA;q++){let cA=e.get(tA[q]);cA.__webglTexture&&(n.deleteTexture(cA.__webglTexture),r.memory.textures--),e.remove(tA[q])}e.remove(m)}let O=0;function z(){O=0}function iA(){return O}function Z(m){O=m}function RA(){let m=O;return m>=i.maxTextures&&TA("WebGLTextures: Trying to use "+(m+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,m}function W(m){let p=[];return p.push(m.wrapS),p.push(m.wrapT),p.push(m.wrapR||0),p.push(m.magFilter),p.push(m.minFilter),p.push(m.anisotropy),p.push(m.internalFormat),p.push(m.format),p.push(m.type),p.push(m.generateMipmaps),p.push(m.mipmapsAutoUpdate),p.push(m.premultiplyAlpha),p.push(m.flipY),p.push(m.unpackAlignment),p.push(m.colorSpace),p.join()}function rA(m,p){let P=e.get(m);if(m.isVideoTexture&&ZA(m),m.isRenderTargetTexture===!1&&m.isExternalTexture!==!0&&m.version>0&&P.__version!==m.version){let tA=m.image;if(tA===null)TA("WebGLRenderer: Texture marked for update but no image data found.");else if(tA.complete===!1)TA("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(P,m,p);return}}else m.isExternalTexture&&(P.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+p)}function pA(m,p){let P=e.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&P.__version!==m.version){rt(P,m,p);return}else m.isExternalTexture&&(P.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+p)}function vA(m,p){let P=e.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&P.__version!==m.version){rt(P,m,p);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+p)}function uA(m,p){let P=e.get(m);if(m.version>0&&P.__version!==m.version){Ot(P,m,p);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+p)}let wA={[Fn]:n.REPEAT,[Be]:n.CLAMP_TO_EDGE,[vs]:n.MIRRORED_REPEAT},ut={[dt]:n.NEAREST,[er]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[Pt]:n.LINEAR,[Hc]:n.LINEAR_MIPMAP_NEAREST,[an]:n.LINEAR_MIPMAP_LINEAR},SA={[Wc]:n.NEVER,[na]:n.ALWAYS,[Jc]:n.LESS,[ta]:n.LEQUAL,[Kc]:n.EQUAL,[ea]:n.GEQUAL,[Xc]:n.GREATER,[Zc]:n.NOTEQUAL};function KA(m,p){let P=p.magFilter,tA=p.minFilter;if(p.type===Wt&&p.format!==ue&&p.format!==Ce&&A.has("OES_texture_float_linear")===!1&&((P!==dt||tA!==dt&&tA!==er)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=dt,tA=tA!==dt&&tA!==Pt&&p.mipmaps.length>0?er:dt),n.texParameteri(m,n.TEXTURE_WRAP_S,wA[p.wrapS]),n.texParameteri(m,n.TEXTURE_WRAP_T,wA[p.wrapT]),(m===n.TEXTURE_3D||m===n.TEXTURE_2D_ARRAY)&&n.texParameteri(m,n.TEXTURE_WRAP_R,wA[p.wrapR]),n.texParameteri(m,n.TEXTURE_MAG_FILTER,ut[P]),n.texParameteri(m,n.TEXTURE_MIN_FILTER,ut[tA]),p.compareFunction&&(n.texParameteri(m,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(m,n.TEXTURE_COMPARE_FUNC,SA[p.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===dt||p.minFilter!==Ko&&p.minFilter!==an||p.type===Wt&&A.has("OES_texture_float_linear")===!1)return;if(p.anisotropy>1||e.get(p).__currentAnisotropy){let q=A.get("EXT_texture_filter_anisotropic");n.texParameterf(m,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,i.getMaxAnisotropy())),e.get(p).__currentAnisotropy=p.anisotropy}}}function $A(m,p){let P=!1;m.__webglInit===void 0&&(m.__webglInit=!0,p.addEventListener("dispose",R),U(p));let tA=p.source,q=g.get(tA);q===void 0&&(q={},g.set(tA,q));let oA=W(p);if(oA!==m.__cacheKey){q[oA]===void 0&&(q[oA]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,P=!0),q[oA].usedTimes++;let cA=q[m.__cacheKey];cA!==void 0&&(q[m.__cacheKey].usedTimes--,cA.usedTimes===0&&k(p)),m.__cacheKey=oA,m.__webglTexture=q[oA].texture}return P}function GA(m,p,P){return Math.floor(Math.floor(m/P)/p)}function gt(m,p,P,tA){let oA=m.updateRanges;if(oA.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,p.width,p.height,P,tA,p.data);else{oA.sort((CA,F)=>CA.start-F.start);let cA=0;for(let CA=1;CA<oA.length;CA++){let F=oA[cA],J=oA[CA],eA=F.start+F.count,sA=GA(J.start,p.width,4),hA=GA(F.start,p.width,4);J.start<=eA+1&&sA===hA&&GA(J.start+J.count-1,p.width,4)===sA?F.count=Math.max(F.count,J.start+J.count-F.start):(++cA,oA[cA]=J)}oA.length=cA+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),X=t.getParameter(n.UNPACK_SKIP_PIXELS),aA=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,p.width);for(let CA=0,F=oA.length;CA<F;CA++){let J=oA[CA],eA=Math.floor(J.start/4),sA=Math.ceil(J.count/4),hA=eA%p.width,gA=Math.floor(eA/p.width),_A=sA,nA=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,hA),t.pixelStorei(n.UNPACK_SKIP_ROWS,gA),t.texSubImage2D(n.TEXTURE_2D,0,hA,gA,_A,nA,P,tA,p.data)}m.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,X),t.pixelStorei(n.UNPACK_SKIP_ROWS,aA)}}function rt(m,p,P){let tA=n.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(tA=n.TEXTURE_2D_ARRAY),p.isData3DTexture&&(tA=n.TEXTURE_3D);let q=$A(m,p),oA=p.source;t.bindTexture(tA,m.__webglTexture,n.TEXTURE0+P);let cA=e.get(oA);if(oA.version!==cA.__version||q===!0){if(t.activeTexture(n.TEXTURE0+P),(typeof ImageBitmap<"u"&&p.image instanceof ImageBitmap)===!1){let nA=JA.getPrimaries(JA.workingColorSpace),LA=p.colorSpace===be?null:JA.getPrimaries(p.colorSpace),xA=p.colorSpace===be||nA===LA?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xA)}t.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment);let X=M(p.image,!1,i.maxTextureSize);X=IA(p,X);let aA=s.convert(p.format,p.colorSpace),CA=s.convert(p.type),F=D(p.internalFormat,aA,CA,p.normalized,p.colorSpace,p.isVideoTexture);KA(tA,p);let J,eA=p.mipmaps,sA=p.isVideoTexture!==!0,hA=cA.__version===void 0||q===!0,gA=oA.dataReady,_A=Q(p,X);if(p.isDepthTexture)F=h(p.format===Ce,p.type),hA&&(sA?t.texStorage2D(n.TEXTURE_2D,1,F,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,F,X.width,X.height,0,aA,CA,null));else if(p.isDataTexture)if(eA.length>0){sA&&hA&&t.texStorage2D(n.TEXTURE_2D,_A,F,eA[0].width,eA[0].height);for(let nA=0,LA=eA.length;nA<LA;nA++)J=eA[nA],sA?gA&&t.texSubImage2D(n.TEXTURE_2D,nA,0,0,J.width,J.height,aA,CA,J.data):t.texImage2D(n.TEXTURE_2D,nA,F,J.width,J.height,0,aA,CA,J.data);p.generateMipmaps=!1}else sA?(hA&&t.texStorage2D(n.TEXTURE_2D,_A,F,X.width,X.height),gA&&gt(p,X,aA,CA)):t.texImage2D(n.TEXTURE_2D,0,F,X.width,X.height,0,aA,CA,X.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){sA&&hA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_A,F,eA[0].width,eA[0].height,X.depth);for(let nA=0,LA=eA.length;nA<LA;nA++)if(J=eA[nA],p.format!==oe)if(aA!==null)if(sA){if(gA)if(p.layerUpdates.size>0){let xA=Ba(J.width,J.height,p.format,p.type);for(let dA of p.layerUpdates){let kA=J.data.subarray(dA*xA/J.data.BYTES_PER_ELEMENT,(dA+1)*xA/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nA,0,0,dA,J.width,J.height,1,aA,kA)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nA,0,0,0,J.width,J.height,X.depth,aA,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nA,F,J.width,J.height,X.depth,0,J.data,0,0);else TA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else sA?gA&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,nA,0,0,0,J.width,J.height,X.depth,aA,CA,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,nA,F,J.width,J.height,X.depth,0,aA,CA,J.data);p.layerUpdates.size>0&&p.clearLayerUpdates()}else{sA&&hA&&t.texStorage2D(n.TEXTURE_2D,_A,F,eA[0].width,eA[0].height);for(let nA=0,LA=eA.length;nA<LA;nA++)J=eA[nA],p.format!==oe?aA!==null?sA?gA&&t.compressedTexSubImage2D(n.TEXTURE_2D,nA,0,0,J.width,J.height,aA,J.data):t.compressedTexImage2D(n.TEXTURE_2D,nA,F,J.width,J.height,0,J.data):TA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):sA?gA&&t.texSubImage2D(n.TEXTURE_2D,nA,0,0,J.width,J.height,aA,CA,J.data):t.texImage2D(n.TEXTURE_2D,nA,F,J.width,J.height,0,aA,CA,J.data)}else if(p.isDataArrayTexture)if(sA){if(hA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_A,F,X.width,X.height,X.depth),gA)if(p.layerUpdates.size>0){let nA=Ba(X.width,X.height,p.format,p.type);for(let LA of p.layerUpdates){let xA=X.data.subarray(LA*nA/X.data.BYTES_PER_ELEMENT,(LA+1)*nA/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,LA,X.width,X.height,1,aA,CA,xA)}p.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,aA,CA,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,X.width,X.height,X.depth,0,aA,CA,X.data);else if(p.isData3DTexture)sA?(hA&&t.texStorage3D(n.TEXTURE_3D,_A,F,X.width,X.height,X.depth),gA&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,aA,CA,X.data)):t.texImage3D(n.TEXTURE_3D,0,F,X.width,X.height,X.depth,0,aA,CA,X.data);else if(p.isFramebufferTexture){if(hA)if(sA)t.texStorage2D(n.TEXTURE_2D,_A,F,X.width,X.height);else{let nA=X.width,LA=X.height;for(let xA=0;xA<_A;xA++)t.texImage2D(n.TEXTURE_2D,xA,F,nA,LA,0,aA,CA,null),nA>>=1,LA>>=1}}else if(p.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nA=n.canvas;if(nA.getAttribute("content")!=="drawable"&&nA.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==nA){nA.appendChild(X),u.add(p),nA.onpaint=kA=>{let Et=kA.changedElements;for(let jt of u)Et.includes(jt.image)&&(jt.needsUpdate=!0)},nA.requestPaint();return}let LA;try{LA=nA.getElementImageDefaultSize(X)}catch(kA){if(kA.name!=="InvalidStateError")throw kA;nA.requestPaint();return}let xA=Math.ceil(LA.width),dA=Math.ceil(LA.height);if(xA===0||dA===0)return;(hA||m.__width!==xA||m.__height!==dA)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,xA,dA,0,n.RGBA,n.UNSIGNED_BYTE,null),m.__width=xA,m.__height=dA),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,X,{width:xA,height:dA}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(eA.length>0){if(sA&&hA){let nA=NA(eA[0]);t.texStorage2D(n.TEXTURE_2D,_A,F,nA.width,nA.height)}for(let nA=0,LA=eA.length;nA<LA;nA++)J=eA[nA],sA?gA&&t.texSubImage2D(n.TEXTURE_2D,nA,0,0,aA,CA,J):t.texImage2D(n.TEXTURE_2D,nA,F,aA,CA,J);p.generateMipmaps=!1}else if(sA){if(hA){let nA=NA(X);t.texStorage2D(n.TEXTURE_2D,_A,F,nA.width,nA.height)}gA&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,aA,CA,X)}else t.texImage2D(n.TEXTURE_2D,0,F,aA,CA,X);S(p)&&p.mipmapsAutoUpdate===!0&&x(tA),cA.__version=oA.version,p.onUpdate&&p.onUpdate(p)}m.__version=p.version}function Ot(m,p,P){if(p.image.length!==6)return;let tA=$A(m,p),q=p.source;t.bindTexture(n.TEXTURE_CUBE_MAP,m.__webglTexture,n.TEXTURE0+P);let oA=e.get(q);if(q.version!==oA.__version||tA===!0){t.activeTexture(n.TEXTURE0+P);let cA=JA.getPrimaries(JA.workingColorSpace),K=p.colorSpace===be?null:JA.getPrimaries(p.colorSpace),X=p.colorSpace===be||cA===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let aA=p.isCompressedTexture||p.image[0].isCompressedTexture,CA=p.image[0]&&p.image[0].isDataTexture,F=[];for(let dA=0;dA<6;dA++)!aA&&!CA?F[dA]=M(p.image[dA],!0,i.maxCubemapSize):F[dA]=CA?p.image[dA].image:p.image[dA],F[dA]=IA(p,F[dA]);let J=F[0],eA=s.convert(p.format,p.colorSpace),sA=s.convert(p.type),hA=D(p.internalFormat,eA,sA,p.normalized,p.colorSpace),gA=p.isVideoTexture!==!0,_A=oA.__version===void 0||tA===!0,nA=q.dataReady,LA=Q(p,J);KA(n.TEXTURE_CUBE_MAP,p);let xA;if(p.isDepthTexture){if(hA=h(p.format===Ce,p.type),_A)if(gA)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,hA,J.width,J.height);else for(let dA=0;dA<6;dA++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,0,hA,J.width,J.height,0,eA,sA,null)}else if(aA){gA&&_A&&t.texStorage2D(n.TEXTURE_CUBE_MAP,LA,hA,J.width,J.height);for(let dA=0;dA<6;dA++){xA=F[dA].mipmaps;for(let kA=0;kA<xA.length;kA++){let Et=xA[kA];p.format!==oe?eA!==null?gA?nA&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA,0,0,Et.width,Et.height,eA,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA,hA,Et.width,Et.height,0,Et.data):TA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gA?nA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA,0,0,Et.width,Et.height,eA,sA,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA,hA,Et.width,Et.height,0,eA,sA,Et.data)}}}else{if(xA=p.mipmaps,gA&&_A){xA.length>0&&LA++;let dA=NA(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,LA,hA,dA.width,dA.height)}for(let dA=0;dA<6;dA++)if(CA){gA?nA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,0,0,0,F[dA].width,F[dA].height,eA,sA,F[dA].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,0,hA,F[dA].width,F[dA].height,0,eA,sA,F[dA].data);for(let kA=0;kA<xA.length;kA++){let jt=xA[kA].image[dA].image;gA?nA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA+1,0,0,jt.width,jt.height,eA,sA,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA+1,hA,jt.width,jt.height,0,eA,sA,jt.data)}}else{gA?nA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,0,0,0,eA,sA,F[dA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,0,hA,eA,sA,F[dA]);for(let kA=0;kA<xA.length;kA++){let Et=xA[kA];gA?nA&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA+1,0,0,eA,sA,Et.image[dA]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dA,kA+1,hA,eA,sA,Et.image[dA])}}}S(p)&&p.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),oA.__version=q.version,p.onUpdate&&p.onUpdate(p)}m.__version=p.version}function qA(m,p,P,tA,q,oA){let cA=s.convert(P.format,P.colorSpace),K=s.convert(P.type),X=D(P.internalFormat,cA,K,P.normalized,P.colorSpace),aA=e.get(p),CA=e.get(P);if(CA.__renderTarget=p,!aA.__hasExternalTextures){let F=Math.max(1,p.width>>oA),J=Math.max(1,p.height>>oA);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,oA,X,F,J,p.depth,0,cA,K,null):t.texImage2D(q,oA,X,F,J,0,cA,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,m),AA(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tA,q,CA.__webglTexture,0,nt(p)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tA,q,CA.__webglTexture,oA),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(m,p,P){if(n.bindRenderbuffer(n.RENDERBUFFER,m),p.depthBuffer){let tA=p.depthTexture,q=tA&&tA.isDepthTexture?tA.type:null,oA=h(p.stencilBuffer,q),cA=p.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;AA(p)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(p),oA,p.width,p.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(p),oA,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,oA,p.width,p.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,cA,n.RENDERBUFFER,m)}else{let tA=p.textures;for(let q=0;q<tA.length;q++){let oA=tA[q],cA=s.convert(oA.format,oA.colorSpace),K=s.convert(oA.type),X=D(oA.internalFormat,cA,K,oA.normalized,oA.colorSpace);AA(p)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt(p),X,p.width,p.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt(p),X,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,X,p.width,p.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function PA(m,p,P){let tA=p.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,m),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=e.get(p.depthTexture);q.__renderTarget=p;let oA=tA?p.depthTexture.image[0]:p.depthTexture.image;(!q.__webglTexture||oA.width!==p.width||oA.height!==p.height)&&(oA.width=p.width,oA.height=p.height,p.depthTexture.needsUpdate=!0),tA?uA(p.depthTexture,0):rA(p.depthTexture,0);let cA=q.__webglTexture,K=nt(p),X=tA?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,aA=p.depthTexture.format===Ce?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(p.depthTexture.format===ue)AA(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,aA,X,cA,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,aA,X,cA,0);else if(p.depthTexture.format===Ce)AA(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,aA,X,cA,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,aA,X,cA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function YA(m){let p=e.get(m),P=m.isWebGLCubeRenderTarget===!0;if(p.__boundDepthTexture!==m.depthTexture){let tA=m.depthTexture;if(p.__depthDisposeCallback&&p.__depthDisposeCallback(),tA){let q=()=>{delete p.__boundDepthTexture,delete p.__depthDisposeCallback,tA.removeEventListener("dispose",q)};tA.addEventListener("dispose",q),p.__depthDisposeCallback=q}p.__boundDepthTexture=tA}if(m.depthTexture&&!p.__autoAllocateDepthBuffer)if(P)for(let tA=0;tA<6;tA++)PA(p.__webglFramebuffer[tA],m,tA);else m.texture.mipmaps.length>0?PA(p.__webglFramebuffer[0],m,0):PA(p.__webglFramebuffer,m,0);else if(P){p.__webglDepthbuffer=[];for(let tA=0;tA<6;tA++)if(t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer[tA]),p.__webglDepthbuffer[tA]===void 0)p.__webglDepthbuffer[tA]=n.createRenderbuffer(),Tt(p.__webglDepthbuffer[tA],m,!1);else{let q=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oA=p.__webglDepthbuffer[tA];n.bindRenderbuffer(n.RENDERBUFFER,oA),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,oA)}}else if(m.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer===void 0)p.__webglDepthbuffer=n.createRenderbuffer(),Tt(p.__webglDepthbuffer,m,!1);else{let q=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oA=p.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oA),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,oA)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(m,p,P){let tA=e.get(m);p!==void 0&&qA(tA.__webglFramebuffer,m,m.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&YA(m)}function it(m){let p=m.texture,P=e.get(m),tA=e.get(p);m.addEventListener("dispose",H),U(m);let q=m.textures,oA=m.isWebGLCubeRenderTarget===!0,cA=q.length>1;if(cA||(tA.__webglTexture===void 0&&(tA.__webglTexture=n.createTexture()),tA.__version=p.version,r.memory.textures++),oA){P.__webglFramebuffer=[];for(let K=0;K<6;K++)if(p.mipmaps.length>0){P.__webglFramebuffer[K]=[];for(let X=0;X<p.mipmaps.length;X++)P.__webglFramebuffer[K][X]=n.createFramebuffer()}else P.__webglFramebuffer[K]=n.createFramebuffer()}else{if(p.mipmaps.length>0){P.__webglFramebuffer=[];for(let K=0;K<p.mipmaps.length;K++)P.__webglFramebuffer[K]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(cA)for(let K=0,X=q.length;K<X;K++){let aA=e.get(q[K]);aA.__webglTexture===void 0&&(aA.__webglTexture=n.createTexture(),r.memory.textures++)}if(m.samples>0&&AA(m)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let K=0;K<q.length;K++){let X=q[K];P.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[K]);let aA=s.convert(X.format,X.colorSpace),CA=s.convert(X.type),F=D(X.internalFormat,aA,CA,X.normalized,X.colorSpace,m.isXRRenderTarget===!0),J=nt(m);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,F,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,P.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),m.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(P.__webglDepthRenderbuffer,m,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oA){t.bindTexture(n.TEXTURE_CUBE_MAP,tA.__webglTexture),KA(n.TEXTURE_CUBE_MAP,p);for(let K=0;K<6;K++)if(p.mipmaps.length>0)for(let X=0;X<p.mipmaps.length;X++)qA(P.__webglFramebuffer[K][X],m,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,X);else qA(P.__webglFramebuffer[K],m,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(p)?x(n.TEXTURE_CUBE_MAP):p.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}else if(cA){for(let K=0,X=q.length;K<X;K++){let aA=q[K],CA=e.get(aA),F=n.TEXTURE_2D;(m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(F=m.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,CA.__webglTexture),KA(F,aA),qA(P.__webglFramebuffer,m,aA,n.COLOR_ATTACHMENT0+K,F,0),S(aA)&&x(F)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(K=m.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,tA.__webglTexture),KA(K,p),p.mipmaps.length>0)for(let X=0;X<p.mipmaps.length;X++)qA(P.__webglFramebuffer[X],m,p,n.COLOR_ATTACHMENT0,K,X);else qA(P.__webglFramebuffer,m,p,n.COLOR_ATTACHMENT0,K,0);S(p)?x(K):p.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,p.mipmaps.length-1),t.unbindTexture()}m.depthBuffer&&YA(m)}function _(m){let p=m.textures;for(let P=0,tA=p.length;P<tA;P++){let q=p[P];if(S(q)&&q.mipmapsAutoUpdate===!0){let oA=v(m),cA=e.get(q).__webglTexture;t.bindTexture(oA,cA),x(oA),t.unbindTexture()}}}let Lt=[];function At(m){if(m.samples>0){if(AA(m)===!1){let p=m.textures,P=m.width,tA=m.height,q=n.COLOR_BUFFER_BIT,oA=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,cA=e.get(m),K=p.length>1;if(K)for(let aA=0;aA<p.length;aA++)t.bindFramebuffer(n.FRAMEBUFFER,cA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+aA,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,cA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+aA,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,cA.__webglMultisampledFramebuffer),m.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,cA.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,cA.__webglFramebuffer);for(let aA=0;aA<p.length;aA++){if(m.resolveDepthBuffer&&(m.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),m.stencilBuffer&&m.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,cA.__webglColorRenderbuffer[aA]);let CA=e.get(p[aA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,CA,0)}n.blitFramebuffer(0,0,P,tA,0,0,P,tA,q,n.NEAREST),a===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+aA),m.depthBuffer&&m.storeMultisampledDepthBuffer===!1&&Lt.push(oA),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let aA=0;aA<p.length;aA++){t.bindFramebuffer(n.FRAMEBUFFER,cA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+aA,n.RENDERBUFFER,cA.__webglColorRenderbuffer[aA]);let CA=e.get(p[aA]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,cA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+aA,n.TEXTURE_2D,CA,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,cA.__webglMultisampledFramebuffer)}else if(m.depthBuffer&&m.storeMultisampledDepthBuffer===!1&&a){let p=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[p])}}}function nt(m){return Math.min(i.maxSamples,m.samples)}function AA(m){let p=e.get(m);return m.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function ZA(m){let p=r.render.frame;l.get(m)!==p&&(l.set(m,p),m.update())}function IA(m,p){let P=m.colorSpace,tA=m.format,q=m.type;return m.isCompressedTexture===!0||m.isVideoTexture===!0||P!==ti&&P!==be&&(JA.getTransfer(P)===tt?(tA!==oe||q!==Gt)&&TA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yA("WebGLTextures: Unsupported texture color space:",P)),p}function NA(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement?(c.width=m.naturalWidth||m.width,c.height=m.naturalHeight||m.height):typeof VideoFrame<"u"&&m instanceof VideoFrame?(c.width=m.displayWidth,c.height=m.displayHeight):(c.width=m.width,c.height=m.height),c}this.allocateTextureUnit=RA,this.resetTextureUnits=z,this.getTextureUnits=iA,this.setTextureUnits=Z,this.setTexture2D=rA,this.setTexture2DArray=pA,this.setTexture3D=vA,this.setTextureCube=uA,this.rebindTextures=ot,this.setupRenderTarget=it,this.updateRenderTargetMipmap=_,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=YA,this.setupFrameBufferTexture=qA,this.useMultisampledRTT=AA,this.dispose=V}function Cf(n,A){function t(e,i=be){let s,r=JA.getTransfer(i);if(e===Gt)return n.UNSIGNED_BYTE;if(e===ir)return n.UNSIGNED_SHORT_4_4_4_4;if(e===sr)return n.UNSIGNED_SHORT_5_5_5_1;if(e===qo)return n.UNSIGNED_INT_5_9_9_9_REV;if(e===jo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(e===Xo)return n.BYTE;if(e===Zo)return n.SHORT;if(e===On)return n.UNSIGNED_SHORT;if(e===nr)return n.INT;if(e===se)return n.UNSIGNED_INT;if(e===Wt)return n.FLOAT;if(e===re)return n.HALF_FLOAT;if(e===$o)return n.ALPHA;if(e===Aa)return n.RGB;if(e===oe)return n.RGBA;if(e===ue)return n.DEPTH_COMPONENT;if(e===Ce)return n.DEPTH_STENCIL;if(e===rr)return n.RED;if(e===or)return n.RED_INTEGER;if(e===Ke)return n.RG;if(e===ar)return n.RG_INTEGER;if(e===cr)return n.RGBA_INTEGER;if(e===Ti||e===bi||e===Ui||e===Ri)if(r===tt)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(e===Ti)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===bi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Ui)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Ri)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(e===Ti)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===bi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Ui)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Ri)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===lr||e===Br||e===hr||e===ur)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(e===lr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Br)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===hr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===ur)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===gr||e===dr||e===fr||e===Er||e===pr||e===Pi||e===wr)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(e===gr||e===dr)return r===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(e===fr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(e===Er)return s.COMPRESSED_R11_EAC;if(e===pr)return s.COMPRESSED_SIGNED_R11_EAC;if(e===Pi)return s.COMPRESSED_RG11_EAC;if(e===wr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(e===Cr||e===Qr||e===mr||e===Dr||e===Mr||e===xr||e===vr||e===Fr||e===Sr||e===Ir||e===yr||e===_r||e===Tr||e===br)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(e===Cr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Qr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===mr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Dr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Mr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===xr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===vr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Fr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Sr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Ir)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===yr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===_r)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Tr)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===br)return r===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===Ur||e===Rr||e===Pr)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(e===Ur)return r===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Rr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Pr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===Nr||e===Or||e===Ni||e===Lr)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(e===Nr)return s.COMPRESSED_RED_RGTC1_EXT;if(e===Or)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===Ni)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Lr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===cn?n.UNSIGNED_INT_24_8:n[e]!==void 0?n[e]:null}return{convert:t}}var Qf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,va=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t){if(this.texture===null){let e=new gi(A.texture);(A.depthNear!==t.depthNear||A.depthFar!==t.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=e}}getMesh(A){if(this.texture!==null&&this.mesh===null){let t=A.cameras[0].viewport,e=new pe({vertexShader:Qf,fragmentShader:mf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ei(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fa=class extends ge{constructor(A,t){super();let e=this,i=null,s=1,r=null,o="local-floor",a=1,c=null,l=null,u=null,B=null,g=null,E=null,C=typeof XRWebGLBinding<"u",f=new va,d={},M=t.getContextAttributes(),S=null,x=null,v=[],D=[],h=new MA,Q=null,U=null,I=new yt;I.viewport=new ct;let R=new yt;R.viewport=new ct;let H=[I,R],T=new $s,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rA=v[W];return rA===void 0&&(rA=new Tn,v[W]=rA),rA.getTargetRaySpace()},this.getControllerGrip=function(W){let rA=v[W];return rA===void 0&&(rA=new Tn,v[W]=rA),rA.getGripSpace()},this.getHand=function(W){let rA=v[W];return rA===void 0&&(rA=new Tn,v[W]=rA),rA.getHandSpace()};function j(W){let rA=D.indexOf(W.inputSource);if(rA===-1)return;let pA=v[rA];pA!==void 0&&(pA.update(W.inputSource,W.frame,c||r),pA.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",$);for(let W=0;W<v.length;W++){let rA=D[W];rA!==null&&(D[W]=null,v[W].disconnect(rA))}G=null,V=null,f.reset();for(let W in d)delete d[W];if(A.setRenderTarget(S),g=null,B=null,u=null,i=null,x=null,RA.stop(),e.isPresenting=!1,A.setPixelRatio(Q),A.setSize(h.width,h.height,!1),U!==null){let W=U.camera;W.fov=U.fov,W.zoom=U.zoom,W.updateProjectionMatrix(),U=null}e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,e.isPresenting===!0&&TA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,e.isPresenting===!0&&TA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return B!==null?B:g},this.getBinding=function(){return u===null&&C&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return E},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(S=A.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",k),i.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),Q=A.getPixelRatio(),A.getSize(h),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let pA=null,vA=null,uA=null;M.depth&&(uA=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pA=M.stencil?Ce:ue,vA=M.stencil?cn:se);let wA={colorFormat:t.RGBA8,depthFormat:uA,scaleFactor:s};u=this.getBinding(),B=u.createProjectionLayer(wA),i.updateRenderState({layers:[B]}),A.setPixelRatio(1),A.setSize(B.textureWidth,B.textureHeight,!1),x=new Yt(B.textureWidth,B.textureHeight,{format:oe,type:Gt,depthTexture:new ye(B.textureWidth,B.textureHeight,vA,void 0,void 0,void 0,void 0,void 0,void 0,pA),stencilBuffer:M.stencil,colorSpace:A.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:B.ignoreDepthValues===!1,resolveStencilBuffer:B.ignoreDepthValues===!1,storeMultisampledDepthBuffer:B.ignoreDepthValues===!1,storeMultisampledStencilBuffer:B.ignoreDepthValues===!1})}else{let pA={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(i,t,pA),i.updateRenderState({baseLayer:g}),A.setPixelRatio(1),A.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new Yt(g.framebufferWidth,g.framebufferHeight,{format:oe,type:Gt,colorSpace:A.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await i.requestReferenceSpace(o),RA.setContext(i),RA.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function $(W){for(let rA=0;rA<W.removed.length;rA++){let pA=W.removed[rA],vA=D.indexOf(pA);vA>=0&&(D[vA]=null,v[vA].disconnect(pA))}for(let rA=0;rA<W.added.length;rA++){let pA=W.added[rA],vA=D.indexOf(pA);if(vA===-1){for(let wA=0;wA<v.length;wA++)if(wA>=D.length){D.push(pA),vA=wA;break}else if(D[wA]===null){D[wA]=pA,vA=wA;break}if(vA===-1)break}let uA=v[vA];uA&&uA.connect(pA)}}function O(W,rA){rA===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rA.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let rA=W.near,pA=W.far;f.texture!==null&&(f.depthNear>0&&(rA=f.depthNear),f.depthFar>0&&(pA=f.depthFar)),T.near=R.near=I.near=rA,T.far=R.far=I.far=pA,(G!==T.near||V!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),G=T.near,V=T.far),T.layers.mask=W.layers.mask|6,I.layers.mask=T.layers.mask&-5,R.layers.mask=T.layers.mask&-3;let vA=W.parent,uA=T.cameras;O(T,vA);for(let wA=0;wA<uA.length;wA++)O(uA[wA],vA);T.projectionMatrix.copy(I.projectionMatrix),T.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&W.isPerspectiveCamera&&(U={camera:W,fov:W.fov,zoom:W.zoom}),z(W,T,vA)};function z(W,rA,pA){pA===null?W.matrix.copy(rA.matrixWorld):(W.matrix.copy(pA.matrixWorld),W.matrix.invert(),W.matrix.multiply(rA.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rA.projectionMatrix),W.projectionMatrixInverse.copy(rA.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ss*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(B===null&&g===null))return a},this.setFoveation=function(W){a=W,B!==null&&(B.fixedFoveation=W),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(T)},this.getCameraTexture=function(W){return d[W]};let iA=null;function Z(W,rA){if(l=rA.getViewerPose(c||r),E=rA,l!==null){let pA=l.views;g!==null&&(A.setRenderTargetFramebuffer(x,g.framebuffer),A.setRenderTarget(x));let vA=!1;pA.length!==T.cameras.length&&(T.cameras.length=0,vA=!0);for(let SA=0;SA<pA.length;SA++){let KA=pA[SA],$A=null;if(g!==null)$A=g.getViewport(KA);else{let gt=u.getViewSubImage(B,KA);$A=gt.viewport,SA===0&&(A.setRenderTargetTextures(x,gt.colorTexture,gt.depthStencilTexture),A.setRenderTarget(x))}let GA=H[SA];GA===void 0&&(GA=new yt,GA.layers.enable(SA),GA.viewport=new ct,H[SA]=GA),GA.matrix.fromArray(KA.transform.matrix),GA.matrix.decompose(GA.position,GA.quaternion,GA.scale),GA.projectionMatrix.fromArray(KA.projectionMatrix),GA.projectionMatrixInverse.copy(GA.projectionMatrix).invert(),GA.viewport.set($A.x,$A.y,$A.width,$A.height),SA===0&&(T.matrix.copy(GA.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),vA===!0&&T.cameras.push(GA)}let uA=i.enabledFeatures;if(uA&&uA.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&C){u=e.getBinding();let SA=u.getDepthInformation(pA[0]);SA&&SA.isValid&&SA.texture&&f.init(SA,i.renderState)}if(uA&&uA.includes("camera-access")&&C){A.state.unbindTexture(),u=e.getBinding();for(let SA=0;SA<pA.length;SA++){let KA=pA[SA].camera;if(KA){let $A=d[KA];$A||($A=new gi,d[KA]=$A);let GA=u.getCameraImage(KA);$A.sourceTexture=GA}}}}for(let pA=0;pA<v.length;pA++){let vA=D[pA],uA=v[pA];vA!==null&&uA!==void 0&&uA.update(vA,rA,c||r)}iA&&iA(W,rA),rA.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:rA}),E=null}let RA=new Fl;RA.setAnimationLoop(Z),this.setAnimationLoop=function(W){iA=W},this.dispose=function(){}}},Df=new et,Nl=new OA;Nl.set(-1,0,0,0,1,0,0,0,1);function Mf(n,A){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function e(f,d){d.color.getRGB(f.fogColor.value,aa(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function i(f,d,M,S,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(f,d):d.isMeshLambertMaterial?(s(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(f,d),u(f,d)):d.isMeshPhongMaterial?(s(f,d),l(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(f,d),B(f,d),d.isMeshPhysicalMaterial&&g(f,d,x)):d.isMeshMatcapMaterial?(s(f,d),E(f,d)):d.isMeshDepthMaterial?s(f,d):d.isMeshDistanceMaterial?(s(f,d),C(f,d)):d.isMeshNormalMaterial?s(f,d):d.isLineBasicMaterial?(r(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?a(f,d,M,S):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===xt&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===xt&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let M=A.get(d),S=M.envMap,x=M.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Df.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Nl),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function r(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function a(f,d,M,S){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*M,f.scale.value=S*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function B(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function g(f,d,M){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===xt&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function E(f,d){d.matcap&&(f.matcap.value=d.matcap)}function C(f,d){let M=A.get(d).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:i}}function xf(n,A,t,e){let i={},s={};function r(M,S){let x=S.program;e.uniformBlockBinding(M,x,i[M.id])}function o(M,S){let x=i[M.id];x===void 0&&(E(M),x=a(M),i[M.id]=x,M.addEventListener("dispose",f));let v=S.program;e.updateUBOMapping(M,v);let D=A.render.frame;s[M.id]!==D&&(c(M),s[M.id]=D)}function a(M){let S=n.createBuffer(),x=M.__size,v=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,v),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=i[M.id],x=M.uniforms,v=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let D=0,h=x.length;D<h;D++){let Q=x[D];if(Array.isArray(Q))for(let U=0,I=Q.length;U<I;U++)l(Q[U],D,U,v);else l(Q,D,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(M,S,x,v){if(B(M,S,x,v)===!0){let D=M.__offset,h=M.value;if(Array.isArray(h)){let Q=0;for(let U=0;U<h.length;U++){let I=h[U],R=C(I,!0);u(I,M.__data,Q),Q+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(h,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,D,M.__data)}}function u(M,S,x){typeof M=="number"||typeof M=="boolean"?S[x]=M:M.isMatrix3?(S[x]=M.elements[0],S[x+1]=M.elements[1],S[x+2]=M.elements[2],S[x+3]=0,S[x+4]=M.elements[3],S[x+5]=M.elements[4],S[x+6]=M.elements[5],S[x+7]=0,S[x+8]=M.elements[6],S[x+9]=M.elements[7],S[x+10]=M.elements[8],S[x+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-x),x):M.toArray(S,x)}function B(M,S,x,v){let D=M.value,h=S+"_"+x;if(Array.isArray(D)){v[h]===void 0&&(v[h]=[]);let Q=v[h],U=!1;for(let I=0;I<D.length;I++)g(D[I],Q,I)===!0&&(U=!0);return U}return g(D,v,h)}function g(M,S,x){if(S[x]===void 0)return typeof M=="number"||typeof M=="boolean"?S[x]=M:ArrayBuffer.isView(M)?S[x]=M.slice():S[x]=M.clone(),!0;{let v=S[x];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return S[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}function E(M){let S=M.uniforms,x=0,v=16;for(let h=0,Q=S.length;h<Q;h++){let U=Array.isArray(S[h])?S[h]:[S[h]];for(let I=0,R=U.length;I<R;I++){let H=U[I],T=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(S[h])||Array.isArray(H.value),V=x;for(let k=0,$=T.length;k<$;k++){let O=T[k],z=C(O,G),iA=x%v,Z=iA%z.boundary,RA=iA+Z;x+=Z,RA!==0&&v-RA<z.storage&&(x+=v-RA),k===0&&(V=x),x+=z.storage}let j=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new j((x-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}let D=x%v;return D>0&&(x+=v-D),M.__size=x,M.__cache={},this}function C(M,S){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?TA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):TA("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(M){let S=M.target;S.removeEventListener("dispose",f),n.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function d(){for(let M in i)n.deleteBuffer(i[M]);i={},s={}}return{bind:r,update:o,dispose:d}}var vf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qe=null;function Ff(){return Qe===null&&(Qe=new ci(vf,16,16,Ke,re),Qe.name="DFG_LUT",Qe.minFilter=Pt,Qe.magFilter=Pt,Qe.wrapS=Be,Qe.wrapT=Be,Qe.generateMipmaps=!1,Qe.needsUpdate=!0),Qe}var Vr=class{constructor(A={}){let{canvas:t=jc(),context:e=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:B=!1,outputBufferType:g=Gt}=A;this.isWebGLRenderer=!0;let E;if(e!==null){if(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=e.getContextAttributes().alpha}else E=r;let C=g,f=new Set([cr,ar,or]),d=new Set([Gt,se,On,cn,ir,sr]),M=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,D=null,h=[],Q=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,H=null,T=null,G=null,V=null;this._outputColorSpace=Ut;let j=0,k=0,$=null,O=-1,z=null,iA=new ct,Z=new ct,RA=null,W=new bA(0),rA=0,pA=t.width,vA=t.height,uA=1,wA=null,ut=null,SA=new ct(0,0,pA,vA),KA=new ct(0,0,pA,vA),$A=!1,GA=new Ge,gt=new Ts,rt=!1,Ot=!1,qA=new et,Tt=new b,PA=new ct,YA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function it(){return $===null?uA:1}let _=e;function Lt(w,y){return t.getContext(w,y)}let At,nt,AA,ZA,IA,NA,m,p,P,tA,q,oA,cA,K,X,aA,CA,F,J,eA,sA,hA,gA;try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",LA,!1),t.addEventListener("webglcontextrestored",xA,!1),t.addEventListener("webglcontextcreationerror",dA,!1),_===null){let y="webgl2";if(_=Lt(y,w),_===null)throw Lt(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_A()}catch(w){throw t.removeEventListener("webglcontextlost",LA,!1),t.removeEventListener("webglcontextrestored",xA,!1),t.removeEventListener("webglcontextcreationerror",dA,!1),yA("WebGLRenderer: "+w.message),w}function _A(){At=new Ng(_),At.init(),sA=new Cf(_,At),nt=new vg(_,At,A,sA),AA=new pf(_,At),nt.reversedDepthBuffer&&B&&AA.buffers.depth.setReversed(!0),T=_.createFramebuffer(),G=_.createFramebuffer(),V=_.createFramebuffer(),ZA=new Gg(_),IA=new nf,NA=new wf(_,At,AA,IA,nt,sA,ZA),m=new Pg(I),p=new LB(_),hA=new Mg(_,p),P=new Og(_,p,ZA,hA),tA=new Hg(_,P,p,hA,ZA),F=new kg(_,nt,NA),X=new Fg(IA),q=new ef(I,m,At,nt,hA,X),oA=new Mf(I,IA),cA=new rf,K=new hf(At),CA=new Dg(I,m,AA,tA,E,a),aA=new Ef(I,tA,nt),gA=new xf(_,ZA,nt,AA),J=new xg(_,At,ZA),eA=new Lg(_,At,ZA),ZA.programs=q.programs,I.capabilities=nt,I.extensions=At,I.properties=IA,I.renderLists=cA,I.shadowMap=aA,I.state=AA,I.info=ZA}C!==Gt&&(U=new zg(C,t.width,t.height,o,i,s));let nA=new Fa(I,_);this.xr=nA,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return uA},this.setPixelRatio=function(w){w===void 0||w===uA||(uA=w,this.setSize(pA,vA,!1))},this.getSize=function(w){return w.set(pA,vA)},this.setSize=function(w,y,Y=!0){if(nA.isPresenting){TA("WebGLRenderer: Can't change size while VR device is presenting.");return}pA=w,vA=y,t.width=Math.floor(w*uA),t.height=Math.floor(y*uA),Y===!0&&(t.style.width=w+"px",t.style.height=y+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,y)},this.getDrawingBufferSize=function(w){return w.set(pA*uA,vA*uA).floor()},this.setDrawingBufferSize=function(w,y,Y){pA=w,vA=y,uA=Y,t.width=Math.floor(w*Y),t.height=Math.floor(y*Y),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,y)},this.setEffects=function(w){if(C===Gt){yA("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let y=0;y<w.length;y++)if(w[y].isOutputPass===!0){TA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(iA)},this.getViewport=function(w){return w.copy(SA)},this.setViewport=function(w,y,Y,N){w.isVector4?SA.set(w.x,w.y,w.z,w.w):SA.set(w,y,Y,N),AA.viewport(iA.copy(SA).multiplyScalar(it()).round())},this.getScissor=function(w){return w.copy(KA)},this.setScissor=function(w,y,Y,N){w.isVector4?KA.set(w.x,w.y,w.z,w.w):KA.set(w,y,Y,N),AA.scissor(Z.copy(KA).multiplyScalar(it()).round())},this.getScissorTest=function(){return $A},this.setScissorTest=function(w){AA.setScissorTest($A=w)},this.setOpaqueSort=function(w){wA=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(CA.getClearColor())},this.setClearColor=function(){CA.setClearColor(...arguments)},this.getClearAlpha=function(){return CA.getClearAlpha()},this.setClearAlpha=function(){CA.setClearAlpha(...arguments)},this.clear=function(w=!0,y=!0,Y=!0){let N=0;if(w){let L=!1;if($!==null){let lA=$.texture.format;L=f.has(lA)}if(L){let lA=$.texture.type,QA=d.has(lA),BA=CA.getClearColor(),EA=CA.getClearAlpha(),FA=BA.r,UA=BA.g,WA=BA.b;QA?(M[0]=FA,M[1]=UA,M[2]=WA,M[3]=EA,_.clearBufferuiv(_.COLOR,0,M)):(S[0]=FA,S[1]=UA,S[2]=WA,S[3]=EA,_.clearBufferiv(_.COLOR,0,S))}else N|=_.COLOR_BUFFER_BIT}y&&(N|=_.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(N|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&_.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){t.removeEventListener("webglcontextlost",LA,!1),t.removeEventListener("webglcontextrestored",xA,!1),t.removeEventListener("webglcontextcreationerror",dA,!1),U!==null&&U.dispose(),CA.dispose(),cA.dispose(),K.dispose(),NA.dispose(),IA.dispose(),m.dispose(),tA.dispose(),P.dispose(),hA.dispose(),gA.dispose(),q.dispose(),nA.dispose(),nA.removeEventListener("sessionstart",ya),nA.removeEventListener("sessionend",_a),Xe.stop()};function LA(w){w.preventDefault(),sa("WebGLRenderer: Context Lost."),R=!0}function xA(){sa("WebGLRenderer: Context Restored."),R=!1;let w=ZA.autoReset,y=aA.enabled,Y=aA.autoUpdate,N=aA.needsUpdate,L=aA.type;_A(),ZA.autoReset=w,aA.enabled=y,aA.autoUpdate=Y,aA.needsUpdate=N,aA.type=L}function dA(w){yA("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kA(w){let y=w.target;y.removeEventListener("dispose",kA),Et(y)}function Et(w){jt(w),IA.remove(w)}function jt(w){let y=IA.get(w).programs;y!==void 0&&(y.forEach(function(Y){q.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,y,Y,N,L,lA){y===null&&(y=YA);let QA=L.isMesh&&L.matrixWorld.determinantAffine()<0,BA=kl(w,y,Y,N,L);AA.setMaterial(N,QA);let EA=Y.index,FA=1;if(N.wireframe===!0){if(EA=P.getWireframeAttribute(Y),EA===void 0)return;FA=2}let UA=Y.drawRange,WA=Y.attributes.position,DA=UA.start*FA,VA=(UA.start+UA.count)*FA;lA!==null&&(DA=Math.max(DA,lA.start*FA),VA=Math.min(VA,(lA.start+lA.count)*FA)),EA!==null?(DA=Math.max(DA,0),VA=Math.min(VA,EA.count)):WA!=null&&(DA=Math.max(DA,0),VA=Math.min(VA,WA.count));let ft=VA-DA;if(ft<0||ft===1/0)return;hA.setup(L,N,BA,Y,EA);let at,st=J;if(EA!==null&&(at=p.get(EA),st=eA,st.setIndex(at)),L.isMesh)N.wireframe===!0?(AA.setLineWidth(N.wireframeLinewidth*it()),st.setMode(_.LINES)):st.setMode(_.TRIANGLES);else if(L.isLine){let vt=N.linewidth;vt===void 0&&(vt=1),AA.setLineWidth(vt*it()),L.isLineSegments?st.setMode(_.LINES):L.isLineLoop?st.setMode(_.LINE_LOOP):st.setMode(_.LINE_STRIP)}else L.isPoints?st.setMode(_.POINTS):L.isSprite&&st.setMode(_.TRIANGLES);if(L.isBatchedMesh)if(At.get("WEBGL_multi_draw"))st.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let vt=L._multiDrawStarts,mA=L._multiDrawCounts,bt=L._multiDrawCount,jA=EA?p.get(EA).bytesPerElement:1,Ze=IA.get(N).currentProgram.getUniforms();for(let Ft=0;Ft<bt;Ft++)Ze.setValue(_,"_gl_DrawID",Ft),st.render(vt[Ft]/jA,mA[Ft])}else if(L.isInstancedMesh)st.renderInstances(DA,ft,L.count);else if(Y.isInstancedBufferGeometry){let vt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,mA=Math.min(Y.instanceCount,vt);st.renderInstances(DA,ft,mA)}else st.render(DA,ft)};function Ia(w,y,Y,N){H!==null&&w.isNodeMaterial&&H.setObject(N,w),rt===!0&&X.setState(w,Y,!1),w.transparent===!0&&w.side===we&&w.forceSinglePass===!1?(w.side=xt,w.needsUpdate=!0,Vn(w,y,N),w.side=We,w.needsUpdate=!0,Vn(w,y,N),w.side=we):Vn(w,y,N)}this.compile=function(w,y,Y=null){Y===null&&(Y=w),H!==null&&H.renderStart(w,y,Y),D=K.get(Y),D.init(y),Q.push(D),Y.traverseVisible(function(L){L.isLight&&L.layers.test(y.layers)&&(D.pushLight(L),L.castShadow&&D.pushShadow(L))}),w!==Y&&w.traverseVisible(function(L){L.isLight&&L.layers.test(y.layers)&&(D.pushLight(L),L.castShadow&&D.pushShadow(L))}),D.setupLights(),H!==null&&H.updateLights(D.state.lightsArray),Ot=this.localClippingEnabled,rt=X.init(this.clippingPlanes,Ot),rt===!0&&X.setGlobalState(this.clippingPlanes,y),H!==null&&aA.render(D.state.shadowsArray,Y,y);let N=new Set;return w.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let lA=L.material;if(lA)if(Array.isArray(lA))for(let QA=0;QA<lA.length;QA++){let BA=lA[QA];Ia(BA,Y,y,L),N.add(BA)}else Ia(lA,Y,y,L),N.add(lA)}),D=Q.pop(),H!==null&&H.renderEnd(),N},this.compileAsync=function(w,y,Y=null){let N=this.compile(w,y,Y);return new Promise(L=>{function lA(){if(N.forEach(function(QA){let EA=IA.get(QA).currentProgram;(EA===void 0||EA.isReady())&&N.delete(QA)}),N.size===0){L(w);return}setTimeout(lA,10)}At.get("KHR_parallel_shader_compile")!==null?lA():setTimeout(lA,10)})};let Xr=null;function Ll(w){Xr&&Xr(w)}function ya(){Xe.stop()}function _a(){Xe.start()}let Xe=new Fl;Xe.setAnimationLoop(Ll),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(w){Xr=w,nA.setAnimationLoop(w),w===null?Xe.stop():Xe.start()},nA.addEventListener("sessionstart",ya),nA.addEventListener("sessionend",_a),this.render=function(w,y){if(y!==void 0&&y.isCamera!==!0){yA("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;H!==null&&H.renderStart(w,y);let Y=nA.enabled===!0&&nA.isPresenting===!0,N=U!==null&&($===null||Y)&&U.begin(I,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),nA.enabled===!0&&nA.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(nA.cameraAutoUpdate===!0&&nA.updateCamera(y),y=nA.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,y,$),D=K.get(w,Q.length),D.init(y),D.state.textureUnits=NA.getTextureUnits(),Q.push(D),qA.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?gt.setFromArrayCamera(y):GA.setFromProjectionMatrix(qA,Kt,y.reversedDepth),Ot=this.localClippingEnabled,rt=X.init(this.clippingPlanes,Ot),v=cA.get(w,h.length),v.init(),h.push(v),this.info.render.frame++,nA.enabled===!0&&nA.isPresenting===!0){let QA=I.xr.getDepthSensingMesh();QA!==null&&Zr(QA,y,-1/0,I.sortObjects)}Zr(w,y,0,I.sortObjects),v.finish(),H!==null&&H.updateLights(D.state.lightsArray),I.sortObjects===!0&&v.sort(wA,ut),ot=nA.enabled===!1||nA.isPresenting===!1||nA.hasDepthSensing()===!1,ot&&CA.addToRenderList(v,w),this.info.autoReset===!0&&this.info.reset(),rt===!0&&X.beginShadows();let L=D.state.shadowsArray;if(aA.render(L,w,y),rt===!0&&X.endShadows(),(N&&U.hasRenderPass())===!1){let QA=v.opaque,BA=v.transmissive;if(D.setupLights(),y.isArrayCamera){let EA=y.cameras;if(BA.length>0)for(let FA=0,UA=EA.length;FA<UA;FA++){let WA=EA[FA];ba(QA,BA,w,WA)}ot&&CA.render(w);for(let FA=0,UA=EA.length;FA<UA;FA++){let WA=EA[FA];Ta(v,w,WA,WA.viewport)}}else BA.length>0&&ba(QA,BA,w,y),ot&&CA.render(w),Ta(v,w,y)}$!==null&&k===0&&(NA.updateMultisampleRenderTarget($),NA.updateRenderTargetMipmap($)),N&&U.end(I),w.isScene===!0&&w.onAfterRender(I,w,y),hA.resetDefaultState(),O=-1,z=null,Q.pop(),Q.length>0?(D=Q[Q.length-1],NA.setTextureUnits(D.state.textureUnits),rt===!0&&X.setGlobalState(I.clippingPlanes,D.state.camera)):D=null,h.pop(),h.length>0?v=h[h.length-1]:v=null,H!==null&&H.renderEnd()};function Zr(w,y,Y,N){if(w.visible===!1)return;if(w.layers.test(y.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(y);else if(w.isLight)D.pushLight(w),w.castShadow&&D.pushShadow(w);else if(w.isSprite){let QA=y.isArrayCamera?gt:GA;if(!w.frustumCulled||w.intersectsFrustum(QA)){N&&PA.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qA);let BA=tA.update(w),EA=w.material;EA.visible&&v.push(w,BA,EA,Y,PA.z,null,y)}}else if(w.isMesh||w.isLine||w.isPoints){let QA=y.isArrayCamera?gt:GA;if(!w.frustumCulled||w.intersectsFrustum(QA)){let BA=tA.update(w),EA=w.material;if(N&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),PA.copy(w.boundingSphere.center)):(BA.boundingSphere===null&&BA.computeBoundingSphere(),PA.copy(BA.boundingSphere.center)),PA.applyMatrix4(w.matrixWorld).applyMatrix4(qA)),Array.isArray(EA)){let FA=BA.groups;for(let UA=0,WA=FA.length;UA<WA;UA++){let DA=FA[UA],VA=EA[DA.materialIndex];VA&&VA.visible&&v.push(w,BA,VA,Y,PA.z,DA,y)}}else EA.visible&&v.push(w,BA,EA,Y,PA.z,null,y)}}}let lA=w.children;for(let QA=0,BA=lA.length;QA<BA;QA++)Zr(lA[QA],y,Y,N)}function Ta(w,y,Y,N){let{opaque:L,transmissive:lA,transparent:QA}=w;D.setupLightsView(Y),rt===!0&&X.setGlobalState(I.clippingPlanes,Y),N&&AA.viewport(iA.copy(N)),L.length>0&&Yi(L,y,Y),lA.length>0&&Yi(lA,y,Y),QA.length>0&&Yi(QA,y,Y),AA.buffers.depth.setTest(!0),AA.buffers.depth.setMask(!0),AA.buffers.color.setMask(!0),AA.setPolygonOffset(!1)}function ba(w,y,Y,N){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[N.id]===void 0){let DA=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[N.id]=new Yt(1,1,{generateMipmaps:!0,type:DA?re:Gt,minFilter:an,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:JA.workingColorSpace})}let lA=D.state.transmissionRenderTarget[N.id],QA=N.viewport||iA;lA.setSize(QA.z*I.transmissionResolutionScale,QA.w*I.transmissionResolutionScale);let BA=I.getRenderTarget(),EA=I.getActiveCubeFace(),FA=I.getActiveMipmapLevel();I.setRenderTarget(lA),I.getClearColor(W),rA=I.getClearAlpha(),rA<1&&I.setClearColor(16777215,.5),I.clear(),ot&&CA.render(Y);let UA=I.toneMapping;I.toneMapping=qt;let WA=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),D.setupLightsView(N),rt===!0&&X.setGlobalState(I.clippingPlanes,N),Yi(w,Y,N),NA.updateMultisampleRenderTarget(lA),NA.updateRenderTargetMipmap(lA),At.has("WEBGL_multisampled_render_to_texture")===!1){let DA=!1;for(let VA=0,ft=y.length;VA<ft;VA++){let at=y[VA],{object:st,geometry:vt,material:mA,group:bt}=at;if(mA.side===we&&st.layers.test(N.layers)){let jA=mA.side;mA.side=xt,mA.needsUpdate=!0,Ua(st,Y,N,vt,mA,bt),mA.side=jA,mA.needsUpdate=!0,DA=!0}}DA===!0&&(NA.updateMultisampleRenderTarget(lA),NA.updateRenderTargetMipmap(lA))}I.setRenderTarget(BA,EA,FA),I.setClearColor(W,rA),WA!==void 0&&(N.viewport=WA),I.toneMapping=UA}function Yi(w,y,Y){let N=y.isScene===!0?y.overrideMaterial:null;for(let L=0,lA=w.length;L<lA;L++){let QA=w[L],{object:BA,geometry:EA,group:FA}=QA,UA=QA.material;UA.allowOverride===!0&&N!==null&&(UA=N),BA.layers.test(Y.layers)&&Ua(BA,y,Y,EA,UA,FA)}}function Ua(w,y,Y,N,L,lA){H!==null&&L.isNodeMaterial&&H.setObject(w,L),w.onBeforeRender(I,y,Y,N,L,lA),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),L.onBeforeRender(I,y,Y,N,w,lA),L.transparent===!0&&L.side===we&&L.forceSinglePass===!1?(L.side=xt,L.needsUpdate=!0,I.renderBufferDirect(Y,y,N,L,w,lA),L.side=We,L.needsUpdate=!0,I.renderBufferDirect(Y,y,N,L,w,lA),L.side=we):I.renderBufferDirect(Y,y,N,L,w,lA),w.onAfterRender(I,y,Y,N,L,lA)}function Ra(w){let y=0;for(let Y of w)Y.texture!==null&&y++;return y}function Vn(w,y,Y){y.isScene!==!0&&(y=YA);let N=IA.get(w),L=D.state.lights,lA=D.state.shadowsArray,QA=L.state.version,BA=q.getParameters(w,L.state,lA,y,Y,D.state.lightProbeGridArray),EA=q.getProgramCacheKey(BA),FA=N.programs;N.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?y.environment:null,N.fog=y.fog;let UA=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;N.envMap=m.get(w.envMap||N.environment,UA),N.envMapRotation=N.environment!==null&&w.envMap===null?y.environmentRotation:w.envMapRotation,FA===void 0&&(w.addEventListener("dispose",kA),FA=new Map,N.programs=FA,N.programVariants=new Map);let WA=FA.get(EA);if(WA!==void 0){if(N.currentProgram===WA&&N.lightsStateVersion===QA)return Na(w,BA),WA}else BA.uniforms=q.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,Y,BA),w.onBeforeCompile(BA,I),WA=q.acquireProgram(BA,EA),FA.set(EA,WA),N.uniforms=BA.uniforms;let DA=N.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(DA.clippingPlanes=X.uniform),Na(w,BA),N.needsLights=Yl(w),N.lightsStateVersion=QA,N.needsLights&&(DA.ambientLightColor.value=L.state.ambient,DA.sunLights.value=L.state.sun,DA.sunLightShadows.value=L.state.sunShadow,DA.directionalLights.value=L.state.directional,DA.directionalLightShadows.value=L.state.directionalShadow,DA.spotLights.value=L.state.spot,DA.spotLightShadows.value=L.state.spotShadow,DA.rectAreaLights.value=L.state.rectArea,DA.ltc_1.value=L.state.rectAreaLTC1,DA.ltc_2.value=L.state.rectAreaLTC2,DA.pointLights.value=L.state.point,DA.pointLightShadows.value=L.state.pointShadow,DA.hemisphereLights.value=L.state.hemi,DA.sunShadowMatrix.value=L.state.sunShadowMatrix,DA.sunShadowCascade.value=L.state.sunShadowCascade,DA.directionalShadowMatrix.value=L.state.directionalShadowMatrix,DA.spotLightMatrix.value=L.state.spotLightMatrix,DA.spotLightMap.value=L.state.spotLightMap,DA.pointShadowMatrix.value=L.state.pointShadowMatrix),N.numLightProbeGrids=Ra(D.state.lightProbeGridArray),N.currentProgram=WA,N.uniformsList=null,WA}function Gl(w,y,Y,N,L){let lA=IA.get(w),QA=lA.currentProgram.id+","+N+","+L,BA=lA.programVariants.get(QA);return BA===void 0?(BA=Vn(w,y,Y),lA.programVariants.set(QA,BA)):(lA.currentProgram=BA,lA.uniformsList=null,lA.outputColorSpace=N,lA.toneMapping=L),BA}function Pa(w){if(w.uniformsList===null){let y=w.currentProgram.getUniforms();w.uniformsList=Ln.seqWithValue(y.seq,w.uniforms)}return w.uniformsList}function Na(w,y){let Y=IA.get(w);Y.outputColorSpace=y.outputColorSpace,Y.batching=y.batching,Y.batchingColor=y.batchingColor,Y.instancing=y.instancing,Y.instancingColor=y.instancingColor,Y.instancingMorph=y.instancingMorph,Y.skinning=y.skinning,Y.morphTargets=y.morphTargets,Y.morphNormals=y.morphNormals,Y.morphColors=y.morphColors,Y.morphTargetsCount=y.morphTargetsCount,Y.numClippingPlanes=y.numClippingPlanes,Y.numIntersection=y.numClipIntersection,Y.vertexAlphas=y.vertexAlphas,Y.vertexTangents=y.vertexTangents,Y.toneMapping=y.toneMapping}function kl(w,y,Y,N,L){y.isScene!==!0&&(y=YA),NA.resetTextureUnits();let lA=y.fog,QA=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?y.environment:null,BA=$===null?I.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:JA.workingColorSpace,EA=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,FA=m.get(N.envMap||QA,EA),UA=N.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,WA=!!Y.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),DA=!!Y.morphAttributes.position,VA=!!Y.morphAttributes.normal,ft=!!Y.morphAttributes.color,at=qt;N.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(at=I.toneMapping);let st=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=st!==void 0?st.length:0,mA=IA.get(N),bt=D.state.lights;if(rt===!0&&(Ot===!0||w!==z)){let lt=w===z&&N.id===O;X.setState(N,w,lt)}let jA=!1,Ze=!1;N.version===mA.__version?mA.needsLights&&mA.lightsStateVersion!==bt.state.version||L.isBatchedMesh&&mA.batching===!1||!L.isBatchedMesh&&mA.batching===!0||L.isBatchedMesh&&mA.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&mA.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&mA.instancing===!1||!L.isInstancedMesh&&mA.instancing===!0||L.isSkinnedMesh&&mA.skinning===!1||!L.isSkinnedMesh&&mA.skinning===!0||L.isInstancedMesh&&mA.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&mA.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&mA.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&mA.instancingMorph===!1&&L.morphTexture!==null||mA.envMap!==FA||N.fog===!0&&mA.fog!==lA||mA.numClippingPlanes!==void 0&&(mA.numClippingPlanes!==X.numPlanes||mA.numIntersection!==X.numIntersection)||mA.vertexAlphas!==UA||mA.vertexTangents!==WA||mA.morphTargets!==DA||mA.morphNormals!==VA||mA.morphColors!==ft||mA.morphTargetsCount!==vt||mA.numLightProbeGrids!==Ra(D.state.lightProbeGridArray)?jA=!0:(mA.outputColorSpace!==BA||mA.toneMapping!==at)&&(Ze=!0):(jA=!0,mA.__version=N.version);let Ft=mA.currentProgram;(jA===!0||Ze===!0)&&(Ft=Ze===!0?Gl(N,y,L,BA,at):Vn(N,y,L),H&&N.isNodeMaterial&&H.onUpdateProgram(N,Ft,mA));let zi=!1,Ue=!1,qe=!1,XA=Ft.getUniforms(),mt=mA.uniforms;if(AA.useProgram(Ft.program)&&(zi=!0,Ue=!0,qe=!0),N.id!==O&&(O=N.id,Ue=!0),zi||z!==w){AA.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),XA.setValue(_,"projectionMatrix",w.projectionMatrix),XA.setValue(_,"viewMatrix",w.matrixWorldInverse);let wt=XA.map.cameraPosition;wt!==void 0&&wt.setValue(_,Tt.setFromMatrixPosition(w.matrixWorld)),nt.logarithmicDepthBuffer&&XA.setValue(_,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&XA.setValue(_,"isOrthographic",w.isOrthographicCamera===!0),z!==w&&(z=w,Ue=!0,qe=!0)}if(mA.needsLights&&(bt.state.sunShadowMap.length>0&&XA.setValue(_,"sunShadowMap",bt.state.sunShadowMap,NA),bt.state.directionalShadowMap.length>0&&XA.setValue(_,"directionalShadowMap",bt.state.directionalShadowMap,NA),bt.state.spotShadowMap.length>0&&XA.setValue(_,"spotShadowMap",bt.state.spotShadowMap,NA),bt.state.pointShadowMap.length>0&&XA.setValue(_,"pointShadowMap",bt.state.pointShadowMap,NA)),L.isSkinnedMesh){XA.setOptional(_,L,"bindMatrix"),XA.setOptional(_,L,"bindMatrixInverse");let lt=L.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),XA.setValue(_,"boneTexture",lt.boneTexture,NA))}L.isBatchedMesh&&(XA.setOptional(_,L,"batchingTexture"),XA.setValue(_,"batchingTexture",L._matricesTexture,NA),XA.setOptional(_,L,"batchingIdTexture"),XA.setValue(_,"batchingIdTexture",L._indirectTexture,NA),XA.setOptional(_,L,"batchingColorTexture"),L._colorsTexture!==null&&XA.setValue(_,"batchingColorTexture",L._colorsTexture,NA));let $t=Y.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&F.update(L,Y,Ft),(Ue||mA.receiveShadow!==L.receiveShadow)&&(mA.receiveShadow=L.receiveShadow,XA.setValue(_,"receiveShadow",L.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&y.environment!==null&&(mt.envMapIntensity.value=y.environmentIntensity),mt.dfgLUT!==void 0&&(mt.dfgLUT.value=Ff()),Ue){if(XA.setValue(_,"toneMappingExposure",I.toneMappingExposure),mA.needsLights&&Hl(mt,qe),lA&&N.fog===!0&&oA.refreshFogUniforms(mt,lA),oA.refreshMaterialUniforms(mt,N,uA,vA,D.state.transmissionRenderTarget[w.id]),mA.needsLights&&mA.numLightProbeGrids>0){let lt=x,wt=0;for(let ae of D.state.lightProbeGridArray)ae.texture!==null&&(lt.textures[wt]=ae.texture,lt.min[wt]=ae.boundingBox.min,lt.max[wt]=ae.boundingBox.max,lt.resolution[wt]=ae.resolution,lt.intensity[wt]=ae.intensity,wt++);for(let ae in lt)lt[ae].length=wt;mt.probesSH.value=lt.textures,mt.probesMin.value=lt.min,mt.probesMax.value=lt.max,mt.probesResolution.value=lt.resolution,mt.probesIntensity.value=lt.intensity}Ln.upload(_,Pa(mA),mt,NA)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Ln.upload(_,Pa(mA),mt,NA),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&XA.setValue(_,"center",L.center),XA.setValue(_,"modelViewMatrix",L.modelViewMatrix),XA.setValue(_,"normalMatrix",L.normalMatrix),XA.setValue(_,"modelMatrix",L.matrixWorld),N.uniformsGroups!==void 0){let lt=N.uniformsGroups;for(let wt=0,ae=lt.length;wt<ae;wt++){let La=lt[wt];gA.update(La,Ft),gA.bind(La,Ft)}}return Ft}function Hl(w,y){w.ambientLightColor.needsUpdate=y,w.sunLights.needsUpdate=y,w.sunLightShadows.needsUpdate=y,w.directionalLights.needsUpdate=y,w.directionalLightShadows.needsUpdate=y,w.pointLights.needsUpdate=y,w.pointLightShadows.needsUpdate=y,w.spotLights.needsUpdate=y,w.spotLightShadows.needsUpdate=y,w.rectAreaLights.needsUpdate=y,w.hemisphereLights.needsUpdate=y}function Yl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,y,Y){let N=IA.get(w);N.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),IA.get(w.texture).__webglTexture=y,IA.get(w.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:Y,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,y){let Y=IA.get(w);Y.__webglFramebuffer=y,Y.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(w,y=0,Y=0){$=w,j=y,k=Y;let N=null,L=!1,lA=!1;if(w){let BA=IA.get(w);if(BA.__useDefaultFramebuffer!==void 0){AA.bindFramebuffer(_.FRAMEBUFFER,BA.__webglFramebuffer),iA.copy(w.viewport),Z.copy(w.scissor),RA=w.scissorTest,AA.viewport(iA),AA.scissor(Z),AA.setScissorTest(RA),O=-1;return}else if(BA.__webglFramebuffer===void 0)NA.setupRenderTarget(w);else if(BA.__hasExternalTextures)NA.rebindTextures(w,IA.get(w.texture).__webglTexture,IA.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let UA=w.depthTexture;if(BA.__boundDepthTexture!==UA){if(UA!==null&&IA.has(UA)&&(w.width!==UA.image.width||w.height!==UA.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");NA.setupDepthRenderbuffer(w)}}let EA=w.texture;(EA.isData3DTexture||EA.isDataArrayTexture||EA.isCompressedArrayTexture)&&(lA=!0);let FA=IA.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(FA[y])?N=FA[y][Y]:N=FA[y],L=!0):w.samples>0&&NA.useMultisampledRTT(w)===!1?N=IA.get(w).__webglMultisampledFramebuffer:Array.isArray(FA)?N=FA[Y]:N=FA,iA.copy(w.viewport),Z.copy(w.scissor),RA=w.scissorTest}else iA.copy(SA).multiplyScalar(uA).round(),Z.copy(KA).multiplyScalar(uA).round(),RA=$A;if(Y!==0&&(N=T),AA.bindFramebuffer(_.FRAMEBUFFER,N)&&AA.drawBuffers(w,N),AA.viewport(iA),AA.scissor(Z),AA.setScissorTest(RA),L){let BA=IA.get(w.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+y,BA.__webglTexture,Y)}else if(lA){let BA=y;for(let EA=0;EA<w.textures.length;EA++){let FA=IA.get(w.textures[EA]);_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0+EA,FA.__webglTexture,Y,BA)}}else if(w!==null&&Y!==0){let BA=IA.get(w.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,BA.__webglTexture,Y)}O=-1};function Oa(w){let y=IA.get(w);return(y.__readFormat!==w.format||y.__readType!==w.type)&&(y.__readFormat=w.format,y.__readType=w.type,y.__formatReadable=nt.textureFormatReadable(w.format),y.__typeReadable=nt.textureTypeReadable(w.type)),y}this.readRenderTargetPixels=function(w,y,Y,N,L,lA,QA,BA=0){if(!(w&&w.isWebGLRenderTarget)){yA("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let EA=IA.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&QA!==void 0&&(EA=EA[QA]),Array.isArray(EA)&&(EA=EA[0]),EA){let FA=AA.getBoundFramebuffer(_.READ_FRAMEBUFFER);AA.bindFramebuffer(_.READ_FRAMEBUFFER,EA);try{let UA=w.textures[BA],WA=UA.format,DA=UA.type;w.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+BA);let VA=Oa(UA);if(VA.__formatReadable===!1){yA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(VA.__typeReadable===!1){yA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=w.width-N&&Y>=0&&Y<=w.height-L&&_.readPixels(y,Y,N,L,sA.convert(WA),sA.convert(DA),lA)}finally{AA.bindFramebuffer(_.READ_FRAMEBUFFER,FA)}}},this.readRenderTargetPixelsAsync=async function(w,y,Y,N,L,lA,QA,BA=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let EA=IA.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&QA!==void 0&&(EA=EA[QA]),Array.isArray(EA)&&(EA=EA[0]),EA)if(y>=0&&y<=w.width-N&&Y>=0&&Y<=w.height-L){let FA=AA.getBoundFramebuffer(_.READ_FRAMEBUFFER);AA.bindFramebuffer(_.READ_FRAMEBUFFER,EA);let UA=w.textures[BA],WA=UA.format,DA=UA.type;w.textures.length>1&&_.readBuffer(_.COLOR_ATTACHMENT0+BA);let VA=Oa(UA);if(VA.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(VA.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,ft),_.bufferData(_.PIXEL_PACK_BUFFER,lA.byteLength,_.STREAM_READ),_.readPixels(y,Y,N,L,sA.convert(WA),sA.convert(DA),0),_.bindBuffer(_.PIXEL_PACK_BUFFER,null),AA.bindFramebuffer(_.READ_FRAMEBUFFER,FA);let at=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await Al(_,at,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,ft),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,lA),_.bindBuffer(_.PIXEL_PACK_BUFFER,null),_.deleteBuffer(ft),_.deleteSync(at),lA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,y=null,Y=0){let N=Math.pow(2,-Y),L=Math.floor(w.image.width*N),lA=Math.floor(w.image.height*N),QA=y!==null?y.x:0,BA=y!==null?y.y:0;NA.setTexture2D(w,0),AA.activeTexture(_.TEXTURE0),_.copyTexSubImage2D(_.TEXTURE_2D,Y,0,0,QA,BA,L,lA),AA.unbindTexture()},this.copyTextureToTexture=function(w,y,Y=null,N=null,L=0,lA=0){let QA,BA,EA,FA,UA,WA,DA,VA,ft,at=w.isCompressedTexture?w.mipmaps[lA]:w.image;if(Y!==null)QA=Y.max.x-Y.min.x,BA=Y.max.y-Y.min.y,EA=Y.isBox3?Y.max.z-Y.min.z:1,FA=Y.min.x,UA=Y.min.y,WA=Y.isBox3?Y.min.z:0;else{let XA=Math.pow(2,-L);QA=Math.floor(w.width*XA),BA=Math.floor(w.height*XA),w.isDataArrayTexture?EA=at.depth:w.isData3DTexture?EA=Math.floor(at.depth*XA):EA=1,FA=0,UA=0,WA=0}N!==null?(DA=N.x,VA=N.y,ft=N.z):(DA=0,VA=0,ft=0);let st=sA.convert(y.format),vt=sA.convert(y.type),mA;y.isData3DTexture?(NA.setTexture3D(y,0),mA=_.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(NA.setTexture2DArray(y,0),mA=_.TEXTURE_2D_ARRAY):(NA.setTexture2D(y,0),mA=_.TEXTURE_2D),AA.activeTexture(_.TEXTURE0),AA.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,y.flipY),AA.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),AA.pixelStorei(_.UNPACK_ALIGNMENT,y.unpackAlignment);let bt=AA.getParameter(_.UNPACK_ROW_LENGTH),jA=AA.getParameter(_.UNPACK_IMAGE_HEIGHT),Ze=AA.getParameter(_.UNPACK_SKIP_PIXELS),Ft=AA.getParameter(_.UNPACK_SKIP_ROWS),zi=AA.getParameter(_.UNPACK_SKIP_IMAGES);AA.pixelStorei(_.UNPACK_ROW_LENGTH,at.width),AA.pixelStorei(_.UNPACK_IMAGE_HEIGHT,at.height),AA.pixelStorei(_.UNPACK_SKIP_PIXELS,FA),AA.pixelStorei(_.UNPACK_SKIP_ROWS,UA),AA.pixelStorei(_.UNPACK_SKIP_IMAGES,WA);let Ue=w.isDataArrayTexture||w.isData3DTexture,qe=y.isDataArrayTexture||y.isData3DTexture;if(w.isDepthTexture){let XA=IA.get(w),mt=IA.get(y),$t=IA.get(XA.__renderTarget),lt=IA.get(mt.__renderTarget);AA.bindFramebuffer(_.READ_FRAMEBUFFER,$t.__webglFramebuffer),AA.bindFramebuffer(_.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let wt=0;wt<EA;wt++)Ue&&(_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,IA.get(w).__webglTexture,L,WA+wt),_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,IA.get(y).__webglTexture,lA,ft+wt)),_.blitFramebuffer(FA,UA,FA+QA,UA+BA,DA,VA,DA+QA,VA+BA,_.DEPTH_BUFFER_BIT,_.NEAREST);AA.bindFramebuffer(_.READ_FRAMEBUFFER,null),AA.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else if(L!==0||w.isRenderTargetTexture||IA.has(w)){let XA=IA.get(w),mt=IA.get(y);AA.bindFramebuffer(_.READ_FRAMEBUFFER,G),AA.bindFramebuffer(_.DRAW_FRAMEBUFFER,V);for(let $t=0;$t<EA;$t++)Ue?_.framebufferTextureLayer(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,XA.__webglTexture,L,WA+$t):_.framebufferTexture2D(_.READ_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,XA.__webglTexture,L),qe?_.framebufferTextureLayer(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,mt.__webglTexture,lA,ft+$t):_.framebufferTexture2D(_.DRAW_FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_2D,mt.__webglTexture,lA),L!==0?_.blitFramebuffer(FA,UA,FA+QA,UA+BA,DA,VA,DA+QA,VA+BA,_.COLOR_BUFFER_BIT,_.NEAREST):qe?_.copyTexSubImage3D(mA,lA,DA,VA,ft+$t,FA,UA,QA,BA):_.copyTexSubImage2D(mA,lA,DA,VA,FA,UA,QA,BA);AA.bindFramebuffer(_.READ_FRAMEBUFFER,null),AA.bindFramebuffer(_.DRAW_FRAMEBUFFER,null)}else qe?w.isDataTexture||w.isData3DTexture?_.texSubImage3D(mA,lA,DA,VA,ft,QA,BA,EA,st,vt,at.data):y.isCompressedArrayTexture?_.compressedTexSubImage3D(mA,lA,DA,VA,ft,at.width,at.height,EA,st,at.data):_.texSubImage3D(mA,lA,DA,VA,ft,QA,BA,EA,st,vt,at):w.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,lA,DA,VA,QA,BA,st,vt,at.data):w.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,lA,DA,VA,at.width,at.height,st,at.data):_.texSubImage2D(_.TEXTURE_2D,lA,DA,VA,QA,BA,st,vt,at);AA.pixelStorei(_.UNPACK_ROW_LENGTH,bt),AA.pixelStorei(_.UNPACK_IMAGE_HEIGHT,jA),AA.pixelStorei(_.UNPACK_SKIP_PIXELS,Ze),AA.pixelStorei(_.UNPACK_SKIP_ROWS,Ft),AA.pixelStorei(_.UNPACK_SKIP_IMAGES,zi),lA===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&_.generateMipmap(mA),AA.unbindTexture()},this.initRenderTarget=function(w){IA.get(w).__webglFramebuffer===void 0&&NA.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?NA.setTextureCube(w,0):w.isData3DTexture?NA.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?NA.setTexture2DArray(w,0):NA.setTexture2D(w,0),AA.unbindTexture()},this.resetState=function(){j=0,k=0,$=null,AA.reset(),hA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let t=this.getContext();t.drawingBufferColorSpace=JA._getDrawingBufferColorSpace(A),t.unpackColorSpace=JA._getUnpackColorSpace()}};var Kr=class extends nn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let A=new ke;A.deleteAttribute("uv");let t=new _e({side:xt}),e=new _e,i=new xi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ht(A,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new sn(A,e,6),o=new Mt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new ht(A,Yn(50));a.position.set(-16.116,14.37,8.208),a.scale.set(.1,2.428,2.739),this.add(a);let c=new ht(A,Yn(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new ht(A,Yn(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new ht(A,Yn(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let B=new ht(A,Yn(20));B.position.set(3.235,11.486,-12.541),B.scale.set(2.5,2,.1),this.add(B);let g=new ht(A,Yn(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let A=new Set;this.traverse(t=>{t.isMesh&&(A.add(t.geometry),A.add(t.material))});for(let t of A)t.dispose()}};function Yn(n){return new Ci({color:0,emissive:16777215,emissiveIntensity:n})}var Ol={sh:[{p:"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",t:"lQC5AJQA4wBaAFsADwAQAN8ADgC1AA0AkwC8AJIAvACRAJIAqQC8AJMARAENAT4BmgC9AJkA5wBLAEwAwACXAJgAIQG8AKkA5gBWAOEAuQCVAJYAlAC5AKkAvwC5AJYAAQEaATYAmACqAMAAiACJAMEAEwErACwAhQCGAMUAvwCXAMAAGQDoABgAhgCHAPMA8wDFAIYAJAAlAO0A0wBxAHIAFADqABMAxgCQALsAxgCOAI8AAgADAK0AzAAGAAcAyQCNAKwAiwCMAMgAiADBAKsAPgD+AD0AawDaAGoA9wCJAIoAkACRALsAvwCWAJcAAAABAKcAbQDSANEAgwDyAMQAxADyAC4BpwABAK0ApQCmAK0ArQABAAIALQDwAMMArQCmAKcAzgCcAM8ABAAFAK4A4AAHAAgArQADAMsAMQHLAK4A1wAEAXMABADLAAMAeQAdAQkBBgDMAAUAnwDNAJ4AkQC8ALsA6QAbABwA9QAhAMcAzwCdAK8AnACdAM8AmQC9AKoAvQCbAM4AiwD3AIoA9wCLAMgAygCkAPgApAClAPgAFgAXAOwAuQC/ACIBzQCvAJ4AogD5AKEAogCjAPoAJgAnAMIALgDwAC0AoAAWAZ8AmwC9AJoAIQAiAMcAfQB+ALMAjACNAMkAXgAXAV0AUgC4AFEAuwEvAaMBGgAbALoAbwBwALAAbwCwANIA0wBwAHEAzgCbAJwAdgB3ANUA0QD9AGwACgC1ALQABQDMAK4A1wB0AAUBdAB1AAUBcwAEAXIAMwHCAbYAFQAWAL4AcADTALAAaABpALIArADIAMkAZQBmAGcAOAA5ANYAzAAHAOAA2QBoALIAZABlANkA1AA9AWEBqgC/AMAA7gAnACgA0gBtAG4A0QBsAG0A2QBnAGgA2QBjAGQAQABBANQAaQBqANoAbwDSAG4A8QBuAW0BZAGqACUBAwE5ADoA1QB3AHgAcwB0ANcAfwDbAH4AhwCIAKsABACuAMsAjQCOAKwAfQDeAHwACQF4AHkAswDeAH0AowCkAMoA8gCDAIQATABNAKgAkwCUAKkA9AAeAB8AgQAUAfEAFAGBAIIAggCDAMQAmACZAKoAnQCeAK8A2wB/AIAAaQDaALIAAAHUAEEAFgGhAPkA2ABjANkAYgBjANgAyACMAMkAewDdAHoAdgDVALEAkADGAI8ABgFiANgABgFgAGEAIgAjAPYAowDKAPoAYAD7AF8AXQAXAfwAMgHsAa8AXgBfANAAQQBCAAABfADeAHsAWgDjALYA8gCFAMUAdQB2ALEAuABQAFEAQQHRAGABDAEIAAkABgEgAUABCwEQABEAIwHGALsAtQAKAAsA+wEkAboB+QCiAPoACwAMALUAqwDBACQBCgC0AAkADwDfAAoBzQAyAa8AFgEyAc0AMQGtAMsApQCtAPgADgAPAAoBygAxAUMBDQC1AAwAygD5APoAtQAKATgB6wAUABUAJAH3AMgAzgBmASUBJAD2ACMAHwD1APQAFQC+AOsAMAH2AO0AzgAlAb0AGgAPARkAFQE7AekAIwGsAMYAGQAPAegAqQAiAZMBhwCrAPMALgHyAMUAIgG/AGMBqwDFAPMA6ADsABgALwH1AMcA6gAQARMAiQD3AMEAGwDpALoA9QAgACEAtwGzAC0BuwC8ACEBGwEwAAcBLgAvAPAAFQEdAB4AbAFXAYABsQG7ACEBJADtAPYA8QBtAS0BJQARAe0AKAApAO4A9gDHACIAJQAmABEBEgEqAO8AxgCsAI4AEgE6Ae4A1wFlASMB7gDCACcALAHsAOgAEwHvACsA6gAUAOsAvgDqAOsA7wAqACsAGADsABcAKQAqABIBwwC5AXUBVAFnAfABFQEeAPQAMAAxAAcBMgAcATEA7AC+ABYAyQHLATsBswB+ANsAHAAdAOkALAAtAMMACwEQATkBJAHBAPcAOgHlAeYBIAD1AB8AhQDyAIQAHAEHATEA2wDxAC0BKwHlALcANwABATYAMwAIAdwAVgDmAFUAAgE3ADgAKgHmAOEALwAwABsBJwHdAN4AKwHnALgAAwHWADkAKgG3AOYA/ADjAFwACQHVAHgARwBIAA0BOADWAAIBuABSAOUAWgC2AFkAoQAWAaAAtgDiAFkAWADiAFcA4gBYAFkAewHIAGUBJgHSALAA4QBWAFcAeQB6AB0BMQHKAPgAVAC3AFMAtwDlAFMAqgC9ACUBUAC4AKgA5QBSAFMAQQGyANoArwDOAM8AUACoAE8AQAHQAPsAVABVAOYAWwGwADUBHgE8AD0A4AAoAcwA/wA+AD8AVwDiAOEA/wBAANQA5gC3AFQATgFQAUQBQAD/AD8AKQHiALYANwGxANUARQAfAUQAtAC1ADgBHwEZAUQAEAALAd8AewDeAN0A4wBbAFwASgH5AEMBBAE1AdMAzAAoAa4AAAFDABkBqAC4AOcA1QAJATcBTwCoAE4ASADkAA0BSABJAOQAZwDZAGUACAE/AdwAKQHhAOIASwDnAA4BMgAzANwA2wCAAPEA5QArAbgATgCoAE0A5wBMAKgAIAHYAEEBbAD9AGsA8QCAAIEASQBKAA4BMwA0AAgB2ADZALIAJwHeALMAPAAeARgB/ABcAF0A+wDQAF8ADgHkAEkA4AAIAAwBYgAGAWEA8gFpAX0BRgHQAEAB4wD8ADMBYAHRACYB2gBrAP0A/wA0Af4AAwE7ABgBNAH/ANQAPgD/AP4AQgBDAAABGQFDAEQAGAFwATwBCAEaAT8B1gABAQIBAQE3AAIBOgA7AAMBOwA8ABgBBAHXADUB0wByAAQBdQCxAAUBsQDXAAUBIAEGAdgAYAAGAfsAVQFqAYsBGwE2AfAANAA1AAgBGgE1ADYAagHdACcB1gADATwBCgHfADgBtQAOAAoBEQASAAsBEAESABMACQC0AAwBtADgAAwBAAEZAT0BRgBHAA0BSwAOAUoAQgHnACsBGgC6AA8BugDoAA8BEAHqADkBCwESABABJgDCABEBwgDtABEBEgHvADoB7gApABIBLADDABMBwwDvABMBggDEABQBxADxABQB9AC7ARUB6QAdABUBMgEWAfkAnwAWAc0AXgDQABcB0AD8ABcB/gA0AXEBAwEYATwB5AA+AQ0BPgFPAVEBGgEBAT8BCAE1ABoBNgEbAQcB8AAvABsBMgDcABwB3AAHARwBegDdAB0B3QAJAR0BPQD+AB4B/gAYAR4BRQBGAB8BDQEfAUYAQQHYALIA0QDSACYBuQAiAakA9AD1AC8BZAFjAaoAIgFjAYkBOwG6AOkAxwAwAZYBrABlAcgAwgDuADoB7AFmAa8ALAG+AOwANQGwANMATAH8AEYB2wAtAbMA9QF2AdYAtAA4AUcBQwH5AMoAMwG2AOMARAEfAQ0BhwHhACkBQgHkAA4BSQG3ACoBQgEOAecAywFrAboAUgFkAXoBbgHEAC4BcgHcAIQBVwH7AboBwwDwADYBxwD2ADABsQG+AdcB5gFvAcIAjQEwAW8BMQGuAEMBrQAxAfgAtABHAeAA3wALATkB0ABGAfwAYQFQAXcBPQHUAAABcwHXALEA8gFzAbEAUAE9ARkBBwHcAHIBbAEuAcUACQFqAWkBNQHXAHMBSAHfADkBRwG1AeAAfAHqAL4AtQG2AUoB7wDDAHUBlAF7AVMByAG7AaMBVgHKAc0BcQFwAf4ANwEJAWkBGQEfAUQBrgHCAUwBTQFCAUkBSwFOAVEBAQHWAHYBjAEtAW0BBgFAAfsAIAFFAUYB2gD9AEEB0QBBAf0ASQErAbcAQgErAUkBrgAoAUMBKAFKAUMBTgFEAT4BGQFEAVAB7QFBAWABWwEmAbAAIAFGAUABRQFMAUYBSAE4Ad8ASgEyAfkAZwHxAfABRwE4AUgBTwFNAUkBQgFNAeQAKAG1AUoBRwG2AbUBTAEzAfwANQGGAVsB7wGcAZIBUQFPAXgBSQEqAU8BPgHkAE0BTwE+AU0BTgFLAVABhwEqAeEAwgEzAUwBcQE0AYMBPQFQAWEBPgFRAU4BhwFiAXgBZAElAXoBLAHoAGsBkwEhAakAMAHtAG8BOQFnAUgB8QHqAHwBLQGMAbcBggH1AXABkwEiAYkB9AHNAXoBlAGgAXsB7wB1AToB3gHdAdEBcgGFAQcBXgG4AeABlgEwAY0BNAHUAGEBAQF2AfYBdAGGAZEBWwGGAZwBcgGEAVwBmQE2AYUBXQHyAX0BgwFaAXEBBwGFATYBuAHcAd0BXwF2AfUBVQGLAaEB7wEmAVsBIAHtAUUBSwF3AVABrwH5AacB9wGdAa4BeAGIAVEBqgBjAb8AUgHMAYkBJQFmAXoBYwFkAVIBIwFlAawAewFlAVMBrwBmAc4AZgFUAXoB0AFUAewB0AFKAbYBfAG+APMBfwHzAWsBagEJAd0AaQFVAX0BJwG3AYsBaQFqAVUBugBrAegAawFWAX8B+wHFAKsAgAFuAS4BbgHxAMQAjAF+AbcBgAEuAWwBbQFuAVgBwgBvAe0AWQHoAY0B/gBwARgBcAFaAYIBgwE0AWEBcAFxAVoBhAHcAD8BcgFcAYUB8gGxADcBcwFdAZEBfQGiAc4BkgGoAfcBuQHDADYBdQFeAeQB9QHWADwBdgFfAfYBSwFRAYgBlwGDAY4BhwF4AU8BeAFiAYgByAE7AbsBxwCWAS8B8AF6AVQB8wFoAXwBnwHrAZQByAB7ASQB8wG+ACwBfAFoAfEBvwHBAawB/AGXAf0B0wHUAbwBmAGEAY8BygHMAc0B9AF/Ac0BuAFeAZkBWAFuAYABigHrAecBIQGTAbEBWgGDAZcBVQGhAaIBdwGOAWEBgwFhAY4B9gGPAT8BhAE/AY8BmgGFAVwBmgGZAYUBkQGGATUBhgF0AZwBKgGHAU8BhwEpAcIBpwGuAZ0BSwGIAfkBUgGJAWMBiQF5AZMB5wHlAeoBJAF7AaABJwGLAWoBfgHVAaEBbQFYAYwB1AHWAbwBWQGNAW8BjQGBAZYBrwHDAfkBmwF0AZEBrAGkAasBkAGaAaUBhAGYAVwBgAHeAeIBcwGRATUBkQFdAZsBpwGIAWIB7QHuAfgBqQGTAXkBqQGxAZMBnwGUAVMBlAGKAaABqwGYAY8B2gHbAcEBlgGBAaoBLwGWAaMBmwGtAXQBfQFVAaIBjwGsAasBpQGaAVwBuAGZAZABXgG5AZkBpQFcAZgBmQGaAZABtAGyAa0BrQGbAbQBqAGdAfcBkgHuAe8BqAGSAZwBdAGzAagBowGqAccBgQG9AaoBvgG9AZ8BjQHoAYEBuAHdAeABugGgAVcBfgGhAYsBoQGVAaIBvwHAAcEBxgHFAaYBqgGjAZYBqQGwAccB1QGVAaEBfgGMAdMBqwGlAZgBfgHTAdUBxQGOAcMBjgF3AcMBrgGnAWIBnQH6AacBnAF0AagBdAGtAbMBqQF5AbABqQGeAbEBvQGBAZ8BsAHIAccBrAGPAV8BqwGkAf4BvwFfAfUBXwG/AawBtAGbAV0BrQGmAbMBrgFiAcIBTAFFAfcB+gGoAbMBxQHDAcQByQGwAcoByQE7AcgBvgHYAb0BsQEjAbsA2wHaAZUBpgGtAbIBxAGzAaYB+gGvAacBXQF9AbQBzgG0AX0B4AC1ASgBRwFIAbYBSAFnAbYBtgFnAdABiwG3AX4BtwEnAbMA3AG4AZAB3wFXAaABdQG5AV4BNgGZAbkBVwFsAfsBJAGgAboBFQG7ATsBLwG7AfQA1AGMAVgBvAHWAf4BnwFTAb4BngGqAb0B1wG+AVMB2AG+AbEB/AGCAVoBvwGCAcAB/QHFAcYBzgHPAbIBzwHZAcYBrAHBAdsBhwHCAWIBtgDCASkB+QHDAXcBxAHDAa8BxAGvAfoBxAGmAcUBxgGmAbIBjgHFAZcBzwHGAbIB/QHAAfwBqgGeAccBqQHHAZ4BxwHIAaMByQHIAbABygGwAXkByQFWAcsBzAHKAXkBVgHJAcoBawHLAVYBOwHLAboAiQHMAXkBzQHMAVIBegHNAVIBVgHNAX8BzwHOAaIBtAHOAbIB2gGiAZUBwAHZAcEBVAHQAWcBSgHQATIB1gGlAf4B3gHSAd0B0gHpAeMB4wHgAdIB1AHTAYwB1QHTAbwBWAHhAdQB3AHWAdEB/gHVAbwB1QGkAdsB1gHUAeEBkAGlAdYBZQHXAVMBsQHXASMBsQGeAdgBvQHYAZ4B2QHAAf0BzwGiAdoBwQHZAdoBzwHaAdkB1QHbAZUBrAHbAaQB1gHcAZAB3QHcAdEB4QHiAdEB3QHSAeABgAFXAd4B3gFXAd8B6QGgAYoB3gHfAdIB6QHSAd8BdQHkAToB4gFYAYAB1gHhAdEB0QHiAd4BWAHiAeEBWQHlAecBWQHmAeUBXgHgAeQB6gHgAeMBOgHkAeUB5AHgAeoBbwHmAVkBOgHmAcIA4wGKAecB5wHrAegBgQHoAZ8BWQHnAegBoAHpAd8BigHjAekB5wHqAeMB5AHqAeUBlAHrAYoBnwHoAesB0AHsATIBZgHsAVQBQQHtASAB7gHtAWABYAEmAe8B7gGSAfgBnAHvAVsBYAHvAe4B8QFnATkB8AFoAfQB8QE5AeoAaAHwAfEBcwHyAV0BaQHyATcBawHzASwB8wF/AfQB8AH0AXoB8wH0AWgBcAH1ATwB9QGCAb8B9gE/AQEBXwGPAfYBTAH3Aa4BRQH4AfcB+AFFAe0BkgH3AfgBSwH5AXcBpwH5AYgBqAH6AZ0BxAH6AbMBxQD7AWwBJAH7AasAlwH8AVoBwAGCAfwBxQH9AZcB2QH9AcYBqwH+AaUB1QH+AaQB",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="},{p:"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",t:"IgIjAjsCegJ9BW4EOwKAAiICJgRmBn8CgQIjAiQCIwN4BB8DKAI+AooCegJuBBgDKAKKAicCGQGgAxADKAIpAj4C4gNaAtkC6wOLAgoEEQISAh8DHAI8AhsCSgNcAF0A4wAOA+IAGQIaAhsCPAIZAhsCSAKqAkoDgAIgAiECHQO2AVgD6gN+An0CSQSiBIcCHgIfAj0CGQI8AhgCHQIeAoMCEgATAKoDrAMbABwAgAIhAiIChgIpAioCKgOJAioEAQA/AjECiwLrA10EMAI/AosCEQCqAxAAPwIwAjECGgDYAxkAPwIBAAIAkwPmAOcAPwICAIwCAgEDAQkDaALnA/8CAwCMAgIABgP5AAcDAQAxAgAATAWYBAgEBQCoAyUDLgKnAy0CeAIWA+kDKQKGAj4CIwMSAhMChgIrAiQDqgEeA8UCJgOoAwcAYwKZBvcCCgDXA6kD5gPrAoADFAEVAeUCKASGAiQDhgPxAskDBAAlA4wCLwKLAi4CKwKGAioCJQHnA/0ChwImA0kElQG7A5QBKAMpA4gC/QAIA/wAPAKCAhgClgPQA9MAggIiAxcCFwIYAoICLgEAAy0BYAH3AvMCFQIWAiID/QPuAoMDIwMUAoUChQIUAhUCcgMfAY8DhQIVAiIDrQDoAucC+wJDAY4DfwIQAhECbQRaAuIDEAIhAw8CfwIhAxACSwX4A0oFgwFUAsoCLQMVABYAvwFaA74BCwKPAgoCjwIJAgoCGQS9Ar4CQAKPAgsCzAL3A1YCDgKQAg0C4gLCBLgEEwIUAiMDkQVvBZAF1wHYAbMCLwMIAo4CXwO/A2wAEgTmBY4CLwMGAgcCkwDCA5IADwOfAxYBBAKTAgMCCgOcA/4DkgIBAgICMgMBApICsgCzAIEDAgIDApMCXALjA5EEQQKTAgQC2QN2AXcBMQGRAzABEwSNBpICHwQCA2oClwL8Af0BlwL9AUICBQOXA0UE3QAMA9wANgP6AZYCmQL3AfgBOgOZAkMCZgb0BH8CFwNVARgD+wGWAvoBrwQhBFYFlwL7AfwBOwH6AjoBAAKYAv8BuQK3Ak0CCAIJAo4CxQMIAQkB1wMMACcDCAAJACYDDgAPACgDdQP6A9sCCgCpAwkAjADTAmsDkACRANQCDwApAygDKAQ+AoYC6wQzBFgDqgMTACsDuwLPAdAB9gPCAlECJwQbBUAChwGIARwDLAMTABQAqgMRABIAYwBkAKsCmQQPBf8EOAOyA+4D3gHfAUMDLQONAiwDGQCrAxgAfgZ/BhQEMAOsAx0AAwAEAIwCCAAmAwcArAPYAxsAMQOtAyAAqwMZANgDMgMuBHoEFQAsAxQARQBSA0QAqwMtAxgAHgAwAx0ADAKQAkACHgAfAK0DUQAWA1AAHQO0AbUBHgCtAzADrwMkADMDFgEXAQ8DNAOxAyYAOAH5AjcBSgFLAVsCJQCxAyQAJgH/AiUBrQMxA5ECZQF1AmQCrgPiBJYGmAJCAv4BVQEXA1QBJwAoALADVgPQAdEBqQHHAqgBJwCwAzQDLQC3AywA7QHuAbIDeQIPBDgCjwFhA44BPwM1AysAPwMsALcDgQI7AiMCsAM1A5UCYgBjAKsCJwA0AyYAugDtArkAlAJBAgUCEASEAoACLwQ1Az8DMACfAi8AEAOgAwAELgCeAi0AYwN3AXgBdgNMAU0BOgObAvUBMgCcAjEAXgHyAl0BMQCcAkQCOgKxAbIBrgGvATMCogIzADQAawF0AmoBMABEAp8CNgCgAjUAcgJAAUEBOAA5AKMCPQE1AnMCagF0AjYCRQI1AKACOwA8AEYDHAIdAjwCowI6AKUCOACjAjcAtgJKAEsApQI7AEYDBAIFAkECRgI3AKMCTgBPAHgC3QGkAkUDwQK+A1wDNABFAqICqAJdAF4AAgKTApICWwBKA6oCgwI8Ah0CSgOoAkgCfwIfAyYEYABLA6wCQgPhAeIBSwNiAKsCTAOaAZsBSwBMALYCXwCsAqgCSwKyAt4DYABhAEsDyARDAuwDqwJJAksDQQCxAkAAXAa/BLEEQQBCAFAD6ANvAg4D1AKPAJAApgJHAkYDXABKA1sAvgNbA2UArQJaAKoCRQSIBNgEEgHeAncDWwCqAloAWABZAK0CcgJmAnMCGQNXAVgBZABlAFsDuQG+Ar0CLgNCBuAEGQS+AlACQQOgAjYAXQLhAjsEDQAoAwwA2ADZAAsDCAP7APwAgQIlAioDmwL0AfUBBgIvA5QC9AGbAjsD9gE6A/UBLwOOAi0ECwDXAwoAmgI5AzcDWwGIA1oBNwPxAfIB8QE3A/ABfwIgAyEDOQPwATcDmgQrAywE6AMOAw0DOQPvAfABxQMJAX4DMQBEAjAAswPtAbID6AMMA28CBQPwAJcD7AHtAbMD6wHsAbMDCwScAkQDkQMxATIBWgTnA2gCPQPnAbUD0wDUAJYDtQPnAegBcgQCAx8EaAU8A8YFrwJeBPID3gGkAt0BLwGQAy4BQABPAz8A6ALpAl8CRwHbAnQDUANDALICUgNHALQCywJUAoIFtQJIAEkAzwG6As4BqAJKA10ARwBIALUClwWVBZQF2gGnAkcDfQB+ANkCtgJJAEoA8AI+BGECoQJDA0ID5gLkAl4CtAPjAeQBPQO2A+YBsQCyAOkCtQJJALYCDgAoAw0AMQSkAkMDQwPgAeEBTgK6AhgEywLKAlQCtQK2AkwC4QFCA0MDUgNFAEYAmACZANUCmQI6A/cB5wE9A+YBUAOxAkEAjANtAW4BXwBgAKwCygQYBU8FTgVNBKYEuAPcAUUDRQPcAd0BdAY2BD8FFwRwBFUD2gFHA9kBVAO/AcABvAJXAwwE8wNPBU4F2QFHA7kD2gHbAacCXwNsAG0AyQHKAU0CHgT6AmYCxwHIAckBCANrAvsATQLHAckBIAH8Ao8DGgTHAlMC5gPsAmACywHMAbkCRQVxBIcETgLMAc0BuQLKAcsBugLNAc4BZQH1AmQB5QPmAl4CqgMrBCkDvAPWAdcBTgNTAFQA+gPcAlsCeQJ6ANgCtwLEAcUBwgRQBOwEVgO7AtABzgLPAuADaAP3A8wC0QHSAU8ChwRSBEUFxgHHAU0CxgG3AsUBEQSCAoMCVwPTAdQBzQG6Ak4CvAJPAtIBwwFVA8IBYgOjAaQBwgFVA7gCJgMJAKkDwwHEAVUDuALBAcIBYAN2BBsDYAOLAYwB9QNqBU8CvgG/Ar0BvAG/AlACAQRmBKEDoAGhA58BuAJUA8EBAQQUA3cCwAHBAVQDFwIiAxYC0wFXA7wCLAQsA40CUAK7AbwB2AOsAy4DTABTA7YCQgakBDsGeAI3Ak4ADQKQAgwCeAJPAFAAGQNYAaIDTQNOA1QAJwKJAiYCTQNUAFUAqQCqAOEC3QOvAk0DdwKiARUDUQBSAE4D1AJsA48A4AFDA98BTQNWALACTQBOADcCeQJ4AHkAEwOhA2YEogGjARUDUAAWA3gCxgJiA6UBygKCAYMBoQEUA6AB2QJvA30AdwKhAaIBdgKeARMDwwDEAPAC9QJjAmMBoQF3AhQDnQF2AhIDPQA+AKYCsAJWAFcASwJQA7IC/gH/AZgCmARMBboFbwSFAiIDsAJXAFgAtgPkAeUBEQObAZwBugNIA5gBmAFIA5cBNAA1AEUCUQKTAcACwAKTAZQBnwJAAy8AlwGpApYBxgFNArcClwFIA6kCRACyAkMAJQKBAiQCvwK8Ab0BpANxAHIArQKwAlgAwgKRAZIBnAGdARID4AKkAKUAfAKKARsDIgH8AiEBOQJ7AnUAjgHEAo0BsQDpArAAjgFhA8QCUgHNAmcDkQHCAl0DCwIMAkACUQLCApIBNwJ4AukDlQGWAUkDkwOUA0QEpgGnAccCNQRQAr8CpwGoAccCUAK+ArsBpQOGAYcBpgHGAqUBugG7Ab4CJgIqAyUCEwSTAkECEgSOAo8CxQKpAaoBuAG9AlkDLAItAqcDqQFTAscCcwI8AT0BqgGrAR4DoQOgARQDugG+ArkBewI5AiMEtAEdA30CvQK4AbkBIAMPAiEDIQQSA3YCtQG2AR0DEQOcARIDOgKtAa4BMwKxAToCZQRwAuUDfQI6ArMBegIZAwIEuAFZA7cBmQQpBIgCfgIeA6wBAwSjA2cEgwGEAVQCJAMsAqcDgQGCAVUCkAIOAiADVQKCAcoC9QQoBO8FdAJkAnUCYAOMAY0BIAKAAoQCVgFXAXoCpgOIAYkBfAHLAmUDiQGKAXwCgQIqAyoENQMpACoAhQHJAoQBfgKtAToCQQM2ADcArwGwATMCrgEzAjoCPgO1A+kBrAGtAX4CgAGBAX8BOQA6AKMCQACxAk8D3AOtAqoCqQJIAwcEsAGxATMCgQFVAn8BxQXEBf4FAQIyAwACcAZLAt4DHAOIAaYDcALmAuUD8wBtAkYEIwAkAK8DYAONAcQCTwK8AvUDdgHZA8ADIQAiADEDWwOrAmQA4QSRAiQGagBrAL8DRgBHAFIDvwNeA2oARgKjAhUEZgC+A2UAaQBeA1wDzAKDAIQATAOuApoBzwKCAIMARQKgAvADzAJWAs8CXgBfAKgCUwNMAE0A7ANDApkCXwPDAr8DNwM7A+0DowPWA3AAMQMgACEAmQI2A+wDXAM3BMECzwKBAIIAEgSPAkACPgKJAooCBAAFACUDzwKAAIEAJgOHAqgDgADOAn8ACAIvAwcC+AH5AZkCUgJdA/YDhgCHANECkAFSAo8BaQOJANAClADXAtYCaAOFAIYAkQFdA5ABaQPQAlcCZgNTAVQBbAONAI4AgwO+AL8AiwCMAGsD9wIdBHEEvQDIA7wA0wKNAGwDdQGKA3QBjACNANMCGwToAl8CTwFQAdIChwBpA9ECWAJsA9QCwgNuA5IAHQEeAXIDrACtAHwDlADWAsIDlQCWANcCaAOGANECkQBuA9QCygG5Ak0CTwPzA6YC1wKWAJcAXANnAGgAlQDXApQAawP4A9ACaQOHAIgAfAM7BOECugLPAbsCFAHlAnsD1wKXANUCcgBzAKQDEQRvBCIDewIaA3MAUgBTAE4DqQHFAlMCcwB0AHsC2AJ7AG8DEASAAjsCbwN7AHwAnQGeAXYCeAB5AjgCdQQaA3sCEAREBYQCOwFzAmYCdQB2ADkC2QDaAAsDOQJ2ADIC+wJCAUMBBAEFAWwCdQB7AnQAdwA4AjICLAFpAisBogMOBBkDegJXARkDDANuAtsAeAA4AncAeQJ5AHoAiQOLA3EBGQEQAxgBiwEbA4oBVgEYA1UB1gNuAG8A0AKJAIoAzgJYBOIDTwHSAmoDegIYA1YByQJUAoQB2QJ/AM4CdgMNBN0COgA7AKUC3ANKAq0CUgFnA1EB0AL4A1cC6QOvBPQFNAJtA5oAzQJSAVMBhARnA80CuQLMAU4C8AKEA8MAcQCkA3AA+AJsAW0BWQHVA6ID4AJ4A6QAogNYAVkBjQPOAzQBSwHdAlsCQgFyAkEBGAEQA3EC3AJKAVsCmQP4AAYDTgFPAWoD5ALmAp8A1QJtAzoEAAEBAQMDmQBtA9UCfQUCBN4F1wLVAlkCdQJmAWcBsAKtAkoCWwFcAcwDXALgAuMD5APkAt8CeAPfAqIA4QPXAlkCXAJ4A+ACEgETAd4CpgDjAuACzwONAzUBegPjAqcAxwDJA8YAegOnAKgABgb2Aj8E/AOTBGACegOpAOECnQCeAOYCoAJBA/ADnABwApsAPgPpAeoBnQDmApwA8wNHAqYCowB4A6IAHAOlA4cBoADkAp8ARwC1ArQCMwQdA1gD5AKhAN8CngCfAOYCfgLqAx4DmQGaAa4CogDfAqEAegPhAl0CiwBrA4oArgDoAq0A0wOYA+4ArwDoAq4AcAMaARsBnwVqAgMDfAOrAKwA6QLoAq8AWAO2AbcBgQOzAMcDDAAoAycDFwAYAC0DDwHiAnkDEgIjAx8D6QKvALAAFgNOA/IDxwO1AIADtwDsAoAD2QG5A9gBtwC4AOwCRwKlAkYD8wOxAsoEsgCBA+kC7QLsArgA3AG4A9sBvADIA4IDnAIyAEQDRQLxA6IC6gIMAQ0BuAN/BE0EuAC5AO0CRgM8AD0AtQC2AIADugOYAZkBfAOtAOcCZgL7Ah4EuwC8AIIDsgGzAToCewMTARQBHgI9AoMCcAI0ApsABgCoAwUAewPlAq0EMAKLAi8CEgF3AxEBhAIfAiACEAHiAg8BEQF3A8QDBgKUAgUC4wPjAqgEswG0AX0C5ALkA14CHAFxAxsBYgJfAfMC3gR0BdoC1QKXAJgA2gJxAxwBOQOyA+8B/QH+AUICvALSAdMBcQIXARgBlgGpAkkDhgHJAoUBnQQ9BIED/wPlAp8DZQTyBXACpgJGAz0AeQMOAQ8BFwFxAg8D7wKDA8AAMQRDA6ECwQDCAIQDwQDvAsAAQgO0AzAE6gJ/AwwB/gNsAgoD8ANBA0YCCwEMAX8DngIuAEAD7wNAA58CwQCEA+8CNwBGAkEDggPtArsA4wFCA+IBhAPwAmECzALPAoMAxgMLAX8DfgMJAQoBSwFMAd0CCgMGAZwDkgGTAVECyACGA8kDPwP2BC8E2gPKA8sAswPqAesB5gG2A+UByADJAIYDPgOzAwUExgCFA8UAyQOFA8YA7ALtAmACiwTZBXwFUQPWAbwDvgCDA8gDHgEfAXID3gFDA6QCNAKaAJsADAUdBUQExQCFA/ACPAKDAoICfQHLAnwB8gJeAWICJwSQAiADLQMWABcAdwAyAnYA8wJfAWAB+wGXApYC9wJiAWMCtgO0A+QBIwCuAyIAYAFhAfcC6gPFAh4DXwFiAl4BuQJOAhcEfQF+AVUCXAO+A2cAywJ9AVUCfwFVAn4BFQMiBHcC9QJjAWQBPwBPAz4AWgCtAlkAUQLAAmgETgNNA68CdQJlAWYBMwBEAzIA9QJlAWQCYgFjAWMCdQI2AnQCZgPNAlMBXAFdAfICOQE6AfoCCgQ/AowCQwFEAY4DIAMOAg8C+wJmAnICKQA1AygAdQNJAdwCLAIkAysC2wJHAUgBRgFHAXQDKQMPABAARgFzA0UBNgHPAzUBKgMmAokCNwPtA5oCMAGRA/4CNQI9AT4BLwBAAy4A1QHWAVEDPwE1Aj4BNQJAAXICPwFAATUCcgJzAjUCZgL6AjsB+wJyAkIBOwE8AXMCfAFlA3sByQKlA3cEIwEkAf0CuwNJA2kEIwFnAiIBUgPeA7ICEQSDAj0CzAOBBIgDpQFiA6QB4APPAlYCwANPBIoDegF7AWUDgADPAs4CZAN5AXoBeQFkA3gBrAEeA6sBkQCSAG4DigP0AnMBHAEdAdoCcwH0AnIBigNzAXQBdgPdAkwByAJkA3oBhQBoA4QAoQDkAqAAZAL4AhwEDgF9Aw0BcgGJA3EBcgH0AokDqgCrAOECxADFAPACZAJ0AvgCZwFoATYCdAJsAfgCjQRhBa4EYgH3AmEB+AJtAYwDugC7AO0C9gKMA28BiwNvAXAB8wJxBGICGgZYAvkDvgFaA78CZQI4ATkB4gPZAs4C4QPWAtcCOAFlAvkCdQJnATYCpgCnAOMCNwH5As8DZwL8AiIBMwE0Ac4DpQCmAOAC4ALjAuMDkQPNA1METQHDA3YDNQGNAzQBSQF1A0gBbQOZAJoALwEwAf4CGwMkBHwCagE2AmkBZwPBA1EBfwDZAn4AbwPZAloCLwH+ApADaQIsAWgCLAEtAQADVwXcBGcEpgHHAsYCWwT9AucDywJVAsoCaAIsAQADuwOVAUkDKgErAWkCNgJoAWkB1AL5A1gCRQFzA44DJQH9AiQB5wLoAhsEhAI9Ah8C/AIgASEBfwIRAh8DOgJ9An4CewDYAnoAjwNCBHIDiQInAooCDgPhAOIA/gD/AGoCLAMVAC0DAwP/AAABbAF0AmsB3AJJAUoBCQKPAo4CJwH/AiYBRAMzAKICKgFpAigBcAVxBdkEFASXAkICJwEoAWkCAgMIA/0ANgP5AfoBFgRIAqgCnwJEAnUGawL6APsAowKlAhUE/gACA/0ALwMtBHkEEwSSApMCKAEpASoBagICA/4A/QJnAiMBygDKA4YDBQEGAQoDAwGbAwkDGQEaAaADAgGaAwEBEwOeAZ8BygDLAMoD2gIdAXIDhwPaA8sD8QMLBKICNwPzATsD2gPNAMsDQgMwBKECBwGcAwYBGgOkA3MAlQPRA9AA0AOWAwQDmgNzBAMDOwPzAfQBkgPqAOsAwQXDBe0DAwNqAv8AQwKbAjoDlQPRANADmwMDAQQBhwNUBFAFswOyAzgD7gM5A5oCOgP2AfcB0QDSANAD0ADRAJUDPgOdArUD7QM7A5sCaQJoAv8C+gJlAjkB1gDbA9QD9gBtAvQAGAS6ArsCnADmAnAC9AD1APYA9wBtAvYA3wNXBLQCBwP5APoA3QOwAkoCyAODA+4CbQLzAPQA+ACZA/cAzAOIA1sB8QBGBJcDBgP4APkAqAKsAhYEtADHA7MAHARjAvUC+gBrAgcD5wMlAf8C8gDzAEYElwPwAPEAaQL/AicBxAS8BI4E0wPuAO8AawIGAwcD8AAFA+8AAQPpAOoACANyBGsC7QDuAJgDqQQMBpwG7ADSA+sAHAT1AmQCkgMBA+oAxwOAA+sCpQTiBOMEDAPbANwA3gBvAt0A3QBvAgwDMQMiAK4DbgLaANsAmQL5ATYDlAPoAOkA2gBuAgsD2AALA50DKwAsAD8DKgArADUDNgOWAuwD1QDWANQDAQOUA+kAJgCxAyUAkwOeA+YA5QCeA+QAYgN0BBUD4wDkAA0D5wDoAJQDFgGfAxUBDgPjAA0DDgNvAuEA4QBvAuAA4ADeAN8AEwAsAysDKQQoA4gCmAIAAjIDeAQjA4UCbwLeAOAAyQIlBFQCegSLBEIC1AOWA9UAnQPXANgACQOaAwIB8gHzATcDVwPUAb0DbAIFAQoD3wO1AkwCnQI+AwUEwAK7A2kEugMHBEgDMgOSAi4ESwNhAGIASQKsAksDmwERA0wDMgRMAxEDVgBNA1UA3QNNA7AC8gNOA68CUQBOAxYD8wNPA7ECPgBPA6YCUANCAEMASwKxAlADUQO8A04E9AO2AlMD3gNSA7QCRABSA7ICkwZNADcC9ANgBEwCVAO4AjQEvwFUA1oDtwIXBMQBFwS3ArkC0QFPAlYDTwK7AlYDvQPUAdUBvQMMBFcDfwXrBN8FMwTqA30CvQJYA1kDWAO3AVkDVAM0BFoDvwJaAzUENwSbBLkFqwJbAzYEaABpAFwDaQBqAF4D9gNdA8ICUgKQAV0DAwTDAl8DXANeAzcEbgDWA20AbwBwANYDYAPEAnYEiwFgAxsDjwFSAmEDOARhA1ICdARiA8YCowFiAxUD8QSCBSUEWAV8AlkFOQRkA8gCeAFkA2MDywLIAmUDegFlA8gCVAEXA2YDQwUXA24EUgXSBGsFUQHBA1ABaAPRAvcDhABoA8wCaQOIAIkAVwLRAmkD+QNuA2MEfARZAjoE+ANrA9MCigBrA9ACbAOOAI8AWALTAmwDcQIQAwAEWwLdAvsD4QNjBNYC1AJuA/kDbwN8AH0AWgLYAm8DdAUABHADqAVxAqYFdAVxA9oCcAMbAXEDjwMfASAB/AJnAkMEzwNABI0DHgRlAvoCbAV0A9sCcwNGAXQD+gN1A9wC2wJIAXUDwwNNAU4BXgX7Aw0EdwOnBFAEEQHEAxABeAOjAKQAXALfAngDOwTnApwEDQF9A+oCegOoAKkAXQLjAnoD5QNeAlkE3gITAXsDfAPnAjsE4QKrAHwDDgF5A30DfQR9A3kDkwT8A5QE/gOcA2QEfwPqArUFCwHGAwoBtwCAA7YA5gOAA+wC5gOdBOsC6QKBAz0E3QSTBNEF7QKCA/wDwACDA78A/QODA+8ChAPCAMMAYQLvAoQD8QJRBJwG8AKFAz4EyQDKAIYDzADaA8sAywPNAM4AEQVHBRMFUgSBBPICwwQnBWwEPwSJA/QCiwP2Am8BwAN1AXYBigN1AcADcQGLA3ABPwSLA4kDbwGMA24B9gL4AowDZQJABPkCHgTOBc0FRQGOA0QBQQSOA3MD/gKRA1MEHAb7A4UEjQSCBP4CAAMuAZADzQMyATMBkQMyAc0D0gPtAJgD7ADtANIDjgS8BCAEngMNA+QARASUAwED5wCUA5MDVgSSBuYEywPRA1QE1ADVAJYD1wDbA9YARgTxAPIARgRFBJcDRQRRBogE0gNVBJIDBgNFBEYEbQL3AJkDcwSaAwkDAwMBAZoDBAFsApsDRgWbA2wCCAGcAwcBZAScA8UDbgJHBAsDnAVuAugD5gCeA+UASASeA5MD/wOfAw8D5QIVAZ8DGgFwA6ADAASgA3ADAQShAxQDEwOfAaED1QNZAVoB1QMOBKIDZwSjAwQE1gMDBF8DBASkAxoDcACkA6MDdwSlAxwDyQKGAaUDiQF8AqYDWAWmA3wCLgKLAqcDPwIKBIsCqAMGAAcAhwIlA6gDKAMpBCcDJgOpA0kEKwSqAysDEACqAykDtgRBAnkELQOrA0oEHQCsAxwASwSsAzADrQMfACAAkQIwA60DlQJxBvgEMQOuA0wEMwOuA68DrgMjAK8DNQOwAygAlQI0A7ADNAMzA7EDJACxAzMD7wGyA+4B7gOyAzkDBQSzAzgD6gGzAz4DMAS0AzwDQgPjAbQDtQPoAekBnQI9A7UDPQM8A7YDtAO2AzwDLQCeArcDngI/A7cDuANFA38EpwLbAbgDBgS5A0cDswLYAbkDmQGuAroDBwS6A64CSQOpAkwFwAKUAbsD1wGzArwDTgS8A7MC1QFRA70DDAT1A7wCvgNmAGcAwQJbA74DvwNrAGwAwwJeA78DwwRsBIwE8QSBBYAGYQSEBM0C0gJQAcEDlADCA5MA1gJuA8IDTgFqA8MDDQT7A90CUATEA3cD4gIQAcQDxQN+A2QEnAMIAcUDCQTGA38DfgMKAcYDxwO0ALUA6wKBA8cDyAO9AL4A7gKCA8gDyQPHAMgA8QKFA8kDhwPLA1QEhgPKA1EEzwDRA84A0QPPANAAXAHyAswD8gJiAkUFzAXoBNAFjwNDBGMFjQPNA84DzQMzAc4DNwHPAzYBQATPA/kC0APSANMABAOVA9AD0QOVA1QEzgDRA8sD0gOYA1UE6wDSA5ID7wAFA9MDBQOYA9MDCwNHBJ0DlgPUA1YEWgGIA9UDDgQCBBkDAwTWA6MDbQDWA18DDADXAwsAJwOpA9cD2AMaABsALgOrA9gDdwFjA9kDYwPAA9kD2gPMAM0AhwPKA9oD1wCdA9sDnQPUA9sDtAUHBD0FPQUHBK4CkARKAtwDMgSuAkwDtAK1At8DBgSzArkDtgL0A0wCVwTfA2AEYgRWAvcDzQJmA6wEWQLVAjoESQX4A9MCWATOAuADWgbiA1gEpwRZBlAEWQanBFUF3wJcApEE5QJTBa0EWQReAuQDWQStBFMFYALtAvwDfQTqAn0DaAIAA1oEWgRbBOcDSAScBQ0DDAPoA24CXwQWA/IDIQQRAxIDfQIdAzMExQLqA1wETQWHAqIEiwJdBKcDlwIUBJYC7wP3BJ4CmwJDAsgEQAPvA54CyATtA5sCagRBBfEDQgV1BkEFwQXtA8gERgIVBJcE2QTwA5cEBQRnBZ0CogILBEQDXgSvAt0DXwTpAxYDsQJLAsoEuANNBLsF1wRrBE4EswIGBIAEUQNOBGsEhgQBBKsF9wUZBrkFAwRpBsMC0QJXAssEWATgA2IESQVYApIEhATBA2cDbgPWAmMEkgQaBvgFWwKnBvsE2gJyA0IEdgPDAw0EhQS8Bb4F7gKUBIIDgwbuAv0DlQTvAmECxgMJBH4DuAV+AwkEUQTxAoYDDwNxAv8DcQIABKYF3gTaAkIEpwWGBqYFdATGArIE6QNfBK8EjASIA4EEOALpBL8EpAMEBKMDmwQ3BF4DewIjBHUEGgN1BAQEdQbvA58CyQTGBWcFjQVHA6cCVwTeA7QCrgIyBD0FqgKWBNwDSQKrAjYESQMIBGkEPgW1BTwElQRhAj4EjAIlAwoETQUKBCUD8QPJBMcFnAILBEEFvQNRAwwEawQMBFEDwwNqAw0EugRqA9IC1QOIAw4EbAQOBIgD2AJQBnkCWgJtBFAGgQIqBDsChQKKBHgERAVvBBEEIgOCAhEEJwRAApACDQWNAkoElAJ5BEECTASRAjEDQgKYAnoELwSVAjUD8wNOBUcCuQR/BKQCmAQWBKwCmAS6BRYETgIYBNMExAEXBFUD8wRPAmoFcAS4AlUDJgZaAzQEGgTGAscCxQJcBFMCPAV3AiIEPQRfAukCbwZ9BLgE+AL2AhwEiwM/BPYCmQYcBAYGTwSRBpAGQQT7Ao4DQQTOBfsCIASfBQMDVQQBA5IDRgWOBAkDBAOWA1YEZgR2AhMD8gNeBF8ELwZ0BLIEUAI1BOAFDgRsBGoGYQM4BMQCGwN2BCQEXAYyAr8EdwRYBcEEZAM5BGMDSAY7AioEigRIBSYEOwJIBhAEiAIrBJkEXQQkA6cDKQTfBCcDKQMrBIgCKQSZBN8E9QSJAj4CSQSpA6EELAMsBCsDJwQgA/QEjQItA0oEKwQrA5oEowQqBg0FSwQuA6wDdwV2BdYF+AQ0A5UC9gSeAvcEFARCAosEMAQ8A2gFcQXwA9kEcAWhAjAElwTwA0YCEQMhBLUG3QNKApAE3wUZBH8FgAVTAlwEtga4AnAEuwLzBBgEtgY0BLgCRAauBbEFaAQ/BbAEmASsAnQGmwReA8MCQAVRAmgEewRSAvYDAgWGBTgEgQXxBMcEHANYBXcEsAZ6BlwFfASUBuEDnATnAhsEUATiAsQDXwI9BJ4E5gNgApMEgQPrAp0EGwSeBGwGhQPxAp8ElQSgBYMG9AKKA08EBgYcBPYCcwN0A2wFbAX6A34E2wL6A2wF+wLOBR4E/AJDBI8DQQRzA9UEWwRnAv0CYQXFBK4EVQTRBAEDmwXlBEcEawJRBgYDcgSIBFEGbQKZA0YERgSZAwYDSAQNA54DHQVIBJMDHQWTA0QEmwVHBJwFqQMnA6EETQUTBusD4ASrAy4DmgQsBP0E4QQwA5ECSgSrA+AErgMzA+IEQwY7BqQEfwRFA6QCpgQVBKUCswKABE4E9QMMBGsEBAVjA4AGJQR3BMEEdwPeAqcEawbsBDsEygOHA1AFMQUNBikGiwWMBRYFhgV4BnYEvgRiBegErgRnAlsE5gSVAwQDIARzBI4EmAPYBIMFvAQjBSwF1AOdA+UE1APlBFYETAJgBN8D8gTKBHAGYgTgA1YCDwRQBm0EVAXkA98CUwX/A2UEkAOCBAADggSQA/4CWgQAA4IErgRDBGcC6gMzBFwE6wSABTMETQXrAwoEJANdBPAFVQbdA5AEEQO1BjIEtQZeBDIEXwS1Bq8E9ANTA4MEGQWPBZAFywT3A9ECvwWEBPsF9wPSBGIEawXNAqwEfAThA1kCugSFBF4FOAU1BTMFPgSfBKEFWQRlBOUDqAXzBf8DZgQBBIYEdgJmBFYFaQbcBPcFewQ4BFICCAQ/BWgEWwOwBDYECARoBGkEaATAAmkExQXDBcQFnAJBBUQC1wROBIAE9AODBI8FiAOMBGwEMgI4Ar8EbQTiA1oGbQRDBW4EbQRuBA8EFwMYA24ERAURBD0CigQmBHgE0wQXBE4C1AS2BtME9wJxBPMCcQQdBIcEAgNyBAgDcgQfBIgECQObA0YFAwNzBCAEsgTGAhoEFQN0BCIEVwUjBLMEZwQEBHUEOASGBcQChgUCBYgFpgNYBRwDyQJ3BCUEigSFAm8EHwN4BCYELwN5BJQCLQS1BLYEMgN6BJgCegQuBIsE3ASHBf4EZwR1BFcFOgRtA3oGOgR6BpUGuAR5A+IC6gJ9BDwE+gNbAvsExQRDBK4EuQSkAjEEXQV/BLkEGAXyBAYFkgVyBhkF8gKBBMwDgQRSBIwEjQT+AlMEWwRaBIIErwRWBfQFFgYVBn8FSQWSBEoF0gLBA4QEXgVqA7oEvgUxBh0GAQR3AjwFjwRTA00AkQYlBeEFwQTHBCUEvAQiBSMFmAMFA9gEFAUABSsFqgTqBZIGRAWKBG8EigR2BkgF2gV4BdYFpQTjBHUFhwS7BFIEUgS7BIwE6ARTBM0DWwSCBI0ECQOOBHMElQPmBFQEAQQ8BasFgwRTA1IG3AOWBLQFXgRVBjIEewOtBFUFkQRUBd8CvAW6BL0F0gJgBboElAT8A4ID5gPdBJ0E7wKVBP0D0gXUBdMFhQOfBD4E5AQBBSAFqgJIApYEFgSWBEgCFQSmBF0F2QSXBDEEdAasAkkCCARJA0wFDwUrBIoFiQL1BCoEDQX9BCwEJwT0BBoFZwTcBGkG9gNRAkAFXwKeBBsEuAR9BHkD3QTmA5MEbwY8BH0EnQRuBj0EbAZtBu0EUQTKA6kEMAXkBCAF3gSgBHQF+gP7BH4EDgWKBf0EVwbwBRMGoQRWBkkEWAalBVcG4QRLBDADEgRAAhsFlgYBBgIGEwRBArYEMwPjBOIEdQV6BaUERwKmBKUCXQVNBH8EVQWnBN4CWQbjA6gE4wJdAqgEOwSoBF0CdwarBJsGEwUBBeQE0QREBAED/ASIBIQFKAUdBfoE6AXuBAgGFwOsBGYDYgRSBVgEVAVZBOQDrQRUBVUFWwSNBK4EjQRiBWEFIQR2AlYFhgSwBfQFWwPBArAENwSwBMECuwTDBIwEOQJcBlsGgAUaBFMCgAWdBhoEWwaxBF0GOAR7BAIFWQVbBbQEBAVPBMAD5AXmBRIEpQR6BQEGLQS2BHkE2wW2BLUEbQM0AvEFsQaFBrAGwgTiAlAEwgTtBLgEMQSXBLkElwQVBF0F0gK/BWAFvQX4BV8F4QUEBgUGuwQFBcMEjgSJBMQEDAVEBNEEywRLBfsFXwW8Bb0FzwVuBcgFzAUABsAF6QQ4Ag8EAgQOBGoGfwUZBOAFFgbgBScGwQS0BHkGeQbHBMEEUASoBOwE7ARrBsIEiwUkBQUFJwXDBCYFEwX+AwEFkgbqBasEygVtBcgFjwNjBUIEWQW0BFgFBQUkBfAEgQXHBMYE8QQ5BMgCfAV+BosEHwZmBcIFnQJnBcYFyQRpBWgF8gTeA1cE8gQYBcoE+APLBFcC0gTLBGEE1wSSBZMFlwbUBAcFTQZPBkkG/wQfBR4F7wUoBPAF3wShBCcDzwT2BPcEwgUiBiEGcQb2BAoF0AT4BHEGVQQLBdEEmgX6BBwFywTSBPcDawXSBGEE0wQYBNQEFwTTBHAEBwUYBPMECAWXBgcFyAXVBH4EbgVABM0FhQS+BRwGZQVABt4EcgaABAYFkAWSBRkFRQTYBAUD2ASIBPwEcAUxBKECMARpBXEF5wWgBgcGGgUbBScE5gXnBS0EoQTfBB4FswSIBYcF/gR7BPYDggbRBZME0gXdBNEFZQVCBGMFQgRlBd4EmQQrBA8F3wSZBP8EQgYuA0sESgTgBKMEJAaRAkwESwThBKQEMwM0A+ME4gSlBJYG+ATjBDQD4wTQBHUF/gNkBAEFuAUgBWQERwTlBJ0D5QSqBJIGVgTmBAQD5gSrBHcGswQjBF4GsQTqBCcFzQONA+gE0AWNA0AEDwRuBH0FagZ+Bd4FsQS/BOoEfgW/BOkE3wVYA70CgAXrBMAEqAQ7BOwEawY7BJwEbAbtBGsGcwVtBm4GvATEBAMFxASJBBEFYwMEBcADWwWvBmMGWQVaBVsFBQUmBcMEyALLAoIFJQTHBPEEVwRgBI4FBgQGBYAETwLzBLsCBwXzBMwEfwL0BCADzQSjBRoFKAT1BD4C9QTOBEsGngL2BD8DzwR7BvYEdQYeBu8DwgX9BR8GcQaVAi8E4wT4BNAE/ARVBIMFvAQDBSIF0QQcBQwFFQUjBSIFpwZbAvsDfgT7BNYEhAWIBB8ECwX8BPkELASNAg0F/QTaBA4F9gNABRkG3AT+BPcFHwX/BNsE3wT/BB4FKwUxBTgGEQUUBQMFuAUJBLYF5ARzBhMFewT+BIcFiAUCBYcFAwXEBBEF7gQVBSIFgAZjAzkEBAXvBJEGiwW7BIcEYQYmBfAEBgUGBBgFBgXyBBkFCAUHBcwEGAQHBdQEagXiBcwEwATrBH8FNgUvBS4FigXbBA8FewZ5BQoFdwV5BXYF/AQLBVUEHAULBfkEHAXRBAsFDAX6BB0FowQNBUoE2gT9BA0FDwbsBQ4GHwUtBRAFigUrBJoE2wT/BA8FHwWdBS0FTgY0BTIFiQRGBUcFEQUABRQFtQUJBH8DCwahBesFAAURBRMFRwURBYkEKwUABTEF7gQDBRQF6AWaBRUFmgUcBZkFhwQdBIwFJAUWBSUFeQZbBWMGiAW5BucEBgSNBRgFpwK4A7sFjgXyBFcEjgVgBI8FzQQaBfQEGgUJBRsFCQU5BaIFEgQbBeQFmQUcBfkEDAUcBfoEmgXpBfoEHQUoBZwFNAUQBS8FHgU6Be0FnQXbBA4FHgUfBRAFZAQgBQEFMAUgBRIFUAVRBakEKwWaBhQF7gQiBQMFFQWZBSMFhQX8BIQFvAQsBSAEiwUFBbsEJQUWBQQG7wSBBa4GJAUlBa0G8AQmBQUFJwUmBRcFsQQnBRcFJwXqBGwEqgSbBSgFmwWcBSgFngUOBdoEEAYvBSkFMAU1BSoF6wWfBAwGMQUABXMGmwaaBiEFIwX5BIUFnwUfBGoCnQUfBdsEngUOBikFhAY2BTkFEAUtBS8FKQUvBS0FNgU0BS8FhwY1BTAFKgUNBigGMQUoBg0GCwbrBSoFLgU5BTYFTwaEBqQFEgW4BYgGOAWgBZUETgZPBk0GNAU3BToFhwYwBRIFMwWgBTgFLgWiBTkFMgU0BTYF7wXwBRQGNAU6BRAFoQU4BZUENQU4BQsGCQWjBTkFpAWEBqMF7QU6BTcFHgUQBToFqQWzBoYGqgWoBTsFrAWuBUQGqgaVBZYFVQY9BTIEtAU9BZAE0wXUBXMFCQS1BbYFdAYIBJgEsAQ/BTYEaASwBEAFNwS5BbAE8QNBBQsEQQVqBEIF/gVqBMcFmgLtA8MFWgZDBW0ErAQXA0MFhAJEBT0CRAUQBHYG8gJFBVIEcQRFBWICbAL+A0cFjgRGBYkEbAJHBUYF/gMTBUcFaAZnBkgFpAXNBGcGWAJJBdMCkgS4BkoFSwVKBb0E+ANJBUoFvQS/BfsF+ANLBcsEBwS6BakClgS6BQcEhwJNBSUDEwZNBaIEygRPBfMDpgRHAk4FGAWNBbsFTQROBU8FUQVQBVQEygNQBakEdwZRBVQEmwY6BlEF0gRSBWIEWgZSBawE/wNTBeUCWQRTBWUEVQVUBZEEWQRUBa0EVQWRBFkGewNVBd4CZgSGBFYF9AVWBYYEIwRXBXUE3ARXBbMEWQV8AiQEwQRYBbQEeAZaBSQEJARaBVkFiQW5BogFrwZhBmMGuQZiBmQG8ARjBmEG8QU0AvIFswaFBrEGXQWmBE0ElwRdBbkE+wNeBYUEagNeBQ0ElAb5BRsGhQS6BLwFvwXSAoQEuAa9BWAFYgWNBFMEvgTFBGEF6ARiBVMEvgRhBWIFQwTFBGMFxQT8BWMFvgTABcUE/wVkBcsF/AXFBMAFZAX/BUEGwgVmBcEFOAPFBQUE/gVnBQUExwVnBf4FxgU8Az0DaQXJBPEDRQJpBfEDMARoBWkFawTXBJMF8wRqBcwEzQJrBWEEUgVrBawEfgTVBGwFcwNsBdUENQbKBcgF6ATMBb4EQQTVBG4FbgXVBMgFUgZUBoMEkwWVBZcFcQVwBTAEMQRwBdkEaQVFAnEF8ANxBUUCgQaCBqAFMwW3BdUFcwU8BG8G3QTTBZ0EdAWgBKcFdAVwA3ED0AR3BXUFjgbXBdsF0AR5BXcFiwaLBC4EeQXQBAoFdwXWBXoF1gV2BdgFjgZ4BdoFCgX2BHsGdgV5BXwFdwV6BXUFqwYBBngF9wT9Bc8EiwR+BhQEeQV8BnwFIgZ9BiEGAgR9BXoCDwR9BekE6QR9Bd4F6gS/BH4FGQRQAuAFPgb2BTwGgAXABJ0GMwSABVwErgaBBcYE7wQEBYAGJQSCBVQCyAKCBfEEmAODBVUE2AT8BIMFHwQsBYQFhQUsBSMF/ASFBfkELAWFBYQFhgXnBHgGhgV2BMQCswSHBdwEewSHBQIFiQWIBbMEhgWIBecEWwYjBDkCYAZiBl0G/QSKBZoE2wSKBQ4FjAWLBYcEJAWLBRYFmQYdBPcCPwT0ApAGRwONBQYEjQWnArsFYAT0A48F8gSOBRkFkAWPBYMEGQWOBY8FkQWQBYMEkAVvBZIFrwWGBKsFkQVUBrMFkgVvBZMFkgXXBHIGkwVvBZUFawSTBZcFbwWWBZUF4gXjBcwElgVvBZEF4gWXBZQFUgaPBFMGPQY/BjAGagX1A5cFlwX1A2sECQWiBeUFKQWdBZ4FIwWZBfkEmQUVBZoFFQXuBOgFKAXpBaoE5QSbBaoEbgKcBUcEDQOcBegDnAVIBB0FngWdBQ4FLQWdBSkFngURBg8GogXsBZ8GIAQsBZ8FHwSfBSwFgQagBTMFggaDBqAFPgShBZUEoQWfBOsFDgYQBikF5QXkBRsFGgWjBQkFowXNBKQFZwbNBGYGSgZMBkgGNwXuBe0FogRJBFYGpwWmBQAEqAWmBTsFdAWnBQAEoASpBYYGsQaqBTsFcQKoBf8DNwb/BTQGpwb6BaYG8QWqBVwF8wWqBfIFqwU8Ba4FsAWvBa0FPAX1Ba4FIgR0BC8GrwWuBbIFsgWzBa0F9QU8BSIEsgWuBawFrgWvBasFrQVTBrAFjwRNAJMGhgSvBbAFFwYvBp0GFQbABH8FsgWsBbMFrwWyBa0FGAY8BvYFlgWRBbMF3AO0BZAEBwS0BZYEPAS1BeoCtgW1BT4FiAY+BbcFtgWIBrgFigY8BNQFMwU1BYcGIAW4BRIFfgO4BWQE9wW5BZsEsAS5BUAFFgS6BZYEqQK6BUwFTQRPBbsFuwVPBRgFvQW6BGAFvgW8BV8FuAZgBb0EvQW4BvgF+QW+BV8FNAb/BTIG+wWEBGEEvQRgBb8FwAW+BMwF/AXABWQFwQXIBJ4GwwXBBWYFngbsAyIGIQbPBP0FwwVmBcQFmgLDBe4DIAbEBWYFagSJBkIFOAPuA8UFwwXFBe4DaAXGBckEnQLGBT0D8QPHBWoEyQRnBccF1gQzBjUGyAVtBc8FMgb/BckFygXJBcsFNQbIBX4EyQX/BcsFwAXLBWQFygXLBQAGzAXQBc8FzAVtBQAGQARlAs0FHgTNBWUCQQRuBc4FzQXOBW4FzAXPBW0FQARuBc8FjQPQBegEQATPBdAFggaTBJQE0gXRBXIFcgXVBdIFiga3BT4F0wVzBW4G3QTSBdMF1QWKBtIFPARzBdQF1QVyBYEG1QW3BYoG1wXYBdkFeAV6BdYFjQbbBYwG2AXaBdYF2QXYBXYF2AXXBdoFfAXZBXYF2QWLBIsGjAbXBYsGjgbcBXgFtgTbBRMEjwbcBY4GtQQtBOcFAQbdBQIGqwbcBawGBwasBo8G3gUCBGoG6QTeBX4FWAPfBesEGQTfBb0CJQbgBTUEFwYVBvYFkAaRBuEFFgWMBQQGlwXiBWoF4wXiBZQFqgY/BkYGzATjBQgFGwUJBeUF5gXkBZgFLgUQBqIFmAXkBeUF5wXmBZgF5gUtBI4CEgbsBQ8GtQTnBQcG7gSaBggG6gWqBOkF+gTpBSgFCQaaBegFCQbpBZoFCQboBQoGnwScBgwGMQVzBigGngXaBBEGEgYsBp8G7gU3Bc4E7QWlBVgG7wXuBc4EpQXtBe4F9QTvBc4EJAPwBSgEEwbwBV0E7gUUBqUFbQPxBVwF8gU0AnAC8wXyBWUE8QXyBaoF/wPzBWUEqAWqBfMFkwawBY8E6QP0BTcCLwb1BSIErgX1BbEF9gUVBhYGFgYYBvYF9wWbBGkG/gT2AxkGkgRYAhoGGwb4BRoG+QVfBRsG+QWUBpUG+gUcBh0GNgY0BiMGywT7BWEEvQT7BUsFZAVlBfwFYwX8BWUF/QX3BB4GIQb9BcIFxQX+BQUE/gXEBYkGIwYyBjMGNAaoBqkGygUABm0FwAUABssFeAUBBnoFQwYCBt0FJAakBOEEAgYkBpYGJgYlBjUEtwY0BLYGBQYEBowFJQUEBuEFmAaMBR0EBQY/BJAGPwQFBgYGBQaMBZgGLQaYBSwGRwZDBt0FmwYhBToGCgarBOoFCgboBQgG6QUJBuoFqwQKBggG6gUJBgoGNQULBioFoQULBjgFOQapBDoGOAYpBjoGKgXrBQ0GDAYNBusFDwYOBp4FEAYOBuwFEgahBi4GLAaYBeUFogUQBuwFEAYuBS8F2gQqBhEGKgYrBhEGogYRBisGmAUtBucF6wMTBl0EVwYTBqIE7wUUBu4FVwYUBvAFFgZ/BeAF9gU+BhcGJwbgBSUGJwYIBRgGLwYXBrEFwAQVBhcGRgYIBeMFswVFBj8GuQUZBkAF/gQZBvcF+QNjBBoGGwYaBmMEGwZjBJQGXwX4BRsGHQYcBr4F+wMcBvoFMQa+BfkFegawBrcE7wMeBvcEHgYgBh8G/QUeBh8GIAYeBkIFIAZCBYkGZgUfBiAGwgWeBiIGIQZ7BXsG7AOWAn8GfQZ8BXwGpQYjBqYGpQYdBjYGlgYkBkwEpAQkBgIGNQRaAyYGJQYDBicGlwYDBrcGAwYlBiYGCAUnBgMGGAYWBicG5AQwBSgGKgUoBjAFDQYMBikGOQYpBgwGDQUqBtoEKwYqBqMEOwYrBqMEpAa6BqMGnwblBaIFLQYsBhIGoAYSBi4G5wUtBqAGoQYSBg8GOwZDBqQGLwaxBfUFnQYvBrIEMAY8Bj0GMAY/BkUGlQYxBvkFsgYxBrcEMwYyBskFNAYyBiMGNQYzBskFMwbWBKYGIwalBjYGqQagBDcGygU1BskF1gQ1Bn4Esga3BLAGqQaoBqkFQAagBN4EZQVBBkAGKwU4BiEFMQUpBjgGDAapBDkGOgapBFEFOAY6BiEFOQY6BikGQgY7BqMEpAQCBkMGPQY8BhgGPgY8BjAGCAU9BhgGqgaUBZUFMAZFBkQGFwY+BrEFRgY/Bj0GlgWzBT8GQQZlBWQFoARABjcG/wU3BkEGQAZBBjcG4ARCBqMEpARCBksEqwZHBt0FLgahBqMGsQU+BkQGMAZEBj4GswWsBUUGRQasBUQGCAVGBj0GqgbjBZQFjwasBtwFrAYuBroGSAYqBEoGSAUQBEgGSQZKBksGzgRNBksGSwZKBioETAZKBkkG9QRLBioEzgQ3BU0GSQZPBmgGSAZMBkgFTgZNBjcFSQZLBk0GNAVOBjcFTwZOBjIFhAZPBjIFaAZPBqQFeQJQBg8EWgJQBtgCBgNRBkUEcgRRBmsCUwOPBFIGsAVTBo8EswVTBq0FVAZTBrMFgwRUBpEFUgZTBlQG3QNVBl4EPQVVBpAEWAahBB4FVwZWBlgGVwalBRQGogRWBlcGoQRYBlYGWAYeBe0F4wNZBpEEUARZBqgEUgVaBlgEQwVaBqwEXQaxBBcFWwZdBmUGMgJcBjkCsQRbBlwGXQYXBWAGYgaJBWUGswReBokFIwRbBl4GYAYXBWEGZAZbBVoFFwUmBWEGYgZgBl8G8AStBmMGXwZgBmEGZAZiBl8GiQVeBmUGrgZjBq0GYwbGBHkGZAZfBq8GeAa5BloFWwZlBl4GXQZiBmUGZwYmBEgF9ARmBs0EJgRnBmYGaAZIBUwGSQZoBkwGpAVnBmgGwwJpBpsEZwRpBgMEbATqBGoGagbqBH4FbAZrBpwEwgRrBu0EGwRsBpwEbQZsBp4EngQ9BG4GbQZzBW8GbgadBNMFngRuBm0GuATtBG8GbwbtBG0GSwJwBsoE3gPyBHAG9gRxBi8E0ARxBgoFgARyBtcEBgUZBXIGEwVzBgAFKAZzBuQENgR0BkkCCAR0Bj8FQQV1BkQCHgZ1BkIFRAV2BooEEARIBXYG5gR3BlQEmwarBAgGeAYkBHYEuQZ4BucEeQbGBMcEtARbBXkGega3BJUGbQNcBXoGIQZ7Bs8EewZ7BXwGewZ8BnkFfQZ8BnsFIQZ9BnsF7AN/BiIGfAV9Bn4GfwZ9BiIGFAR/BpYCfwZ+Bn0G8QSABjkE7wSABoEF1QWBBjMFggaBBnIF0QWCBnIFgwaCBpQE7gKDBpQElQSDBv0DNgWEBjIFowWEBjkFqAaFBqkFtAY2Bh0GpgWGBjsFoASGBqcFiAaHBhIFMwWHBrcFPgWIBrYFhwaIBrcF/gWJBmoEIAaJBsQFPASKBj4FigbUBdIFjAaLBi4E2QWLBtcFLgSSAo0G1wWMBtsF2wWNBhMELgSNBowG1wWOBtoFjwaOBtsF2wW1BI8GBwaPBrUETwSQBvQCBQaQBuEFBAWRBk8EJQWRBu8E5gSSBqsEkgZWBOUENwL0BZMGsAWTBvQF4QOUBmMElQaUBnwEOgSVBnwEMQaVBrcElgZMBK4DAQaWBqUECAUDBpcGtwYDBiYGmQaYBh0EBQaYBgYGHASZBmMCmAaZBgYGFAWaBu4EIQWaBisFdwabBlEFmgabBggG8QKcBp8EqQScBlEEGgSdBrIEwAQXBp0GwQWeBsIF7AOeBsgEEgafBuwF5QWfBiwGEgagBi0GrAagBi4GogYPBhEGoQaiBqMGogYrBqMGDwaiBqEGpAYrBjsGRwasBroGugZDBkcGKwakBqMGIwYzBqYGHQalBvoFpwamBtYE+gWlBqYG+wSnBtYE+gWnBvsDNAY2BqgGhQaoBjYGoASpBqkFNAapBjcGPwaqBpYF4wWqBkYGAQarBt0F3AWrBngFrAYHBqAGqwasBkcGJAWtBvAErgatBiUF7wSuBiUFxgRjBq4GZAavBlsFYQavBl8GsQawBlwFsgawBoUGqgWxBlwFswaxBjsFtAaFBjYGMQayBh0GhgazBjsFhQazBqkFHQayBrQGhQa0BrIGrwS1BiEEXgS1Bl8E0wS2BnAEtwbUBJcGNAS3BiYG1AS3BrYGSgW4Br0E+AW4BpIEYga5BokFWgW5BmQGowa6Bi4GQwa6BqQG",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="},{p:"lAfpCAAA3QcyCQAAJQh8CQAAbQjFCQAAtQgPCgAA/QhYCgAARgmiCgAAjgniCgAA2QmcCgAAKQpaCgAAeAoYCgAAyQrYCQAAGwuaCQAAbgteCQAAwwsjCQAAGQzqCAAAYgwwCQAAqgx6CQAA8gzECQAAOg0NCgAAgg1XCgAAyg2hCgAAEg7rCgAAWg40CwAAog5+CwAA6g7ICwAAMg8RDAAAFA9QDAAAvw6KDAAAaw7GDAAAGQ4FDQAAyQ1FDQAAeg2IDQAALg3NDQAA4QwSDgAAlwxaDgAATgyiDgAABwztDgAAwQs4DwAAewtEDwAANQv5DgAA7wquDgAAqApjDgAAYgoXDgAAGwrMDQAA1QmBDQAAjgk2DQAAQglHDQAA8wiKDQAApgjODQAAWQgTDgAADwhbDgAAxgejDgAAfwfuDgAAOQc6DwAA9AZDDwAArQb4DgAAZwatDgAAIAZhDgAA2gUWDgAAlAXLDQAATQWADQAABwU0DQAAwATpDAAAegSeDAAANARTDAAA7QMHDAAALgS5CwAAdARuCwAAvAQkCwAABgXcCgAAUgWXCgAAoAVUCgAA8QUTCgAAQwbVCQAAlQaXCQAA6QZcCQAAPgchCQAACgfnDtsA5g4TDKcAkAvqDtcARwmsDA8Cfw7oCykB+QUKCwwCyAQBDGwBewfVCZsBRgZqDQ4CAgzZCZ8BfgoSCysCYQ1PCwUCzgpsDR8CzAaVDjIBVAuWDjMBuQj1DAoC8AhMCzECWQ5VDDwBZAWIC+UBEQaOCqUB8AR2DHEB4QSRC1gBAAfUCXoB9wfyCYIBrQepDQYCVAbrDZkBxwVUDakBZQtSCvsBhwvXCXIBfQzuCXwBAQoSC9UBnAqVCr4B4Q1iC4kBdg2MDPkB0Qy8Cg4CUQ3PCqIBNQyoDQEC2wrsDaABTwpWDcUBSwd1DmQB0wt0DmUBiAheDbIBTQi9Ch4CzgjQCsQBeAUNC5MBUw0LDbEBtgyXDa8BUwUTDPUB7g3yC8ABIgyMCjsC3AfNDJICPAe/CmEC9waZDTQCPwoADIgCjAmKCzACLQv5CmkCfguaDTQCcwyJDJMCMwbnC4sCkAWzDPkBnQdcChoCmwboClkCrgqmDIYCZAwcDVYCHQbdDEcCmwu+DKoCwgb6DIMCoggaDJAC+gmmDDwCJge2C7wC7QqvC6ICOgyNC6oCkQuCC7ICPQkRDGQCxgdIC5sC1QcKDLwCOgdtDLgCMAtDDLkC6AskDLwCWgiJC44C9gz1C2oC",t:"RwBIAGEAcAAUAHEAegBhAFMAfwBXAGsAWQBwAHEASwBMAGQAVABDAEQAUQCXAJIAegBgAEYAhgBzAFoAIgByAHwARQBjAEQAXAAqAHMARwB6AEYAZABMAFUAWgCMAI8ATQABAFUAIQAiAHwAAgBVAAEAewCHAG8AEwBrABIAAQBNAAAAIAB7AB8AZQACAAMAeQAFAAYATwBfAFIAGwAcAE8AKQBcACgAUQBdAJEAXgAGAAcAYABFAEYAVQACAGUAPABoAFYAVQBMAE0AWQB+AJ4AbAAIAAkAawBwAH8AVABBAEMAVABiAEAAYgA/AEAASQBKAGEASgBkAIsAVABAAEEAeAAEAAUAOgBbADkAOwA8AFYAZQAEAHgAOwBWAGcAZwA6ADsAVwBpAGoAPgA/AGIAXQB3AIAAQQBCAEMAWABsAG0AYwBUAEQANQBOAHUAFwAYAFIAMwA0AHUAPQA+AGgAFQBxABQANAA1AHUAKABcAFAAjgBoAIkAOABOADcAbwAfAHsANwBOADYANgBOADUABgBeAHkAWwB1AE4AdwBdADAAOABbAE4AMgAzAGYAdwAwADEAaQAMAGoALgAvAFEAlwCRAF4ADgAQAFcASgBLAGQADwAQAA4AFwBSAG4AfQBiAFQADgBXAA0AbQALAGkAXQAvADAAVwBqAA0AigBkAFUAEQBrAFcACwAMAGkAYQBIAEkAbQBsAAkAEQBXABAAkQCdAF4ADQBqAAwAVQBlAIoAdwAyAGYAYACIAH0AWQAVABYAcQAVAFkAYgCJAD4AEQASAGsAFgAXAG4AXwAeAG8AfQBjAGAAWwA6AGcAGQBPAFIAGQBSABgARQBgAGMAFgBuAFkACwBtAAoAmwCWAJwAhQBtAGkATwAaABsAOQBbADgAKwAsAFoAcwAqACsAWgBzACsAaAA8AD0AhAAHAGwAWgAsAHQAHQBfABwAfQBUAGMAUAAlACYAUAAnACgAUAAmACcAggBnAFYAawATAHAAdgBQAFwAggB1AFsALgCSAHQAXQBRAC8AZQADAAQAbgB+AFkAbQAJAAoAbwAeAB8AXwBPABwAZACKAIEAbgBSAH4AdAAsAC0AKgBcACkAdgAlAFAAhgB2AFwAdgAjACQALgB0AC0AVwB/AGkAdgAkACUAHQAeAF8APgCJAGgAIwByACIAGgBPABkAgwBsAFgAhABeAAcAbAAHAAgAfgBSAF8AcAATABQAggBbAGcAMwB1AGYAhgBcAHMAIwB2AHIAMgB3ADEAgAB3AGYAlwBeAIQAZACBAIsAnQB5AF4AeAAFAHkAYQB6AEcAUwBgAHoAfAAgACEAfACNAHsAjQB8AHIAIAB8AHsAYABTAIgAYgB9AIkAXwBvAH4AfgBvAJ4AWQCeAJUAaQB/AIUAgABmAIIAiACLAJMAmACTAIEAiwBhAEoAjgCQAFYAdQCCAGYAbQCFAFgAkgAuAFEAbACDAIQAgwCSAJcAcABZAJUAWACFAJQAdACMAFoAdgCGAHIAjQCGAI8AfwBwAJUAiwBTAGEAkACCAFYAfQCIAIkAaACOAFYAZQB4AIoAmACKAHgAkwCLAIEAiABTAIsAlACDAFgAjwCHAI0AhgCNAHIAewCNAIcAiQCIAI4AmgCIAJMAWgCPAIYAjwCMAJsAiACQAI4AgACCAJAAXQCAAJEAmACZAJMAgwCMAJIAdACSAIwAigCYAIEAmgCQAIgAhQCWAJQAgwCUAJsAhwCPAJwAfwCVAJYAfwCWAIUAnACVAIcAlwCEAIMAUQCRAJcAeAB5AJ0AgACQAJoAnQCZAJgAkQCAAJkAkwCZAJoAgACaAJkAgwCbAIwAlgCbAJQAmwCcAI8AlgCVAJwAmQCdAJEAeACdAJgAbwCHAJ4AlQCeAIcA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"},{p:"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",t:"lQC7AJQAfQB+ALMA/gDSAEgBCgC1ALQAkwC/AJIAvwCRAJIAqQC/AJMA6QC4ACwBmgDAAJkA0wAAAWwAAwHWAEEAdQB2ALEAwwCYAKoAlwCYAMMAlAC7AKkABQDOAK4AugC4AOkAuwCVAJYAiACJAMQAGQDqABgAuQBQAFEAHwDtAB4AhgCHAMgAyAD4AIYAhwCrAMgAhwCIAKsA6ABVAFYA5QBaAFsAyQCQAL4AyQCOAI8AAgADAK0AFADvABMAywCNAKwAiwCMAMoAiADEAKsAUgC5AFEAwgCWAJcA+QCJAIoAkACRAL4AawDcAGoAAAABAKcAbQDUANMAwgCXAMMAiwD5AIoApwABAK0ApQCmAK0ArQABAAIAqgDCAMMArQCmAKcAJwG9AasABAAFAK4A4gAHAAgArADKAMsAzQCuADEB0ACcANEAzQADAAQAzAAxAUQBBgDOAAUAnwDPAJ4AuwCWAMIAGwEDAUMAugBMAE0A0QCdAK8AnACdANEAmQDAAKoA6wAbABwA0ACbAJwAIwG/AKkAzACkAPoApAClAPoArACOAMkAIwGfAb4AzwCvAJ4AogD7AKEAogCjAPwAFQAWAMEAaAHCAGkBoAAZAZ8AmwDAAJoALQD2AMYATQCoALoAjACNAMsAXQBeAP8AGgAbALwAvgC/ACMB7gAgACEAbwBwALAAbwCwANQA1QBwAHEAkQC/AL4AdgB3ANcADwAQAOEA5wBSAFMADgC1AA0A2QB0AAgBdAB1AAgBcwAHAXIAuQC4ALoAwACbANAAcADVALAAaABpALIA+ADHAIQAZQBmAGcA2QAHAXMAygCMAMsA2wBoALIAZABlANsAGQGhAPsAJAGWAakA+QCLAMoA1ABtAG4A0wBsAG0A2wBnAGgA2wBjAGQAWgDlALYAaQBqANwAbwDUAG4AJgAnAMUAFgAXAPEAcwB0ANkA1wB3AHgA5QD+ADMBfwDdAH4ABACuAM0AowCkAMwAzgAGAAcAfQDgAHwADAF4AHkAswDgAH0AnQCeAK8AxwCDAIQAmACZAKoAJgDzACUAFgErACwAGAGCAIMAfgDdALMAGAH3AIIAjQCOAKwA1QBxAHIA3QB/AIAAaQDcALIAPgABAT0AkADJAI8A2gBjANsAYgBjANoA4gArAc4AewDfAHoAdgDXALEAowDMAPwAYgDaAAkBCQFgAGEAoQAZAaAAJgHJAL4AYAD9AF8A0gBeAF8A9AAnACgA/wBeANIAQgHTAF8BfADgAHsAQQBCAAMB+ACEAIUABAEcATYAkwCUAKkAQABBANYACQDjAAgAzwAyAa8ADgEQABEAzgAHAOIAtQAKAAsArwDQANEApQCtAPoACgC0AAkAKQHUALAAtQALAAwADwDhAA0BJwH5AMoAGQEyAc8AhgD4AIUAswA8AV0BDgAPAA0BQwHIACUBDQC1AAwAiQD5AMQAtQANATgB8AAUABUAHQEwAAoB0ABlASgBFQE7AfQAxgD2ADYBFQDBAPAALgAvAPYA0AAoAcAAGgASARkAKAApAPQAJADzAPIAGQASAeoAwgAkAbsAFAE6Ae4AMAHyAPMAaAEkAcIAMAHzAMUA6gDxABgAFQEqAPUA7wATARMAYAFDAUcBGwDrALwA7ADrAB0AGADxABcAIADuAL0AwQDvAPAADgETATkBHwAgAL0A7wAUAPAA8gAjACQAJQDzACQAFAEjAPIA8wAmAMUA7AAeAO0AvQDsAO0AIgAjABQBIQAiAO4AwQHDAVYBUgFmAfABrADJACYB9ADFACcAkQEwAYcBFgH1ACsAHAAdAOsA8QDBABYA9QAqACsAHQAeAOwAKQAqABUBWwGQAYcBSgARAUkAuADnACwBMAAxAAoBMgAeATEAVwDoAFYAUgDnALgAgQAXAYAALQHoAOQALAAtAMYAbgG8AC4BJwHEAPkA6wDsAC4B7QAfAL0ALwHxAOoAHgEKATEAFwE8Ad0ARwBIABABNwAEATYAMwALAd4A5QBcAP4ABQE3ADgA6QG3AC0BLwAwAB0BKgHfAOAA6AC3AFUABgHYADkA4gAIAOMAtADiAOMADAHXAHgAPwFPAU4BOADYAAUB/gBcAF0AWgC2AFkALgD2AC0A5ABYAA8BVwBYAOQAWABZAA8BYAE8AfcAJQHIAKsAVwDkAOgAZAGsAN8BtwBUAFUAVAC3AOcAqgDAACgBQQHSAP0AUAC5AKgAUwBUAOcAeQAfAQwBrQADAM0AUgC4ALkAMgHqAa8AUACoAE8AMQHMAPoAIAE8AD0A+ABDAccAAgE+AD8AtAC1ADgBAgFAANYAEAAOAeEAewDgAN8AQAACAT8ASwH7AEQBNwGxANcARQAhAUQA1wAMATcBIQEbAUQAMwA0AAsBMgAzAN4A5QBbAFwAawF/AVQBBwE1AdUAKgHgALMAzgEzAbsBqAC5ALoA9wAXAYEATwCoAE4ASADmABABSABJAOYABgE5ADoAIgHaAEIBRQEQAT8BSgBLAOkA2gDbALIAZwDbAGUASwC6AOkATgCoAE0ATAC6AEsAQgGyANwAWAGwADUB/QDSAF8A6QARAUoAbAAAAWsA8wFqAX4BgQCCAPcAPAAgARoBzgArAa4AOAA5ANgALAHnALcAtADjAAkAMQGtAM0AeQB6AB8BzAD7APwA+wCiAPwAYgAJAWEACQEiAUEBQQFIAdIAtgDlADMB0gD+AP8A/gBdAP8AXwHTACkB3ABrAAABAgE0AQEBBgE7ABoBNAECAdYAPgACAQEBQgBDAAMBGwFDAEQAGgFvAT0BCwEcAUAB2AAEAQUBBAE3AAUBOgA7AAYBOwA8ABoBBwHZADUB1QByAAcBdQCxAAgBsQDZAAgBIgEJAdoAYAAJAf0ACwFAAd4AHQE2AfYANAA1AAsBHAE1ADYAawHfACoB2AAGAT0BDQHhADgBtQAOAA0BEQASAA4BEwESABMAWQC2AA8BtgDkAA8BAwEbAT4BRgBHABAB6QDmABEB5gBJABEBGgC8ABIBvADqABIBEwHvADkBDgESABMBFAHyADoB7gAiABQBFQH1ADsB9AApABUBLADGABYBxgD1ABYBFwH3ADwB3QCAABcBgwDHABgBxwD3ABgBMgEZAfsAnwAZAc8AAQE0AXABBgEaAT0B5gA/ARABTwHoAekBHAEEAUABCwE1ABwBNgEdAQoB9gAvAB0BMgDeAB4B3gAKAR4BegDfAB8B3wAMAR8BPQABASABAQEaASABRQBGACEBEAEhAUYAQgHaALIA0wDUACkBuwAkAakAvQA6AesBqgAoAWkBLgG8AOsAxAAnAasAdQHGAL8B7ABsAS4B7gA6Ab0ArABkAcoAxQA7AVsB6gFlAa8ALwHBAPEANQGwANUATQH+AEgBPAGzAN0A9QF3AdgAtAA4AUkBRAH7AMwAtwDoAC0B6QAsAegBtgDOAeQAIQEQAUUB6wFsAb0AigEkAWgB6gBuAW0BZwGBAcQB9AA7AcUAZAF6AcoAMQGuAEQBrQAxAfoAtABJAeIA4QAOATkBWAE1AYYB1gA+AWMBPgHWAAMBcgHZALEA8wFyAbEAUAE+ARsB3gBxAQoBdQE7AfUADAFrAWoBNQHZAHIBSgHhADkBSQG5AeIAewHvAMEAuQG6AUsBxQBbATABlgGfASMBxgB1AfUA9wGQAbIB9wDHAGABhAFxAd4AcAFvAQEBNwEMAWoBGwEhAUUBRQFOAVAB5gDpAOgB2wHvAWIB2AB3AQQBYAFhATwBCQFBAf0AIgFGAUgB3AAAAUIB0wBCAQAByABDAfgAQwElAUcBrgArAUQBKwFLAUQBTgFFAT8BGwFFAVAB7AFCAV8BWAEpAbAAJwF6AZUBcQGFAQoBIgFIAUEBRgFNAUgBSgE4AeEASwEyAfsAZgHxAfABSQE4AUoBKwG5AUsBSQG6AbkBTQEzAf4A7gGcAY8BRgH4AbwBYgHaAdsB5gDoAT8BTgFMAVABYgHvAeQATAFOAU8BcAE0AYMBPgFQAWMBIwGpAJYBhwEwAVsBOQFmAUoBewHxAe8A8gFlAVIBbQEvAeoAXQEqAbMAggH1AW8BkQGkAToBigGWASQBgAFuAS4BewH0AWcBNAHWAGMBBAF3AfYBcwGGAY4BWAGGAZwBhAFZAXEBNgGFAZkBWgHzAX4BgwFXAXABdgGIAZIBMAGRAfIANgEKAYUBlQG+Ab0BPAFhAXgBfwFrASoBXgF3AfUBswF4AcsB7gEpAVgBIgHsAUYBQwFgAccAYAFHAWEBqwGqAZ4BPAF4AV0BTQG7ATMBzgG7AdoBTAF5AVABUAF5AWMB3wGsACYBegFkAVEBrwBlAdAAfQFpASgBzQFSAeoBzQFLAboBewHBAPQBgQH0AW0BaQHCAKoAUwHCAYoBfQEoAWUBaAFpAVMBawEMAd8AagFUAX4BfwEqAV0BagFrAVQBvQBsAewAbAFVAYABbgHqALwAbQFWAYEBgAEuAWwBbQFuAVYBAQFvARoBbwFXAYIBgwE0AWMBbwFwAVcBhAHeAEABcQFZAYUB8wGxADcBcgFaAY4BqQG0AaIB0AFGAbwBOwGIAVsBdAGQAfcBvwHGADYBdQFcAZIBngF2AZIBkwGVAXoB9QHYAD0BdwFeAfYB2QGhAbgBhAGMAZgB2gFiAc4BlwGDAYsBkwF6AVEBygB6AScB9AHBAC8BewFnAfEBgAFWAW4BlgGnAZ8B8gHEAX0BUwFpAX0BrQFeAcYBxwH6AZcBeAHkAV0BrgG4AaEBVQHSAcABwQGAAcABwwHBAcIBwwFTAcQBVwGDAZcBqAHVAaABeQGLAWMBgwFjAYsB9gGMAUABhAFAAYwBmgGFAVkBmgGZAYUBjgGGATUBhgFzAZwBWwGIAZABkQGHAXQBkgGIATsBiAF2AZABkwGUAYkBdgGeAaoBUwGKAWgBigF8AZYBjwGcAaMBmwFzAY4BqAGtAdUBjQGaAaEBWQGEAZgByQFHAbEBcgGOATUBjgFaAZsBcwGpAbAB7AHtAfgBdgGsAbIBdAGHAZABdAGdAaQB8gCRAToBdQGSATsBkgFcAZ4BUQHeAZMBkwGJAZUB3wGfAdQB6wGkAVUBdgGqAawBqwC9ASUB0gHFAacBJgG+AJ8BmwGpAXMBxgHIAa0BjAGoAZgBoQGaAVkBmQGNAaUBXAG/AZkBoQFZAZgBmQGaAY0BtgF+Aa8BtgG0AZsBowGcAXMBjwHtAe4BlAHTAXQB0wHUAcUBpQFcAZkBXAGlAZ4BpwGWAXwBnwHFAdQBjAGtAagB4QHjAdcBrgGYAagBmAGuAaEBtwH7AYsBogG3AbABsAG3Ad0BTAFPAdsBdAGkAZEBVQGkAZ0BqwGxAaYBiQGsAZUBpgGqAasBRwH5AbEBwAGnAXwB0gGdAcUBrQGMAV4BqAGgAa4BmwFaAbYBsAGpAaIBqwGeAaUBrAGqAaYB2AHmAcoBJQG+AfkBrAGmAb4BrAGJAbIBxgFeAfUBzAG1AZcBrgGgAeUBrgGzAbgB4gFUAeEBtAG1AaIBzAGiAbUBcwGwAaMB5gHYAasBygHZAcsB9wGyAYkBdgGyAZABoAHVAdcBswHjAeQBmwG0AakBtAGvAbUBrQHIAdUBlwG1AccBfgG2AVoBtAG2Aa8BeQHnAYsB3QHnAfwBYQHLAXgBYQFHAckB4gC5ASsBSQFKAboBSgFmAboBugFmAc0B0AG7AU0B0QHdAc8BowHcAY8B2gHRAc8BJwGVAb0BlQGsAb4B+QGmAbEBJQG9Ab4BdQG/AVwBNgGZAb8BwQHAAXwBVQHAAYABwgHBAXwBVgGAAcEBigHCAXwBwwHCAVMBxAFTAX0BVgHDAYEBUgHwAfIBgQHDAcQB0wHFAZ0BnwGnAcUBggHHAcYBxgHHAcgBxwGCAfoB1gHgAa8B4AHHAbUByAHWAdUBygHJAbEBywHJAcoB2AHKAbEB2QHKAY0BywG4AbMBYQHJAcsB+wGXAYsBogHMAfsBUgHNAWYBSwHNATIB5ADOAWIBtgAzAc4B0AHRAbsB2wH8AUwBRgHQAU0B0AG8AdEBvAHcAdEB3AGjAd0BwAHSAacBnQHSAVUBdAHTAZ0BlAGTAd4B3gHTAZQB1AHeAd8BtQGvAeAB1QHWAdcB4gGvAX4BVAHjAeEB1wHWAeEBrgHlAbMBsQGrAdgB5gGrAaUBoQHZAY0BywHZAbgB0QHaAbsB2wHaAc8B2wHPAfwB2wFPAe8BjwHcAbwBowGwAd0B3QG3AecB0QHcAd0B3wHeAVEB0wHeAdQBZAHfAVEBnwHfASYB1gHIAeABxwHgAcgB4gHhAdYB4wFUAX8BrwHiAdYBVAHiAX4B5AHjAX8B5QHjAbMBXQHkAX8BswHkAXgBoAHXAeUB4wHlAdcBpQGNAeYBygHmAY0BiwHnAbcBeQFMAfwB6QHoASwBTwE/AegBtwDpASwB6QEtAe8BzQHqATIBZQHqAVIBpAHrAToBbAHrAVUBQgHsASIB7QHsAV8BXwEpAe4B7QGPAfgBnAHuAVgBXwHuAe0B6QHvAU8B5ADvAS0B8QFmATkB8gFnAcQB8QE5Ae8AZwHwAfEB8gF9AWUBZwHyAfABcgHzAVoBagHzATcBbQH0AS8BZwH0AYEBbwH1AT0B9QGCAcYB9gFAAQQBXgGMAfYBiQGUAfcBdAH3AZQB+AFGAewBjwG8AfgBJQH5AUcBpgH5Ab4BggFXAfoBlwH6AVcBogH7AbcBlwH7AcwB3QH8Ac8BeQH8AecB",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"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",t:"ywFrAWwBIQTbAdEC0QJUAtwB0AHLAZoBbgFIAm0B2wIlA6MCowIGAVsCbgGaAkgCGgBUAhkASQKaAnABzwFnAWgBWAInACgAOwMrA94BaQHQAWgBagFrAdAB/QCfAvwA4QKBBJEDaQFqAdABoAIAAQEBzwFMAmcBAQDSAUkCFQCeAhQAAwBPAgIAtAGfA54DsAEHAnYCbQFIAssBBAAFANEB+gEtA/cB1gLxAaUBBADRAU8C5wL/AawBmwFPAtEBmQIGAAcACQFcAggB3QEqAOIBmAIJAAoACwAMAEQCBwFbAgYBvgIJAJgCmgJJAswBpAHtAe4BCwBEApgCVwL/AAABmQIHAL4C6wFnAtYC0gEBAAIAUQICAVICxgFCAt0C1QHUAV0B1AJcAugBBgGjAgUBfwGAAWACYwFOAmIB2QEeAFoCWgLkAdMCnAJiAU0C2wJbAucBXQFeAdUBXAHUAVsBXQHUAVwB7wInAroBIAJ1AjMDUAJaAVsB0wFQAlsBjQKQAJEAjQKMApAAnQHXAdgBwgAnAiYCZAFOAmMB5wEIAVwCTgJlAUwC4QEqA2UDzAFJAswCRgOcAc4CDQBCAkQCewFKApsClgEQABEAYQBiABwCDgBCAg0AQgBDAAoCgQJiAGMApgJ/AWACTAJlAWYBugE2A0ED6AICAq0BdgE+AsQBcAKsAjUAPgJ2AXcBlwI+AncBCAKKAgsDeAIKAkMA1wFXAdgBxwEOAA8AZQFOAmQBqwH7Af8C9wEaAfoBnAJgAWEBnwHfAVgC2QEcAB0AkgFfApEBZAKFAYYB3AHZAZ4BIAAhAOUBqQI/AWoCLQP6AaoBIADkAVoCaQJCAUMBIgDlASEAnQIYAFQCaAHQAc8BWwHUAdMBGQBUAhgAGwDcARoAnQJUAtsBWgLTAtkBGgDcAVQCUAJZAVoB2QEbABwAWgIeAB8AngIVAFUCKQDdASgAJgInAu8CoQHjAeICnwFYAt0B4QLdAeIB2AFZAVACUALTAdACKwCgAeIBUgL2AlECLAAtAOAB4wEjACQAOwA8AAQCpgT4A1ID4wElAN8BWALfASYALgAvAPwBJgAnAFgCtwMAA6YE3wElACYAWgAbAhcCCQLrAHIC5QEjAOMBmwHSAU8CCQOEAh8CLQD8AeABLwD7AfwBOgHJATkBRwIkASUBDQTKA8kClgHHARAAogERAOYBbAFtAcsBSQJwAQAAEgDmAREAfAF9Ac0BVQIVABYAUwLaAQQBwwLHAZYBRQOWAREAEQCiAUUDIwKmAKcACQEKAegBIwK5AfACQAJ0AXUB0QDSAL0BCgGjAegBCQHoAVwCygDLALsBnQIWABcADwAQAMcBTgBPALMB3gH/AFcC3QHhAp8BZgBnAB4CiAKfAIkC3gFWAv4A4QH7APwAxAC6AScC4QGfAtoChQIhArcC1gDXAH4C5gHSAqIBFgCdAlUCtgFgABwCDgJ4AkUA2gFSAgMB5QALAnoCAwEEAdoBUwBUALQBAQECAVECWwIHAecBJAKqAKsAxADFALoBVwI7A94B/wJvAl8DfQMIA4MCZwBoALcB4AH8AeAC9gJSAtoBcQFeAuoBVQFWAdcBVwHXAVYBLgKTAs4AjQKMBCgC1gFTAVQB1wFUAVUB2QB/AhQCpAHlAkoD6wFgAoABzgDPAC4C7gHtAVEBUwHWAe4B1QCQAtQAIgKIAokCTwFQAe0B7QFQAVEBkgKHAIgAhgCHAC0C7QFhAk8B1QDWALwCgwHxAYIB8AK8ASMC8wD/Af4BAQIEAukCmQH4AR0BTgFhAk0BZALVAu8BPwJzAXQBpQJeAnIBpgHyAdcCxAF1AXYBgAGBAesB5ALtAaQBggFnAoEB7wGEAYUBgwGlAfEB4wLlAaEBDgFdAg0B8gGHAYgB/QBWAp8CXgOfAZEDhAHvAaUB5wFcAtQCZALvAYUBcgFeAnEB+gLwAWYCpwH0AdgCiAFoAvIBYwJMAWECYwJLAUwB8QIvAr0BcANTA2cDSgFLAWMCYgJmAkkBtAKDAmsACAMdAoMC1QKlAe8BzwAvAi4C+wLzAWkCRQGnAmUClQJ6ADgC8gIxAr8BpwJFAUYBRAFlAmkCawCDAmoAFQO5ASQCaQKoAkIBIAQlBHoDYQJMAU0BcQAxAnAAqAJqAkABfgRqAvMBVALRAtsBiwH0AYoBxgLXAZ0BVQRWBBgDigH0AacBiwFrAvQBzwHQAcQCPQFsAjwBbAI9AakCPwFAAWoCuAGwACACeAJDAEQArAJwAv0BPQE+AakCNQA2AHACbAL8AkYCRgLJAToBWQKhAvkAOAHJAZgBPwBAAAUCjQHfAqgBsgEOAg8ChwHyAaYBGQJWAFcAJQDjASQALQKSAhcDpAIPARABowELAekBggCDADYCEQG/AqoCFAN9A4MCJgPUAn8EDQFdAukBcQHqAZMB7QN/AxwDlAGOAcMBPQKQAZEBkwFfApIBBQAGANEBYAGcAl8BOgE7AUYCjwGQAcMB9gGpAf0ClAGNAY4ByQE4ATkBHQAeANkBXQIOAaQCKQAqAN0BQwKYAsgCegFBAnkBqwITARQBqwL2ATEDfQF+AUsCbwGaAm4BygNfBFsDOgIuAS8BRAJCAsYBFAEVAasCHwAgAFoCYQFiAZwC9wEYARkBGAGpARcBHAGqARsB4gEqACsAHAEdAfgB4AKgAeABCAC+AgcAqgH6ARsBKQPJAX0EGQEaAfcB4gLjAd8BFgEXAfYBMQK+AW8AygH4AZkBlwE1ATYBlwE0ATUBlAIvAzMCMQAyAPsBEALeAHwCNAGXATMByAEzAZcBggJkAGUAyAGXATcB7gIeArcBMgEzAcgBmAE3ATgBfALeAN8A3gIbArYBfAOpA8gDLQEuAcIB6wIRAhICLAE8AisBqQH2ARcBXAAbAlsARQIxATIBtAJrAGwAMAE6Ai8BiAIKAzUDygFHAsoCPAMtA6oB3QDeABACDgJGAA8CcgNVAtsBHwGZAR4BDgEPAaQCJwEoAW4CKwE7AioBHwGVAZkBCgJ4AgQDJAFHAsoBmQEjAcoBwADBALkCmQGVASIBJgH5AUcCKwIuA4kCHwEgAZUBYwJhAuwBwAE0AjUCIQGVASABNwLBAX0AggHxAWcCFgJWABkCIADlAeQBaAPAAQ8DkwHqAV8CygL4AcoBDAENAekBdwAzAnYA4AGgASwANwMQA0QDMAAxAPsBYgFOAk0CzwJOAs4B/AH7AasBrAJvAjMAzwEfA80CzQJMAs8BMgAzAG8CnALOAtUBMgBvAvsBVAAWArQB+AD5AKECAAKsAfYAVABVABYCRwBIALIBrAEAAjID9QCsAf8BTwBQABMC+AAAAvcA6ADpALEBAgJwAjcA+gCiAlkC9AD1AP8BxQJHA9MB1gHXAcYCOACtAQIC8wD0AP8B0gFcA8wCzAJJAtIBSwOHA+gCewGbAnoBOQA6AAECPAA9AHQCOQABAq0ByACOAscABAI8AHQCBQIDA64B3gK2ARwCBQKuAXQCSwBMABEC2QDaAH8CBAIBAjsAdQICAzMDdwJBAK8CAQBJAgAAAgI3ADgAZwFMAmYBtQAHArQAuAC5ALoAmQC3ApgAtgC3AK8BugCvAbgAPgA/AAUC8QCtAnEC8gCtAvEABgK7ALwACAK+AL8ABQJ0Aj4AuACvAbcAhwCSAi0CrwG6ALsArwG7AAYC9gD3AAACOAA5AK0BvAC9ALABrwEGAnYCMAD7AS8AvQC+AAgC/gHyAPMAywDMACoCogL6APsA6QKtAQECcwLwAHECqQEYAfcBPAIsAS0BsQHpAAkC7QCuAuwA+QEmAScBrgJyAuwAjAGNAagBlAHfAo0BwgE8Ai0BwACKAr8AvQAIArABRQFlAkQB6gAJAukASQFKAWIC6AAMAucAsQEMAugAqAJAAUEBiQGKAacB7gFRAVIB6gDrAAkC9QD2AKwBcQLwAPEAigIIAr8AQABBAHcCegB7ADgCCQJyAgADcwLuAO8AOgA7AAECRQBGAA4CDwJHALIB4AL8AasBOwKWAioBRgBHAA8CcwIDAu4ADALmAOcASABJAA0C8gFoAtcCZgJHAUgBSgANAkkA5QLuAdYBUwHuAVIBSgBLAH0CsgFIAA0C9AFrAtgCCwIMAuoCGwH6ARoBTQASAkwAFACeAhMA1ALoAaMB7AITAhUCswESAk4A4gGgAeEClgOhAeICswHsAqEEgAJSAFMA9wLpAV0CUABRABMCxALQAZoBfQFLAs0BGQLtAhYCswFPABMCGgJXAFgAHwPPAcQCWQBaABcCmwEkA1wDxQLUAZwBtQFYAFkA/gD/AN4BFgJVAFYA5AKIA0wDUgCAAhUCvACwAQYCEgJNAE4AEgATAOYB5QDmAAsC5QB6AuQAAgEDAVIC4wB5AuIA5AB6AuMAWAFZAdgBHgJnALcBWwAbAloA/gBWAv0A1gPTArwDBgM0A30CsQLiAHkC2AFXAVgBfAHNAUoCfALfAOAAHQPEApoBsgLcAN0AewLcALICXwHVAV4B4gCxAuEAAAGgAlcCGwJcALYBCgELAaMBBQFTAgQB0QLcAZ4BXQBeAF8AXwC2AV0AjgLIACkCygKqAfgBHAJgAGEAYAC2AV8AywIdA5oBYwAYAoECGwLeAscC2ADZABQCEQJ9AksAZAAYAmMAtQEaAlgAEwJRABUCGQMbAscC5gAMAgsCtQEZAhoCtQEZA1kDGQJXABoCggJmAB4CswB1ArIAXQC2AVwA/AEtAC4AaABpAB0CcgLrAOwABQJAAHcCywFIAssCygEjASQBSgJ7AXwBRAIMAA0AIAKwALEArgCvAB8CtAB1ArMAPQLDAZABfADBATkCdQK0AAcCdQHEAUACsQCyACACuQGoAKkAVAHXAdYBTgJMAs4BJAKpAKoA+AGqARwBQQLFAXkBHwKtAK4AqQAkArkBwgEuAToCqwCsALUCsAC4Aa8AqQH3AeYCtQB2AgcCwwAnAsIAgwGEAaUBJwLDAMQAGAOmAmACCwEMAekBwgAmAsEAuAEfAq8ACAHnAQcBxQDGACUCyQApAsgAxgDHAI4C5QEiACMAygCPAskAxQAlAroB3QFYAigAEAM3A5MCKwAsAKAB2QHcARsAKQLJAI8CxQLTAdQBtQC2AHYChgGHAaYBgQCCAMABMwJ1AHYAKgLMAM0A5QHjAaEB0gLmAZ4CIwKnAKgApgC8AaUAowClALwBogCjALwBaAKIAYkBRwFmAkYBIwKoALkBpQCjAKQAogArAqEAvAErAqIAlgIpASoBbQITAasCiQKfAKAAiQKhACsC+QD6AFkC/gH/AecCYgOdA5wDNACsAjMAiAKeAJ8AawKLAYwBwQK2ApQADQM2A44ChACFAJECgwCEADYClAC2ApMAlQDBApQAoAPBAYUE8wI3AjQClgC4AsECfwA3An4AmgCbAIUCnQCeAIgCigLAALkCQgCvAkEAggIYAmQAhwKXAJgA6wISArMBtwKHApgA7QIZAo0DhQK3ApoAhwK4ApcA6gIMArEBpgAjArwBKAKMAo0CjAKPAJAA7QDuAAMCjAKOAI8A2AFQAtACywHQAWsBTwLSAQIAkwLNAM4ALwLPANAAewJ/AtsAewLbANwANgE3AZcBHQEeAZkB1QGcAdQBeQHFAXgBmAENBDcBRQIyAcgB0wAsAtIA0QC9AS8CIgEjAZkBVQM+AhEDLALUAJAC0gAsAr0B9gEVARYBLALTANQAIQEiAZUB0QAvAtAA1wDYALMC1wCzAn4CtwFoAB0CjwHDAY4BTAASAhECKAMYAjoDbQBuADACMAJsAG0AFQJRAFIAagCDAh0CFgLtArQBrQAfAoQCbwBwADECvgFuAG8AvwFxAHIAFQMkArUCcgB0AL8BOwE8AWwChAK1AqwAvwExAnEAfQTfAikDMAJuAL4BrACtAIQCkAIOAywCGwM6AkUCdAByAHMAkQI2AoQAkQKFAL0CXwL4Aj0CKwE8AjsChgC9AoUANgLAAYIAxQFBAloDlwJ3AXgBQwS9AQ4DbQISARMBjgCMAroCjACNALoCOAJ7ADkCwQE4AjkC+QEnAW4CjAC6AosARQLJAhsDLgIvAvEC/gJ3A0YEuwKKAMICigCLAMICMQFFAjAB9AI8AsIBNAKMA/MCewB8ADkCeQAyAngA2QLRAZkC3QLDAjkDvwF1ADMClAJ4ADICRQLIAckCvgKYAkMCvgExAvICyAJEAsYBwAE1AoEANQKAAIEA9QJAAsQB6gFeAtwCDgDHAUICfwA0AjcC0QHZApsBNAJ/AIAAmwJKAjgDfQB+ADcCfQDBAXwAPwJ0AUAC3QLHAcMCdwB4AJQCdAB1AL8BPwJAAvUCOgIwAUUCuwHLACoCaQBqAB0CegCVAnkAJgFHAiUBFwK1AVkATwIDAAQANAKAADUCvwIRARIBEgPjA10CpQJyAXMBXgKlAtwC+AJfAuoBkQFfAj0C5QIsA0oDfwGmAn4BTwFhAk4B5AJhAu0BYwL5AmICpwJmAvAB+QJjAuwBSgFjAmIChgGmAWQC1QJkAqYB1QJPA04DqAJpAvMBSQFmAkgB+gJmAmIC1gJnAvEB6wGBAWcCiQGnAWgC1wJoAqcBRAFpAkMB+wJpAmUCSANqAn4EPwGpAj4BjAGoAWsC2AJrAqgB/AJsAvUBOwFsAkYClAOpAeYCpAKqAhIDlgIoASkBbgKWAv4C7wNfA+4D+wFvAv8CNwBwAjYA6AJwAgIC6AKtAUsDcwIBAwMCiQMBA/UDCQIAA7EB8ABzAu8AAQNzAnECdAI9AD4ArgEEAnQCdQIHAgIDIAKyAHUCrwF2ArYAsAF2AgYCUgOKA4sDBQJ3AgMDRQB4AkQABAN4Ag4CeQJ6AgUDEwN8ArACBQN6AgsC4wB6AnkCngNzA8EDfwIHAxQCsALgAOEAfALgALACEQKYBH0CDQJKAH0CxwOGBKgDCAPVA7cB2wB/AtoABwN/AnsCUwC0AYACtAEVAoACKAPeAoECHAJiAIECZgCCAmUA7gKCAh4CtAIwAhQDggOABPICuAEJAx8CogMCAwsDmwCcAIUChQKcAIgCkgOHAiECkwDAApIAhQI1AyEClwC4ApYAIgIKA4gCnACdAIgCoQCJAqAAKwK8AfAC7wKjAyYCCwOwAQgCDAOLAroCkgKJALsCDAOMAigCwgK6AosCkgDAApEAwAKTALYCjgIpAg0DxgCOAiUCygC7AY8CuwEpAo8C1QC8ApACDwPAATYCZgMPA5ECNgKRAg8DiACJAJICiQCKALsCkwIuAhADKgLNAJMClAIyAi8DMwJ3AJQCOAIyApUCMgJ5AJUC/gKWAjsCKAGWAm4CeAHFAZcCEQOXAsUBCwCYAgoAyAKYAkQCyAIjA0MC0QEGAJkCmgJvAXABzAFIApoCbgMeA8wCQQJ6AZsCzgKcAk0CXwGcAtUBnQIXABgA2wFVAp0C0gKeAlUCEwCeAuYB2gKfAlYC4QH8AJ8CAQFRAqACSQPjApYD4AKrAVADAAL4AKEC+wDhAaIC4QFZAqIC2wKjAlsCUwIFAaMCqgIQAREBpAIQAaoCcwE/AqUC3AKlAj8CYALrAVcDSwJ+AaYCZgKnAkYB8AFlAqcCqAJBAUIB8wFqAqgCagL1AakCbAKpAvUBEgOqAqYD6gHcAnYDFQH2AasCMQP2Af0CrAI0ADUA/QFvAqwC8gD+Aa0C/gFxAq0C7QADAq4CAwJyAq4CQgAKAq8CigOvAgoCAwSkAwUDAwR5A6QDeQKwArECsALhALEC3QAQArICEAJ7ArIC2AAUArMCFAJ+ArMCbAAwArQCMAK+AYAEtQKEAhUDJAKrALUCkgOTA4cCwAIWA40CtwKZAJoAIQKHArcChwKGArgCuAKGAsECwQAmArkCJgKKArkCjgC6Ao0ADAO6AowCFwO7AmoDkgK7AhcDhQSMA7gD8wLBATcChgAtAr0CLQKRAr0CvgIIAAkAQwKZAr4CEgFtAr8CbQKqAr8CFgPAArYCkQDAAo0CwQKVAJYAhgK2AsECugLCAosAiwK7AsICEQM+ApcCWgNBAhoDywHLApoBzQLOAUwC1QHOApwBnQHQAiID2AHQAp0BGANgAlcD7gIYAoICtQEXAhkDnwRaAz4EQQKbAjgD3wJbAykDwwF/A+0DRwL5AcoCPAPKAuoDzAEeA0gCzAIeA8wB2QIkA5sBHgOXBMsCHwPEAh0DIQPOAk0CzwJNAk4CHwMgA80CIAPOAc0CTQLPAiEDzgIhA3oEVgSmAhgD2QHTAp4BUwKjAiUDvAPTAkkD2wLnASYD5QHjAuQBJQN4BNcD9wJ1A6MBaQMtBA8EfgRPA9cCZQLwAU4DpwTVAk4D7AFhAuQC1wKnAUgD+wJPA34EfQT8AtgC/AJIA9gCIwOZAkMC3QI5A8YB3gHaAlYCgQPhAq4D5wHUAiYDSQOWA5cDmQSaBPUC9wKjAekBxwHdAkICwwInAzkDHAKBAt4CKAOBAhgC3wLtA1sDyQEpA5gBqwH/AlAD2gIqA+EBrgPgAioDKwORA4EEnwHhApEDmAPiAl4DKwM7A2QD5AHjAkkD5QKkAe4B7AFMA/kCxgIsA9YBxgIiAwcE/gLqA24CPAL0AjsCMgPvA6wB/QFwAugC6QJLA60B5wLvA+4DUQOJA/UD9gPnAocDsQEAA7cDNANAA7IBEwLsArMBEwMQAnwCtAHtAp8DEAKpA6gDtQFZA40DhgSlAxQCHQIIA7cBxwJtAxkDugElAjYDhQKIAjUDPQO5ARUDKwLwAi4DDgO9ASwCiwIMA+sDMwLyAr8BoAOFBHQDwAFoAzQCvAI+AzADOgIbA8IBRwRLBMYDxAE+AlUDsgPNA6IBJQPaAVMCSQPTAuQBXQKkAhIDEAQTBBoEpgPaAxIDbQKrAjEDTAPsAeQCYgJNA/oCYgL5Ak0DTAPPA00DTgP7AmUCpgFPA9UCSAP8AvUBfQTYAqgBYQPmAjwDrAMbA8kCdwM7AvQCPAPmAi0DMgP/Al8DZQMyAz8DiQMDAgEDcgKJA6YEhgMBA3EC6QIEAlEDCwMHArABogOKAqMDAwN3AooDcgIDAokDgwOyAUADtwNSA4sDBQQLAuoCsgENAjQDmATrAgwEeQMDBAQEqQMQAhMDngPsAhUCgwK0AhQD0wMIA30DMwO4ASACugFBA+8CLgMiAokCAgOhAzMDogMLA4oCBwILAwIDFgOMBI0CKgI3A7sBuwE3A0QDhwKTA4YCVANoA5oDLQIXA2cDLQJnA2YDkwSQAjADNgTxAjUEjQSLBBYDlgFFAy0ELQRFAw8EpgOqAqcDdgP4AuoBpAOwAnkCwQNeBKEELwPyAjMCggMvA68DggQJA5UDLgM9A0MDqgO2AoYCYwMpAkQDagOLAusDOARTA3ADnQEiA8YCRgN5BMUCGwIZAxcCxwIoAzoDQQI4AxoDIwPZApkCrAPKA4ADwgEbA8sDwwE9An8DRwT9ApQDHgPLAkgCzQFLAlYE2QIjA5wEOAM6BDkEAAQeA24DzgEgA88CHQOXBL4DzwIgAyEDZwS+A0QERgPFApwB0ALTAUcDLAPlAtYBnQQwBJwEbgPMAlwDngSdBCcDbAM5BDoE2wJ4BCUD2gElA9cDowF1A9QCVQJyA9ICPgRaA48DGgP5A48DOgMYAu4CxwLeAigDfQTJAUYClAHtA98CgQMqA9oCUANlA+ACOwNXAqACXgPiAt8B9wO1A3EDSgPkAqQBPAOqAcoC9wEtA+YCPQPwArkB8AI9Ay4DOAKgA68D8gIvA4IDkAK8AjADPgO8AtYAqQGUA/0CbQIxA6cDoQI/AwACWQI/A6ECogOhAwIDuAEzA8IDfQI0Aw0CQAM0AwYDwAOcA50DbwOSAzUDjgI2AyUCNgMNA0EDkwI3AyoCNwREAxADzQE6BEoCZQQ6BM0BnQQ5AycDyALGATkDIATHA4gEbQNZAxkDoAJRAjsDmQNRAvYC6gPKAvkBPAPqA2EDPQNiA0MDLgNDAyICKQTWAH4CoAM4AsEBUAMyA2UDAAI/AzIDBQSxAwMEDgKDAwQDDQMpAmMDYgOcA0MDMgTzAzEEtgKqA5AEYgM9AxUDCgMiAkMDRANCA2MDKQK7AUQDogHSArIDaQMRBGAEHwNnBCAD0AKFAyIDzgOFA0cD0AJHA4UD2AJIA6cB9QFqAkgDlgPiApgDlwOQA7wDxgIHBCwDVwNrA3ED9QPpAlED5wLuA4cDiAPkAkoDtgPPA0wDTANNA/kC1gKnBM8D8AH6Ak4DTQNOA/oC1wJPA6YBTgNPA/sCMgNQA/8CPwNZAmUDBAKuAVED+AOuAQMDrwKKA3cCCgKLA4oDFwNwA2cD/AP+A5MEUwOaA2YD/wMoBJQEVQMRAy4ExAFVA2AEVgPrA+wDNQT0AzME1gJrA+sBVwPrAWsDCARxA7QDZwR6BCADOgPSA7oDfgIUAqUDGgOPA1oDjwMnA/oDJgRbA+0DmAFfBA0EmwFcA9IBXAMkA24DZAR4BCYDsgPMA4QDnwFeA98BmAMrA2QDbwL9AV8D7gP9AegCbwM1AwoDQQMNAyoE/gI7AncD5gJhA5QDFQOEAoIEbwNgA5IDWwRaBPADDQNjAyoEmQM7A1ECIgS9A9cD4QFlA1kC4AJlAyoDLQJmA5ECaAMPA5oDFwNqA3ADZgNnA1MDmgMPA2YDaANUA4wD8QPDApYBogHNA0UDiwJqA7sCagNWA3ADtgOIA/cDVwNxAxgDHwMdA74DngQwBJ0ExwI6A20D7gLSAzoDJAMvBG4DLwRmBAAECgOcA28DFQOVA2IDMQRwA1YD/AOaA/4D9wNxA2sDLAMHBLUD0QLWAyEEEwSEAxcEjQPQA+0CqAMHA3sCfQMUA4MEgASCA4ME4wP3Al0CDwQUBBEEVARSBFAEEgPaA+MDywOsA4AD9AKtA3cDowPvAsMDYANvA8ADmAQMBF0EpAMLBLACcwOfA9ADbQO6A1kDMQPGA6cDHAN/A8kDqQMTA8gDegOGBMcDgASDBBQDfgKlA8QDwANABGADKwTwAyoE+ALbAz0CUARSBFMEyQPkAxwDGwOsA8sDgQTaAt4BrgPhAqABrwMvAzICrwOKBIQEsgGDAw4CsQODA0ADDgSyA9ICEwQbBBoEbgSzA3kEGANxAwgE9gNxAv4BhgNLA+kCSwOGA4cD9gOHA4YDiANKA7UDtgNrA9YC+AOJA1EDpgRSA7cDiwMKAgQDAwOKA1IDgwMGBAQDBAMGBIsDaAOMAzQCjANUA7gDtQGNAxkCWQPRA40DCAPTA9UD1QPgA9ID+QMaAzkE+gMnA8MCHwQVBBkEngHTAtYDgQThAoEDKwNeA5EDNQOSAyECkgNgA5MDYANABD8EkwN+A6oDRgStAwIEpwPGA2gECQO4AcIDnQOVA9gDlgPjAqEBlgNkA5cDvQNkA5kDvQMiBJcDKwOYA14DlgOYA2QDvQOZA/YCOwOZA2QDQgQ4BPQD/QP8AzADOgQ7BGwDWANYBDsEQwOcAwoDnQNiA5UD4gPYA5UDnAPAA28DtAGeAxUCcwPQAyAEjQPRA9ADngOfA3MDhQTBAfMCdAOKBKADoQN4A9kDMwOhA8IDowOKAiYCoQOiA3gDwwPvAkEDogOjA3gDBQOkA3kCeQPIAwsEhgQUAgcDxAOlA3oDpwOqAm0CaQRqBHsDxgMxA/0CpgOnA3sDEAKoA3sCfAOHBKgDEwMLBMgDqAOpA3wDkwOqA4YCqgN+A5AEyQN/A9sDXAR2A9wCygOsA8kCgAOtA8sDSQRHBAIERgQCBEUE4AKuA6ABKgOBA64DrwMyAjgCoAOKBK8DlQSUBOcD6QMpBMQDAwSxA0ADsQPqArcDDgTSAnIDsgOEA80DegRuBM4C3QO0A4kEBwQiA4kEiQTOA90DLAO1A0oDtANxA7UDtgPWAs8DTAOIA7YDtwOLAwYEsQG3A+oC/QNUA/wD/wOWBCgEugOOA94DJATeA44DOgO6A20D3gPRA1kD0wN9A9QDJwToA+kDlwO8A0kD1gO8A5AD1wO9A/YCZAO9A5cDHQPLApcEvgObA0QEowPDA3gDvwMjBAkE2APAA50DCQRaBFsEyANeBKIE7AKeA8EDwgOhA9kDCQPCA+IDWQTDA0EDWQQjBMMD4APhA44DuwPTA9QDSARRBEsEUwR2A6QEYQNFBJQDTQRMBNwDogSHBHwDhwTBA4gEeQMMBMgDDAReBMgDfwM9AtsDTgTkA8kDyQLIAQ0E5APlAyYErQP0AssDwgHLA/QCIQRyA9sBFQSjBB4EEgQPBM0DRQPNAw8ERwPFAnkEzgOzA90DpwTWAqUBTQPPA6cE7QLQA58DIATQA7kD3gNZA7oD0APRA7kD0gPuAtUDjgO6A9ID1AN9A7AD1QPTA7sD5gPUA7AD6APUA+YD1QO7A+AD1QPuArcBkANiBNYDngHWA9EC1wP2AtoBIgTXA10DlQMJA+ID2AO/A0EEIwR4A8MDvwPYA+IDagSmA3sD2gPFA+MDdgPbA/gCqwPJA9sDTwRRBE0EgAPKA+UDWANVBFcEWANWBFUEjgPhAyQEuQPRA94D5wOUBOYD6QPEAycE4QPgA7sD0gPgA44DuwPUA+gDJAS5A94DwgPZA+IDvwPiA9kDdgRhBHwE9wLjA3YETgTJA6sD5QPkA9wDgAPlA9wDJgTKA1sD5wPmA7AD6APmA98DsAODBIQEhQSVBHQD6APfA+kD6APhA7sD3wMoBOkDKAQ+AykEbgLqA/kBYQPqA/4C7APrAwwDagPrA1YDKAKMBAwDMgQ0BDcEwwHtA5QBJgTtAxwD7gPoAocDXwP9Ae4DrAHvA+cCMgNfA+8DKwRjA0IDfgOTAz8ELgTxAy0EnwQRA8UBJAOcBDAEOwRyBGwDVgMyBDEE8QI2BC4CcAMxBDMEQwTxAr0BAQOGA/UD6QL1A4YDcQL2A4YD5wL2A/4BtgP3A2sDtQP3A4gDrgH4A1EDUgP4AwMDPAT5AzkELwQwBPIDwwLxA/oD8QMuBKAEQQS/AwkELATwAysEVAOaA/wDQgT+A5oDlgQwAz4DVAP9A7gD9ANDBP4DDgOQApMEuAP9A/8DlgT/A/0DAARuAy8EvgMABJsDcQRtBG8EbQSzA24ESgRIBEkElANFBEcEAwRAAwQEBQMLAgUEQAMGAwQEXQQEBAYDsQMFBOoCBQMFBAMEgwOxAwYEtwMGBLEDiQQiA4UDtQMHBLQDtAPdAwgE3QNXBFUEWQRBA1oE+wNABEEEFASZBPUC4wPFA3UEsAILBBMDeQMLBKQDeQMEBF0EXgQMBOsCNwENBMgBXwSYASkDmwQOBHIDsgMOBMwDEgTNAxMEYAQRBPUCEgQTBBAEFgQUBBAEaQMPBBEEDwQSBBQEEwTNA4QDEgQQBBQEGQQXBIQDEAQdBGMEHQQQBBoE9QIRBBQEFQQXBBkEpQR2BHwEFgRjBFwE3AI/ApoEGQSEA8wDGwQXBBUEGwQVBB4E4wN1BHYEGQTMA5sEGQQcBB8EGwQTBBcEHQQaBBgEZASjBB8EGgQbBBgEcgMhBJsEYgQiBBwEGAR8BHcEYwQdBAoEHgQmA38EGAQbBB4EHARdAx8EZAQfBF0DJQS5AyQExwMgBHoDYgQhBNYDIQRiBJsEHAQiBF0DlwMiBJADvwPZAyMEeAMjBNkDJwQkBOEDJQTEA3oDuQMlBCAExAMlBCQE5AMmBBwDygMmBOUDJAQnBMQD6AMnBOEDKATfA5QEPgPWACkExAMpBH4C6QMoBCkEKwQqBGMDKgTwA1oEEAM2BDcE7AOOBDQEjgSPBDQEkQQ/BPsDLgQtBGkDlgEtBPEDVQMuBGkDEQOfBKAEMAQvBCQDLwTyA2YEIwPIAp0EPAQwBPkDMgRWA+wDMwQxBPMDNAQyBOwDQgNEAzcENQQzBPMDMwT0AzgE7AMMA4sEQgM0BI8ENgQ1BPMD9AM1BPEC8wMyBDcELgI2BBADNwQ2BPMDNARCAzcEMwQ4BHADQgT0A/4DOAM5BBoDPAQ5BGwDSgI6BDgDOgRlBDsEWANXBFgEPQTyAzwEPQQ8BGwDMAQ8BPIDWARxBHIEZgSbAwAEjwP6Az4EoASfBD4EYAM/BJMDkQT7AywEQQRABMADPwRABPsDQQTAA9gD+wNBBAkEmgNTA0IEOARCBFMD8QJDBPQDkwRDBA4DbwREBJsDAQR6BGcERgRFBGEDRwRFBAIE/gJGBGEDRgR3A60DSQQCBEoE/QJHBMYDTARNBEgESQRLBEcESgQCBK0DSQRIBEsErQOAA0oETASAA9wDSARNBFEEpwNoBHsDSARKBEwEgANMBEoE3ANOBE0ETwRNBE4E5ANOBNwDTwROBKsDUgRPBKsDewNoBGkEUwRSBKsDCgR0BHMEUQRPBGsEUQRpBGgEUwSrA9sDewRUBFAE2wN2A1MEXARzBKQE2gNqBMUDUgRUBGsEGAMIBFUE3QNVBAgEVgRYA2UEVgRLAqYCswNsBN0DbwRtBAEEbARYBFcEbwSbA3AEQQMqBFoEIwRZBAkE8AMsBFsECQRZBFoELAT7A1sECQRbBPsDFgRcBNwCXAQKBHMEmARdBAYDeQNdBAwEoQReBOsCXgTBA6IEWwNfBCkDygMNBF8ExAFgBPUCaQNgBFUDVAR7BMUDHQR3BAoEIgRiBJADYgQcBJsEXARjBAoEEARjBBYEeARkBF0DowQmAx4EVgRlBM0BWAM7BGUE8gM9BGYEZgQ9BHAEvgNnBB8DAQRnBEQExgNLBGgEUQRoBEsEawRpBFEEagRUBMUDagTaA6YDVARqBGkEUgRrBE8EaQRrBFQE3QNsBFcEbQRsBLMDzgN5BLMDAQREBG8EbgRGA84CAQRtBG4EmwNmBHAEbARxBFgEcgRwBD0EcARyBHEEbQRxBGwEcARxBG8EbANyBD0EWARyBDsECgR3BHQEpARQBFMEYQR1BHQEUARzBHQEdQTFA3sEdgR1BGEEdwR8BGEEdgR1A/cCGAR3BB0EdAR3BGEEeARdA9cDJgN4BNsCRwN5BM4DRgNuBHkEIAN6BCEDAQRuBHoEUAR0BHsEewR0BHUEGAQeBHwEpQR8BB4E/AJ9BEYC3wJ9BKgBSAN+BNcC+wJ+BPMB1AJ1A38EfwR1A6UEMAKABBQD8gKABL4B2gKBBIEDKwOBBN4BCQOCBIQClQMVA4IEhASDBIIDfQODBLADrwOEBIID5wOwA4QEjAOFBPMChQS4A5UEpQOGBHoDqAOGBAcDiATBA3MDqAOHBMcDIASIBHMDxwOHBIgEBwSJBLQDzgOJBIUDdAPnA4oEhASKBOcDFgOQBI0E7AOLBI4EFgOLBIwEDAOMBIsEkQSNBJAEQgOPBCsEjQSSBIsEkgQsBI8EkgSPBI4ELAQrBI8EkAQWA7YCkQSQBH4DPwSRBH4DLASNBJEEiwSSBI4ELASSBI0E/AOTBDADkwT+A0ME5gOUBN8DlQTnA3QDuAP/A5UElASVBP8DMAOWBP0DKASWBD4DHgMABJcEvgOXBAAEfQKYBAYD6wKYBBECFAQWBJkEmgQWBNwC9QKaBD8CFgSaBJkEGQSbBBwEmwTMAw4E2QKcBCQDnQScBCMDOQOdBMgCJwOPA54EjwP5A54EMASeBPkDWgOfBMUBoAQ+BPoD8QOgBPoDEQOgBC4EswGhBOsCwQOhBOwChwSiBMEDyAOiBHwDHwSjBBUEJgOjBGQEXASkBHYDUASkBHMEfwSlBB4EdgSlBHUDcgKmBAAD+AOmBIkD1QKnBKUBTQOnBE4D",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="},{p:"bsmxDQAAt8n6DQAA/8lEDgAAR8qNDgAAj8rXDgAA18ogDwAAIMtqDwAAaMuqDwAAs8tkDwAAA8wiDwAAUszgDgAAo8ygDgAA9cxiDgAASM0mDgAAnc3rDQAA882yDQAAO874DQAAhM5CDgAAzM6MDgAAFM/VDgAAXM8fDwAApM9pDwAA7M+yDwAANND8DwAAfNBGEAAAxNCPEAAADNHZEAAA7tAYEQAAmdBSEQAARdCOEQAA88/MEQAAo88NEgAAVM9QEgAACM+VEgAAu87aEgAAcc4hEwAAKM5qEwAA4c21EwAAm80AFAAAVc0MFAAAD83BEwAAycx2EwAAgswqEwAAPMzfEgAA9cuUEgAAr8tJEgAAaMv+EQAAHMsPEgAAzcpSEgAAgMqWEgAAM8rbEgAA6ckiEwAAoMlrEwAAWcm2EwAAE8kBFAAAzsgLFAAAh8jAEwAAQch1EwAA+scpEwAAtMfeEgAAbseTEgAAJ8dIEgAA4cb8EQAAmsaxEQAAVMZmEQAADsYbEQAAx8XPEAAACMaBEAAATsY1EAAAlsbsDwAA4MakDwAALMdfDwAAesccDwAAy8fbDgAAHcidDgAAb8hfDgAAw8gjDgAAGMnpDQAA5MivE9sAwNDbEKcAas2yE9cAIct0EQ8CWdCwECkB08fSDwwCosbJEGwBVcmdDpsBIMgyEg4C3M2hDp8BWMzaDysCO88XEAUCqMwzEh8CpshdEzIBLs1eEzMBk8q9EQoCysoTEDECM9AdETwBPsdPEOUB68dWD6UBysY+EXEBu8ZYEFgB2sicDnoB0Mm5DoIBh8lxEgYCLsizEpkBocccEqkBP80ZD/sBYM2fDnIBV862DnwB28vaD9UBdsxcD74Bu88qEIkBUM9UEfkBq86DDw4CD85wEgECtcy0EqABKcwdEsUBJck9E2QBrc07E2UBYsomErIBJ8qFDx4Cp8qYD8QBUsfVD5MBLc/TEbEBK8+XD6IBkM5fEq8BLcfbEPUByM+6EMAB/M1TDzsCtsmVEZICFsmHD2EC0chhEjQCGczIEIgCZstSEDACB83BD2kCWM1iEjQCTc5REZMCDcivEIsCasd7EfkBd8kkDxoCdciwD1kCiMxuEYYCPs7kEVYC98ekEUcCdc2GEaoCnMjCEYMCfMriEJAC1MtuETwCAMl+ELwCx8x3EKICFM5VEKoCa81KELICF8vYEGQCoMkQEJsCr8nSELwCFMk1EbgCCs0LEbkCws3sELwCNMpREI4C0M69EGoC",t:"RwBIAGEAIgBxAHwAeQBhAFMAfwBXAGsAWgCMAI8ASwBMAGQAVABDAEQAggBbAGcAeQBgAEYAUQCXAJIAXAAqAHIARQBjAEQAlwCRAF4ARwB5AEYAZABMAFUAhgByAFoATQABAFUAIQAiAHwAAgBVAAEAegCHAG8AEwBrABIAAQBNAAAAIAB6AB8AZQACAAMAVQACAGUATwBfAFIAGwAcAE8AKQBcACgAUQBdAJEAXgAGAAcAYABFAEYABQAGAHgASgBkAIsAVQBMAE0AWQB+AJ4AbAAIAAkAawBwAH8AVABBAEMAVABiAEAAYgA/AEAAfQBUAGMAPgCJAGgAQQBUAEAAjgBoAIkABgBeAHgAPABWADsAOgA7AGcAZwA7AFYARQBgAGMAggB0AFsAYgA+AD8AOgBbADkAQwBBAEIAWABsAG0AYwBUAEQANQBOAHQAFwAYAFIAMwA0AHQAPQA+AGgAewAUABUANAA1AHQAKABcAFAAdgBdADAAOABOADcAbwAfAHoANwBOADYANgBOADUAHQAeAF8AWwB0AE4AggBnAFYAOABbAE4AMgAzAGYAdgAwADEAVwBpAGoALgAvAFEAMwB0AGYADgAQAFcAZQAEAHcADwAQAA4AFwBSAG4AfQBiAFQADgBXAA0AbQALAGkAXQAvADAAVwBqAA0AigBkAFUAEQBrAFcACwAMAGkAYQBIAEkAbQBsAAkAEQBXABAAXQB2AIAAawARABIAPABoAFYAnACbAJYAkQCdAF4ASQBKAGEAWQAVABYAdwAEAAUADAANAGoAFgAXAG4ASgBLAGQAGQBPAFIAYACIAH0AhABeAAcAGQBSABgAYgCJAD4AWQAWAG4ACwBtAAoAewBwABQAhQBtAGkATwAaABsAHQBfABwAWgArACwAXQBRAC8AcgArAFoAKwByACoAhAAHAGwALABzAFoAaAA8AD0AKgBcACkAUAAlACYAUAAnACgAUAAmACcAWwA6AGcAcAATABQAdQBQAFwAfQBjAGAALgCSAHMAOQBbADgAZQADAAQAbgB+AFkAbQAJAAoAbwAeAB8AXwBPABwAZACKAIEAbgBSAH4AcwAsAC0AhgB1AFwAdQAlAFAAdgAyAGYAdQAjACQALgBzAC0AVwB/AGkAdQAkACUAXwAeAG8AVQBlAIoAIwBxACIAGgBPABkAawATAHAAgwBsAFgAbAAHAAgAfgBSAF8AaQAMAGoAhgBcAHIAIwB1AHEAMgB2ADEAgAB2AGYAlwBeAIQAZACBAIsAnQB4AF4AdwAFAHgAYQB5AEcAUwBgAHkAfAAgACEAfACNAHoAFQBZAHsAWQBwAHsAjQB8AHEAIAB8AHoAYABTAIgAYgB9AIkAXwBvAH4AfgBvAJ4AWQCeAJUAaQB/AIUAgABmAIIAiACLAJMAmACTAIEAiwBhAEoAjgCQAFYAdACCAGYAbQCFAFgAkgAuAFEAbACDAIQAgwCSAJcAcABZAJUAWACFAJQAcwCMAFoAdQCGAHEAjQCGAI8AfwBwAJUAiwBTAGEAkACCAFYAfQCIAIkAaACOAFYAZQB3AIoAmACKAHcAkwCLAIEAiABTAIsAlACDAFgAjwCHAI0AhgCNAHEAegCNAIcAiQCIAI4AmgCIAJMAWgCPAIYAjwCMAJsAiACQAI4AgACCAJAAXQCAAJEAmACZAJMAgwCMAJIAcwCSAIwAigCYAIEAmgCQAIgAhQCWAJQAgwCUAJsAhwCPAJwAfwCVAJYAfwCWAIUAnACVAIcAlwCEAIMAUQCRAJcAdwB4AJ0AgACQAJoAnQCZAJgAkQCAAJkAkwCZAJoAgACaAJkAgwCbAIwAlgCbAJQAmwCcAI8AlgCVAJwAmQCdAJEAdwCdAJgAbwCHAJ4AlQCeAIcA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}],ca:[{p:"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",t:"iACJAK8AMgHDAcoAswDfAIYAhwCIAKQAYwDDAGIAhQDfAIQAswCGAIcAywBlATMBjAALAYsAKwDmACoApACIAK8AXADJAKkAYgFjAUYBjQCOAPMAFgAXALAALQHKAe8AAwAKAQIApACzAIcAfgB/ALQAGgErACwAuAB7AHwAqADDAMQAwwBjAMQAuADqAHsAfADpALgAEQASAL0A4QCDALIAagBrAKoA4QCCAIMAKgG3AF0BsQDeADkBtAClAH4AfwCAALQAkgCTAKcAwQD2AC8BsgCDAIQAigCvAIkAqgDLAMwAuwCbAJwAywEuAcwBpgC6AJsADwDwAO8ALQHwAL0AmgCbALoAnQC7AJwAEwHXAAwAmADrAJcAlADsAMAAmgC6AJkAogDuAKEAuwCeAO0AngCfAO0AuwCmAJsA7QC8ACwBJAHuANMA0wCiAAAAIgGnAMAAHQAeAN4AYAD4AF8AUgAWAVEA9ACRAJIAkACRAL8AvwCRAPQA7gCiANMA6wCZALoALgHxANsAlwDrAJYACgCuAAkAvwC+APIA7ACWAOsAlQCWAOwAkAC/APIA3gAcAB0AjwCQAPIAjgCPAL4AFADxABMATQBOABwBfAB9AOkA/wAzAcUA1wALAAwAYgD5AGEA5wBDASkBgQANAYAAYwBkAMQAZACoAMQAEgATAPEAZwBoAP8AyQBeAPcAOgA7AP4AcADRANAAagDMAGkAxQCoAGUA/wBmAGcAIwHRAKsASQBKAAYBqgDMAGoAWwBcAKkATwAdARwBWQBaAFgAkgCnAPQAyABbAKkA2gAmAbAAXQDJAFwALgHbAFwBUwBUABcBaABpAMsAbwDQAAMBDQAOAB4BYQDCAGAAVgDHAPsA+ABgAMIAAwFuAG8AJAHTAKwAYgDDAPkANQHNAAIBCwHZAIsAcwB0AM4AXgDJAF0AbgACAW0A5AAkACUAuwDtACwBcQByANEAcgCrANEAGwAcALEAdgASAXUAywBpAMwAqwBzAM4A7QCgAO4AywD/AGgAdAB1AM4AeQDoAHgACgEEANgAnwCgAO0A6AB3AHgAqgBrAM0A7gCgAKEAyABaAFsAWgDIAFgA3ADaABkAbQDNAGwAcADQAG8ApAFvAagAVgBXAMcAyABXAFgAIQF6AYMBIgFQAVUB+wBUAFUAUwAXAfoA3AAaAN0AsQDcAN0AHQE6AQgB2gDcACYBcQDRAHAAJgHZAVwBegC3AHkAOQA6AMoABAAKAQMA3AAZABoAAADSANMA8wA3AQsBAQACANIAmQDrAJgA0gAAAAEArADTANIAuAC3AOoABAAFANgAtwB6AOoAKwHrALoAowCuANgAfQClAOkABwAIAKMAKgHoALcAEgEpAc4AowAGAAcAdwDoAOcAowDYAAUApQC4AOkAowAIAAkACQCuAKMAAQEwADEAwADsACIBqQDHAMgADwAQAPAArgAKANcA9gDBAEAABgCjAAUAEAARAPAAyADHAFcA7ADrALkAPwBAAMEAFADbAPEA8AARAL0AAQE7Ac8AJAG8AO4ARwBIANUADAANABMBrgDXAAkB2wAUABUA2wAVAAwB9wBeAF8AnQCeALsAQABBAPYAGQDaABgAvQASAPEAbQACAc0AFgAMARUAGgAbAN0AcgBzAKsAsAAXANoAfQB+AKUACwDXAAoApAAlAXoBZQBmAMUA3QAbALEAigDZAK8AFwAYANoAIgDjACEA8wALAY0AEQEoACkAZABlAKgADgEeAB8AIwDjACIAAQHPADAAIAAhAOIAkAGpAX8B3wCyAIQAiwDZAIoAHgAOAd4AlADAAJMAawBsAM0AKAARAeUAKADlACcAewDqAHoA5AAlACYA4AANAYEAIwC1AOMApwAiAVUBsQAcAN4AQwHnACoBtQAkAOQAmgG1ACgBgQCCAOAAKgDmALYAtwDoAHkADwDvAA4ALwAbAS4AjgC+APMAUgD6ABYBGgEsAC0A2QAlAa8AMQAyAAEBIQGzAKQACgE2AdIAKQHQAasAXQFeAUQBAAEuABsBUQFTAUABIAE0ADUAIQGDAXEBRwDVAEYABgGtANUABwHWAEoAhgDfAIUADwEgAOIAIQHfALMAHQFRABYB3wAhAbIASgDWAAYBBwFKAEsASABJAAYB4ACCAOEAsgDgAOEA4gDjACcBSwBMAAcBBQHVAK0ADQE4AbQAJwHjALUAtgApACoANgD8ADUAvQAuAcsBIwAkALUApwCTAMAAOAD9ABgBNgA3ABgBxgGpADABHwEyADMA/QA4ADkAVgD7AFUAPQD1ABUB7ACUAJUAKwG6AKYAPAA9ABUBLwAwAM8AygD9ADkAPAHWAAcBxQAzAagAPgA/ABQBvADtAO4AQgAEAUEAPgAUAfUA9wAwAckABAFDANQA5wASAXYAPQA+APUA+gBSAFMAjwDyAL4AAAEaAS0ARABFAAUBRQBGANUA5QC2AHABJgAnABABRAAFAdQAEAEoAeQA1ABDAEQAEwENAB4BEAEnAOUAdgB3AOcAIAEZATQAPAGMAdYAIQDjAOIALQAuAAAB2ACuAAkBIgHsALkADwEfACAApwC/APQAwQDaAW0BygA6AP4AQwAEAUIABAE9AfYATwH6AMYAqQDJADABwgD3APgA9wBfAPgAwwDCAPkAwgBhAPkAxgHHAU8BHAE8AQcBxwDGAPsA+wDGABcBGAExAfwAAQEfATsBMQH9AMoAGAH8ADYAPAD+ADsA/gAVATIB/wDLADMBZgD/AMUAdwEpAUMBGgE0AeYAGQEfATMAMwA0ABkB0QFkASMBAgFkATUB0AACAQMBAgFuAAMBPQEEAdQAQQAEAfYA1QAFAUUArQDUAAUBBgHWAD4B1QBIAAYBTABNAAcBTgBPABwBHQFPAFAAMAH3AGIBCQFgAWEB2AAJATYBCgHYADYBAgAKAdIAjQALAYwANwHzAL4AFgCwAAwBsADbAAwBDQHgADgBtACAAA0BOQEOAWgB3gAOATkB4gAOAQ8BDgEfAA8BKAEQAeUA5AAmABABKQC2ABEBtgDlABEBKQESAecAzgB1ABIB7wDKAWAB1wATAQkBPwDBABQBwQD1ABQBMgEVAfUA/gA8ABUBOgEWAfoACAEcAR0B+wAXAVQAxgD6ABcBOAAYATcAMQEYAf0AbgE7ARkBIwHQANEANAEaAQABKwAaAeYALwDPABsBzwAAARsBHAEIATwBBwFNABwBUQAdAVAAOgEdARYBDgDvAB4B7wATAR4BOwEfARkBAQEyAB8BNQD8ACAB/AAZASABJQGkAK8AmAFoAScB6wArAbkALQHvAPAAzgApAasAMQG/AW4B0gA2AawAuQA/ASIBCwE3AdkA3ACxAGkBOQGGAWkBSQHZADcB5AAoAbUA4ABxAagBcAG2ALABpQC0ADgB6AAqAecAcgEAAc8AtwC4AF0BNAG2AOYAuwAsAaYAuQArAT8BQAG8ACQBpgAsAU0B8QAuAb0APwFTAVABsABcAdsAPwFQASIBPgFBAa0AqABvAcMA9wDCAGIBxgHHAKkA/gAyAcoANQGqAM0AwQBtAfUAywCqAGUBNQG4AWUB9QBtAbwB3gFyATsB1gF7AYEBAgHQAGQBuAFHAb0BEwFgAQkBrAA2AXQBawFsAb8A2QBJASUBsgBxAeAAgAGrAZ8BDgHiAGgBJQFJAXYBxgFPAcYABgE+Aa0AGQH8AG4BwQFXAboBOgFMAQgBOgFSAUwBQQHUAK0A9gA9AS8BPAEIAUwBQQE9AdQATQErAaYAQAEsAbwAYQE2AQkBKwFNAT8BTAGNAYwBPQFBAZQBaQEmAdwApwBrAb8AKgFdAV8BNAEAAXIBXgFdAbgA5QBwAacBywHMAdwBUwFOAVABwgBjAWIBagFBAT4BfAHQAXcBtQG8AbsBtAG3AbkBtQG7AbMBNwF1AUkBJgFpAdkBlwGZAZABdgF6ASUBSwGGAYUBggF5AX4BOgFPAVIBTAFSAY0BLAFAAU0BJAFRAUAByQHIAUUBfQFmAXgBTwGJAVIBOgH6AE8BUwE/AU0BzwFVAU4BJAGsAHQByAFRAUUBkQGTAUYB1gCMAT4BQAFTAU0BUQFOAVMBTgFRAcgBbAG+AL8ATgFVAVABVQFUAWsBagGOAZUBoQGjAaUBuQG6AcQB0QHQAXwBMwFlAd0B2gGPAaABWwHVAdYBRAFeAZIBZwGDAXoBlwGYAZkBwQHCAVcBQwEqAV8BJgFcAbAAXAFCAcwBXgG4AKUAXQFEAV8BOAGcAaUAkgGcAaoBXwGAAXsBewFzAXcB7wBgARMBYAFFAWEBRQFRAWEBdAFRASQBYwHCAMMAYgFGAccBbwFjAcMAigGTAZEBIwFkAdAAZAFHAbgBNQFlAaoAZQFIAd0BeAF1ATcBggFnAXkBZgF5AXUBhAGFAYgBJwFoAeIAaAFKAYYBOQFpAbEAaQFLAdkBjgFSAZMBagGPAZQBVQFrAacAawFUAWwBdQF4AWYBNwG+AGwB2gHBAC8BuwG8AVYBMQFuAfwAbgFXAdsBpAGoADMBYwFvAVgBsAG2ADQBcAFZAacBIQFxAbIAWgGdAagBOwFyAc8AcgFbAbEBQwF7AXcBwgHeAdsBNgFhAXQBUQF0AWEBeAE3AWwBeQF2AUkBeQFJAXUBegF2AWcBewFDAV8BdwFzAXwBVAHYAWwBfQFCAdcBeQFmAX4BZwF2AXkBZwF/AYMBegEhAaQAgAFfAUQBsQGBAa8B0wHVAcIBZAHRAUcBeAHYAX0BzwHOAc0BfQHXAWYBQgFcAdkBZwGCAYQBfwGHAZABkgGfAasBWQGuAa0BgAGvAXsBrwGBAXsBSwGFAX4BZwGEAX8BfwFaAYMBcQGDAVoBggGFAYQBhgGIAYUBfgGFAYIBaQGGAUsBaAGGATkBSgGHAYgBkAGHAZcBfwGEAYcBSgGIAYYBhAGIAYcBxwGJAU8BYwGRAUYBpQG7AZYBjgFqAY0BnAE4AZ0BpgGbAawBTAGMATwBagE+AYwBjgGNAVIBjAGNAWoBkwFSAYkBLwE9AZQBkwGVAY4BlQGWAY8BlwGHAUoBmQGeAZABYwFYAZEBoQGRAVgBnAGSAV4BkgGLAZ8BRgGTAYkBlQGTAYoBagGUAUEB2gGUAY8BlgGVAYoBagGVAY8BigGhAZYBWAGjAaEBmAFKAWgBSgGYAZcBJwGaAZgBpgGaAZsBmQGYAZoBngGdAakBtQCaAScBKAGbAZoBKAGnAZsBWQGsAacBpQCcAV4BqAGdATgBqQGdAVoBqgGdAZ4BpgGeAZkBqgGeAYsBrAGLAaYBWQGtAZ8BVgFtAdoBjwGWAaABkQGhAYoBogGjAaQBsgHFAbUBpQGWAaEBpAGjAVgBowGiAaUBbwGkAVgBpAEzAd0BpQGiAbMBuwGgAZYBngGmAYsBmgGmAZkBpwEoAeUArAFZAZ8B4ACoATgBWgGoAXEBfwGpAVoBngGpAZABkgGqAYsBnAGdAaoBgAFEAasBkgGrAUQBpwGsAZsBnwGLAawBsAFZAXABgAGfAa0BsQGuATQBrgGxAa8BgAGtAa8BrgGvAa0BNAGuAbABWQGwAa4BcgGxATQBgQGxAVsBtAGzAaIBtwG0AUgBogHdAbQBswGyAbUBuAG3AUgBsgGzAbQBxQHAAcMBvAG1ATIBwQG2Ab4BvwHAAcQBSAFlAbgBuQG3AbYBuAE1AWQBtgG3AbgBugG5AbYBtAG5AbIBtgG9Ab4BvwG6AVcBoAG7AVYBswG7AaUB9QC8ATIBVgG8AW0BvQFHAb4BtgG4Ab0B0gFHAdEB0wHCAdQBbgG/AVcBwAG/ATEBMQHKAMMBsgG5AcQBtgHBAboBwQG+AdQB0wHUAdIBcgHeAVsBxQEyAbUBMQHDAcABvwHEAboBsgHEAcABwAHFAbIBMgHFAcMBxwDGAcYAxwHGATABYgHHATABiQHHAUYByQFFAcoByQHNAc4BywHJAS0ByAHOAU4BygFFAWABLQHJAcoBvQDLAS0BXAHMAS4BQgF9AcwBfQHNAdwB3AHNAckBzQF9AdgByQHOAcgBzQHYAc8BVQHPAVQBTgHOAc8BqwDQASMBdwHQASkB0AHRASMB0gHRAXwB0gF8AdMBRwHSAb4BfAFzAdMB1QFbAd4BwQHUAcIB0gHUAb4B0wFzAdUB1gHVAXMBewHWAXMBWwHWAYEB2QHXAUIBfgFmAdcBbAHYAXgB2AFUAc8BSwF+AdkB2QF+AdcB2gEvAZQBVgHaAaABbgHbATsBVwHCAdsBywHcAckBfQHcAcwBtAHdAUgBpAHdAaIB2wHeATsB1QHeAcIB",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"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",t:"MQCPAo4CqAJyAFoDHAA+AxsAVQKvAlsD0gM8AzUAWwN3AHgAOgA7AEEDWAOZAJoAPQPSAzcAWQOrAuADrAKrAlkDOAA9AzcANQA8AzQAVAKsAlgDWgOuAkMEOwCVAkEDLgA7Ay0AswJeA0UETgH+Ai0DkwKSAisALwA7Ay4AVwbXBcYEMQAyAI8CXAOuAloDjgIwADEAigCLAF4DvwHfA1YDMACOAi8AjQI7Ay8AewQgBLICiwCMAGADKgArAJIClgI7ADwArwKuAlwDPwMYABkA1AYXBBsFPgCWAj0AwQFdA8ABmwJHA0IA3gKIAxwEQwBEAJwCRAVUA6kCQABBAEcDUwNEBRgEUgPdAxYERACZApwCsAJIBFUCQwCcAkIAUwP6AVQDmQJFAEYAlwJOApYCnAKZAk8CSADVA0UDPAA9AJYCLAPJA2kEVAINBqwC1QNKAEYDcgQkA/ADTgBIA9YDvgMJBAoEBAS3AxEDSwBGA0oAwQNmBIsESABFA0cAAQQeBCgDjwI8A9MF3QP9Af4BIARWA98DsQJXA0IEmQJHAEUDEgVvBeUEQgIkAHUC1QDWAC8DKACRAicAkgIoACkAkAPpAkkBWwJLBLsGQAMaAJQCbgPAAi0CkQKSAiEE0wM+AxwAKAS9AlgCFgIXAsoClAIaABsAGQAaAEADHwMeAHYCfwJGAjkEQgIhACIAHwEgARwDIgAjAEICJABCAiMAJwPFA5cEYwP3AfgBdgIeAB8AyAHJAc4CIQBCAiAAJQAmAB4DfwPgAVEEuAG5Ad4CHwAgAHYCKQAqAJICLQTiAmQCHgJxAx0C7QSRBGwC9gH3AbgCFwDUA0IDvQG+AaoC2QOgAkwDFQAWAJgCngIOAJ8CnwGgATgDQwMTABQAcgFzAXACSgNQAFEADwBQAp8CCQXPBtcETAMRABIAoQSVAiMEEACgAlACQAGiA/sCHgMnAJECngINAA4AdAEMA3MB2wNRAqMCTwOjAgwA+QKlAwQBTQRaAsQCCgCiAgkARgOaAtUDZQDPA2QABgBSAqQCMwA0AI8CUAOlAggA3AKjAIUDUQKiAgoA7ALuAuUAnwIOAA8AjARmA+QDRAMVAJgCUAMIAAkATgBPAEkDkgQtA/4C1gNMAE0AqwOJAqYBSANJA0EE+wOdA/QCpANfBPYCSgOdAkkDUwBUANcDxQD1A8QATQPYA1gA2AKAA2IC0AJeAvAB2AMVBFYAcgTABCQD1wNUABUE3gCXA+gCnQJsBLwECwCjAlECvAJoA30E2gNZAFoAUgP8Af0BRQRgA4UEWQDaA00DXgBfAM4DTAKPAtMFEgTOA18AZQQfBR0DbgIyBKsGYAASBF8AAwOsA6gB2gNOA6EC1wNKA1MATQNYAFkAbANLBMgCEgRhAM0DYwA2A80D6wHsAdQCoQJOA3oE5wMgAnID7wHwAV4CYwBkADYDzwNmADQDoAIQABEAEASFAjMDoAFKAooC0gDTAEcCZgBnADQDjgKPAkwCzwM2A2QAsQK1ApEANANoAIcCaQCIAmgAJAAlAB4D/wHDAv4B9QRnBH4CPgA/AJcCagBrAEgCdABcA3MACAClAgcAMAIxAlkCmgCbAK0C3gK5AYgDdQCvAlwDSAHpApIDqAJTAqcCKAOFAYYBwwF8A8IB2QKBA3EEzQNhAGIAjgGxA40BagCIAmkAUQNuAKcCeAJtAW4BJQO0AXsCQQLSAEcCbgBvAKcCagBIAogCdgCvAnUAoQDcAqAA+wFUA/oBwASfBHsCgwIvA1kEWgNyAHMA9gL4Av4AqAJvAHAAWwN2AHcAWwOwAlUCpAIFAAYApgLcBGsAUASyAnwDMwMEAMwDhAI/AjADEQUQBa8CWwOvAnYA4wNkA3sAugJ9AH4AaACIAocCLQSJBH8E4wN9ALkCkwI7AyIEUQNsAG0ArwBFAkACfgB/ALoCLwCOAo0CxAMmA4MB4AOUAJUA2ACVA9cAsQKRAJIAHAMeAR8BsQJWArUCbgEiA3gCmACsApcAAwbLAhoEWQOXAKwCRgBHAJkCEASkAlIClQCWAFkDlADgA1cDEQVVAkgETAKNAo4CmQBYA5gAZAN6AHsARAGZA0MBgQC2AoAAXwOIAF4DugHxA4gDtgJXAroCkAC1Ao8A6gHrAWACvgI6AjsCyAIpAioCtQKOAI8AvgFWA6oCtQKQAJEATAEuA0sBBgOtA28CfwC2AroCWAOsApgA9AHMAl0CEQJ0AxACtwJhA4QAVAJYA60CSQNPAFAAPQE+AaMDqQIWBNMGMQM6BL4CywDGAw0EvQI4AjkCZgLoAloEvQI5AlgCLgTuAmcCMwOFAgMAWgNDBKgC6wPHAXgDTASHBMECygMxAz0CPgLKAz0CPwKEAj4C8ATbAmICXATMBmgCOwI8Ar4CSQTCAmcDbwIJAwoDMALBAi8CVQFWAQ0DWQLBAjACmgHQAwIENgI3AmgDCAH8AwcBqAOJAYoBtANVAQ0D5QNnAzQC5QM0AjUCNgK8AjUCMQQEA24CAAGkA/8AMgIzAsICvQJoAzgCWgG2A1kBAgAyAwEASQDVA0gApQJSAgcAAgCFAjIDawBsAFEDAgIDAnADagMLAmsD/QHdA1IDkwCUAFcDUgOpAvwBgQCCALYCpgJrAFED+wH8AakC/wEAAm8DGAS4AmMDfQC6ArkCQQBCAEcDwgJZAjECSQNQAEoDCQIKAmoDIQSSAk0CZgO7AgUCZQLlAlcEWgIBAsQC8gOKA7IABwLkAwYCBAK7AmUDOwSHAlIFwAMdAwsEwQW/Bb4FaQMZBAkClwBZA5YAkgCTALECPwIAADADwwL/AW8DCwJqAwoCKAJbAicCIwN5At4EJgJzAyUCnwQ4BIMExwInAlsCNgQhA3gCwAIsAi0C2AVzAjQENQQeA5ECuwOABBkDwAJtAywCbQMrAiwC5gMdAnED1QZdBRoDwQNlAWYByAIoAikCywMPBHkExwImAicCewaVBjoEcwMmAscCJAJzAyMCeQSEAjADAQDLAwAAcgMiAsYCcgMgAiECcQMeAucDaAA0A2cAMwPMAxAEIgIjAsYCzAMEAAUAHwLnAx4CMgMPBMsDLQIuAm4DywMBADIDMAT4AmoCEwLJAhICAgOyAaoDEwIUAskCkQT/AmwCyQIRAhICbAMqAisCDgIPAugDwQJuAy8CEQLJAnQD0wHUAdgCjAO8AL0AewPxAfIBEAJ0A+kDdQMXAhgC5gDnAOwCvgPDBGQE5gMcAh0CxAODAYQBWwIoAsgCcAEiA28B3QXKAnUDCwNVBTcEygIUAhUCdQMYAuoDFgLKAhUCXwFgAREDugMPARABtQMNA1YBGgJ2A+oDFAJcAskCowP+Az0BAAOJAagDvwJqA2sDCwIMAmsDxwN7AXwBJQSnAlMC+wWfAlAC+QH6AVMDqQJUA/sBPwBAAJcCYwO4AvcB+wSoBEYEdQIkAB4DYgOFAIYAywN5BDADfAKvALAAgQJ8AX0BiACJAF4DYgO3AoQAiQKlAaYBhQBiA4QAlwKWAj4AYQNGBLYCMgEzAXMCdwNPBMwCqwGsAW4C8wH0AV0CzAL1AXcDIAPBA2cBMwalAtwD8wHNAvIBQgCcApsC0gIbBJsEegPPAu4BSwKLAowCewPQAvEBsgCzAPIDzQLzAV0CLAN9AX4BzgJ4A8gBgQXbBhIHjQDhA4wABgAHAFICXwNeA7MCMwCPAjIAYAOMAOEDDwAQAFACIwSWAk4C3wO/AcABAwAEADMDVgMXBKoCsgJdA8EBQgOYAhYARwNABJcCpgRCBKcEVQO8Ad4DjgC0AuEDJAO1AbYBhAQYB4cAQQJHAgYGygHLAXkDggR2AnUCxQHSAl8CsAGxAW0ChwCIAF8D5QKPA8EAXwLEAcUB0QLEAV8CRAHwApkDOQE6AXICwwHEAdECyAF4A8cBOQMwARcDTgPaA1sAXgOJAIoAgwBhA4IAzAHNAe4DjgC1ArQC2wKEA88BdwP1AfYB6gF9A+kB1ALtAc8C7QHUAuwBLATgAmMCfwPdAd4BRAFFAfAC6AHTAtcC5gFhAuUB3QDeAOgC0wLoAekBLwT0Ap0D6QF9A9MCUQMlBKYC2QX6AncE5AFJAuMBFwMxARgD4gHjAUkC4QHiAUkCMgQFAwEDIgM3BHgC5QHWAuQBUQTWAmECSQLWAlEE/QIABGwCAQSHAacD7QN/A9UC8AO3AYcD3gHfAX8DiwI9BOkE7QHuAc8CogCjANwCKwTXAtMC0QHSAdgC8gD7A/EAgQPZAtYBuwD0A7oA3AHdAe0DsQKTAFcD6wHUAmACvgI8AjED0AHRAYMD0AHbAs8BJgS1AlYCcwPGAiMCzgGEA80B0gHTAdgCUgR5A4IDDwMQA3EC7APbAX4DPgOUAhsAfgPbAdwBgAQUA8cEfgPcAe0DogNAAUEB1gHZAoAD1gHXAYED1AHVAYADrgEFA60BBAMxBAMDJQOzAbQB1wHYAYEDYgKDA9gCCwNwAlUFnwNdBPMCggPMAe4D7gHvAXoDqgODBAIDiQaeBmIGogJRAm4ErQJYA5oAyAD2A44DvAG9Ad4DkwPWANcAnwDgAp4AfAKxAIoDoADgAp8AaALTBAgFmQTyBPACoADcAuAC3AKhAKIALQR/BOECYQLXAisEhgOmAKcAXwLSApsE3AJjAuACswSXA+0CnACdAIkD7ALnAJoDpADvA4UD7wOmAIYDXQKrBFUGwwOoAKkAZgMFAgYCiATEAnADIwPDA6kAxQMnA4ABqwTMAk8EnQCeAIkDwwHRAnwDsgCKA7EAcwBcA1oDZALiAuMCSQTjBlkCGgRxA6oEpACFA6MAugD0A4sDqgAjA6kA5wK+AL8ABQEGAfkC5wKMA74AlgMuBO0C4wK5AIsDLwT1AmkC5QLBAMIAAwSzA3YBjQPEAPUDwgR2BPgG+QJeBGsCjwPlAmUCAgTQA3YEvwCPA+cCiAGJAQADjQPDAMQAjwO/AMAAjgP1A8YAxgDHAI4DjAP0A7wA6QD6A+gA7APaAdsBDQTKAMsApQDvA6QAzADGA8sAQQUYBBQGBAJlAwMCjQPlAsMAKgTUAs8C5gL1A44DVgTkAowDuQC6AIsD8ADxAJ4DwgDDAOUCrQOTAZQBzQAOBMwAwgMjA6oAOwMsAC0AwgOsAHoCEgVZBG8FSAKHAogCegKtAEQCIgNwAQsDRQJ8AvMDrQEFA6wBMwE0ARkDfAKwALEArwBAAq4ArwB8AkUCRAKtAK4AvARYBkEErgBAAkQClAI+AxME8QO8AVUDzwM0A4YCrQRjAlMELASvBN8CDAN1AbMDsQGyAQIDrACtAHoC6ALcAN0AtwG4AYcDtAG1AXsCgwPbAtAB3gKHA7gBbQF4AkMCewK1ASQD8wL1AvcAsQECA20CqgCrAMIDtQC2AOICpAROAkAEggGDASYDtAC1AOICtwDiArYAkgKTAk0CxQOAAYEBgQGCAX0CcQSUBNkC1AIqBGACfgHJAywDhARfA0QEfwI5BCkDLAOBAn0BowJPA9sD0gLFAcYBOQI6AlgCggEmA30CxAIBAgICJgPEA2cEzAL0AfUBhQF+AoQBgAC2An8ARgJ/AtAAbgOHBMACxwMqA3sBgAJ5AXoBsAJ4AHkAgAJ6ASoDgAEnA38BAAIBAloCWQUeBPQEzgB/AikDtADhAvIDDgTGA8wA4wK3ALgABAIFArsCngDfAokDlAPcAOgC4AD5A98A2gCUA+sCewN+BNAClAPoAmYC1QHWAYAD4wDuApYDdgGzA3UBlwPeAN8A+wD4AvcC/gJPAf8C4QDiAJYDlwPfAPkDkgGTAQYDRgGRA/gD5ADuAuMAfwLPANAATwMMAA0AQgMWABcASgNRAFIAcQByAKgC0QBGAtAA6wLZANoAawMMAg0C2wCUA9oAmwCcAK0CwQHCAbIC0wCDAkcC2QDrApUDgwCEAGEDyAIqAmwD1wCVA5MD+QPhAJYDngDgAt8C7ALlAOYAuwM0ATUB7gLsAmcCNwQiAwsDJwAeAyYA6AD6A5oD6wDyApwDxwNoBCoDmwPsAO0AUAOiAm4ECQCiAlAD8gLrAOwAbgBRA20A6gCcA+kAfwTMBfQG6ACaA+cA7wLuAO8ADQCeAk8DmwPvAmgCXABdAE4DXgDOAxEE+wOeA/EA8wD0AJ0DegTOBaEC9QD2APUCEwBMAxIAWwZcBgoH9QKdA/UATANDAzEG8wCdA/sDFQTYA0sD8gLsAJsD2wNPA54C5ADlAO4ClgQPA3EC9wD1AvYANgPqBGoEfARtBYEEKgN6AXsBLQNNAU4BTAFNAYICRgLRAEECkANKAfcDSQFKAZADqAJwAHEAkAOKBOkCCgALAFECFAAVAEQDkgNHAUgB1QAvA9QAKACSApECLwODAtQA4AHhAUkCUAH/Ak8BKQFLAowCUAFRAWwCkAI+BE4FUAFsAv8CDACjAgsA1gLlAWECLQEuAYsCEAYiBTUFRgFHAZEDRQCZAkQA+ANFAUYBLgNMAYICTgFPAf4CaQF3AmgB6QJIAUkBQQLRANIA9wD4APMCVQAVBFQA9QLzAmkCTgBJA0gDUgBTAEoDnwP7APcC/AD9APgC1gNrBEYD+gCfA/kAlwJAAEcDRwObAkAE+AL9AP4A+AWDBoQG+wD8APgCQQRJA50C/gD/APYCQgFDAZgD+AL2AmoCugQjBdcGHQT7AqIDAQECAfwCIABCAnYCpQP8AgIBmQJFAz8EBAEFAfkCQwMUAEQDmAJDA0QDpAMAAQEBmgJrBM0GAwGlAwIBSwBMAEYDhgMMBN0CTQBOANYDXQTBBmkC7wLwAJ4D/QOiA0EB2ANWAFcAzwB/As4AMwQUAxUD/QJRAVIBcgXXBM4EfgKFASgDLgE5A4sCqQOvAbABAQOvAakDOwCWApUCTgNbAFwABQNuAqwBjwEJA44BBQOuAQEDsQOOAQkDJwS6AlcCAQOuAa8BfADjA3sAqgOyAbMBYgZgBmEG1wJhAuYBBAOqAasBzwGEA84BqQEDA6gBqQGqAQQDGgTLAnYDXgOLAGADCgOQAQYD0AOdATcDkQEGA5ABWwLGAscCXgIpBNUFMQM8Aj0CbgIEA6sBjwGQAQoDkgEGA5EB+QSnBKsCiQNUBK0CKQMOBM4AHgScBCgDAgTCBAcDCAOMAY0BQgJ1AnYCsAOLAYwBYwG4A2IB7wKbA+4AAgADAIUCcwEMA3ACDgO1A1gBegJ5AsIDKwN3AXgBTQEtA4ICAAOnA4gBPQOQAtIDJASbApwCPQNBAz4EFgSpAlIDBAQRA2ABCwNxAbIDeQB6ALACwgIzAmcDsgNxAXIBQwJ4AiEDbgFvASIDYAIFBlAFdgMaAhsCQwJsAW0BsAJ6AGQDcQELA3ABTAOgAhEAdQEMA3QBjAEIA7ADiAGnA4cB6AHXAucB9AOMA+QCoQGiAUoC+gD7AJ8DpAFKAqMBpQGJAqQB2QCVA9gA7wDwAO8CrQMGA5MBogGjAUoCqAGsA6cBrgOXAa8DcQIRA7cD+AD5APMClwGYAa8DnwE4A54BLQOSBIICNwEVAxQDSgKkAYkCIAN3AiEDiQKKAkoCSgKgAaEBcwIXAxgDmwGcAdAD0AOcAZ0BAgR2BMIEngE4A50BMwQVA3ICFQEWAbwDVgFXAbUDOAOgAYoCBwOuA68DNQR1Ah4DswMWBWEEDwETAwYELARjAq0EYgKAA5QE8AaPBMcFuAC5AOMCQwJrAWwBlwGuA5YBSQLkAdYCEQMQA14BawFDAmoBEQNeAV8BtADiAuECcQIQAxEDuQG6AYgDZwF3AiADBARgAWEBMAT3AvgCAAOoA2AEagFDAmkBqQNRBQEDqQEEAwMDQwJ3AmkBPAE9Af4DLwOTA1kEBAS4AxIDIQN3AkMCwQNmAWcBoQMJAQoBpgMABP0CpAMBAfwCaAF3AmcBWgEPA7YD0gTrAmYCHwSNBPYDlQGWAa4DbwIKAwYD6wCcA+oAdgF3AQMEOwEWAzoBtgSeA/QCDAOzA2EEHgAfAx0AiwQSA7gDyAMrA3gBWAFZAbYDMQIyAsICUwGmA1IBBARiAbgD8QHQAvABcgKOBMsE4wLiArcA+AHiA2MDtANUAVUBbAJRAf0CRAJ5AnoC2QNQAqACEAMPA1sBtQImBLQCXAFdARADpQJQA9wDWwFcARADOgK+AlgCaAS6BCoDmAJCAxQENgDSAzUAFQM3ATgBFAM2ATcBOAE5ARUDpgGnAasDWgFbAQ8DTAMTAEMDFQM5AXIC/QJSAaYD/gN0BI4EpwJvAKgC/wM+AT8BsAJbA3gAowM+Af8DFALKAlwC/AOgAwcBawKlA/kCCQGhA/wDBgEHAaADQgPUAxQE1AMXABgAbAWOBUgFQAH7Aj8B1wLmAecBoAP5AgYBBwQQAREBCwEMAQUEyQN+AX8BEwG9AxIBPgPTAxMEFgM7ATwBQQOVAj4EcgI6ARYDuQMNAQYEDgEGBA0BSQVAA5QClQKWAiMEPwMZAEADDQG5AwwBoQP6AvwDTgULBd0EPQM5AEEDkwIrACwAyAN4AXkBEwEUAQgELQGLAksCGQLqAxgCLQFLAiwBeQPJAcoBOQMuAS8B6wMbBNICFwEYAQkEdQBcA3QAaAO8AjYCJwRXAqgEMgEYAzEBIAG/AxwDcwIYAzIBZwMzAjQCyQF5A84CMAExARcD+QOWA+0CLAFLAisBXgEQA10BSwIqASsBKgFLAikBCQOPAQoDXAXDBAMFKQGMAigBJwEoAYwCJwGMAjoDVwTwBmUChgPdAu8DJwE6A9EDIgELBCEB0QMmAScBIQM2BCADNQE2AbsDvgG/AVYDIgQ7A40CCgQZARoBjAKLAjoDGwMKBBsBiwI5Az0EGAEKBAkEQQM5ADoAcwIzARkDCAS8AxoDFQG8AxQBjwI0ADwDkAJOBTwDOAA5AD0DNgEUA7sDIAEhAb8DLAA7A5MCEgTNAzUDvwMhAQsEEQRdAF4ACwQjAcADdAXcA9QE0QMlASYBMAE5Ay8BHAEdARsDHgEcAx0BGwMdAXQCPAQ4A4oCAgSvA5kBnQE4AzcDHQEcA3QCGwEcARsDOAM8BDcDPQQ5AxcDEwMPAboDCAS9AxMBOwTqBIYC0wMcAB0A5wNyA8UCgwLTANQAwAMjASQBogRPAj8EJAScAk8CJQRRA6cCOwQ0A4cCtAImBIUEXgNgA0UEtwLwBWEDtgKCAGEDhgCHAGIDhASHAF8D4gP4AfkBYwPiAxgEqQS5AicEsAJkA0gEjAQ3Bm8EAgJwA8QCBwIZBOQDZgMGAuQDSQRnA9kEwgJJBFkCOAJoAzcCfQS9AigEkwR0A8kCfQTWBLwCSgRqA78CCQJqA2kDDQIOAmsDDwIQAukDBAZLBGwDWwLIAksEwAJsA20DbAMrAm0DLwJuAy4CTATBAlkCAAJaAm8DvQVvA1oCAwJlA3ADxAKIBE0ExQJOBLsG6gN2A8sCIgJyAyECTgRyA8YCcwMkAiUCxwLGAnMDkwTJAlwCawMOAugD7wTdBcsCygIXAnUD5gMbAhwCdgPmAxoE9gG4AncDTwR3A7gCGwR4A84CxwHrA8YBggPLAcwBeQPLAYID7wFeAnoDXgLPAnoD8gHNAnsDfgQpBF4CfAPRAqwEsgLCAXwD6gFgAn0DYALTAn0DYQK9BlEEgQPsA3EE3wHgAX8D4AFJAlEEgAPZApQE2ALUAYAD2AHZAYEDgQPZAewD8ARmBtsCGwRDBWkF2AKDA9EBYgLbAoMD2wLaAoQDzQGEA9oCDATvBt0C3AKFA1MEwwOnAKgAhgPDAwwEcgSHA94CtwHwA7YB8QO6AbsBiAPxAxwEiQPfAlQErQKcAIkDLQThAuICfAKKA/MDVQSJBGQC4wKLA1UEvgCMA70AVgSMA+cC5gKOA3ME5QKNA1cExwDIAI4D9gPIAMkAjwPAAMEAZQLnAo8D9wNKAUsB9wOKBJAD3gXpAt8FWwS0BGcC3gWSA+kCkQNHAZIDkwPqAlkELwPWAJMDlAPbANwAZgLrApQD6wLqApUDkwOVA+oC4wCWA+IALgSWA+4CvgbtAi4E6AKXA1oE3waZA5UEuARqAl8EmQPwAvIEmANDAZkDxgbIBskG7AKaA1sEmwPtAO4AaALyApsD8gLxApwDnAPxAvoD9QCdA/QALwSdA/UC9AIvBLYE7wKeA1wEnwP3Al0E8wL5AJ8D/AJUBV8E+QKgA14ECwEFBAoBBQQMAbkD/QNBAUIBogP9Ax0EPAUSBhMGoQN3BPoCpAP8Al8E/wCkA/YCpQMDAQQBawL8AqUDtANTAVQBtAN1BKYDHgSnAwADhwEBBIYBsAOKAYsBqAOwA2AEsAFtAqkDUQWpA20CswElA6oDJQOfBIMEMQT3BAMDiQKrA6AEAwOrA6wDqwOnAawDrgOUAZUBBwPCBDEFBwOtA64DlAGuA60DmAGZAa8DAgSZAZoBYASwAwgDigGwA6gDCQMIA7EDCAONAbEDcgFwArIDcAILA7IDmAQrA8gDDANhBHACtAMNA3UEUwG0A6YDWAG1A1cBYgS1Aw4DDwMOA7YDWAG2Aw4DlgS3A80EcQK3A5YEYwFkAbgDZAHBA4sEIAZnBSAFBQR3BKEDBwQSAb0DEQESAQcEgAS7AxQDNAG7AxkDFwEJBBYBGQEKBBgBGQM0BHMCBwRjBLoDeAQbA3QCCQRkBLwDAwV0Ah8FdAIcA78D0QMkASUBwAPRA2UEIANmBMEDZAFlAcEDwgOrAKwAeQIjA8IDDATDAyMDpwDDA4YDhAF+AsQDZwTEA34CgQF9AsUDlwTFA30C9gMNBB8EyQDKAA0EfAGBAscDaATHA4ECeQGAAsgDmATIA4ACfwEnA8kDaQTJAycDPgKEAsoDhAIxA8oDDwQyA4UCMAMAAMsDBQCkAswDEATMA6QCYwDNA2IAagTNAzYDagQ1A80DEQR6BE4DzwNlAGYAhgI2A88DAgQHA68DmgGbAdADZQTRAzoDJAHRA8AD0gM2ADcAkAI8A9IDHQAfA9MDEwTTAx8DGAA/A9QDFATUAz8D1QNJAEoAmgJFA9UD1gNIA2sERgNMANYDSwNtBJkGSgPXA2wEWADYA1cAbQTYA00DFASOBWwFSANBBLsE2gNaAFsAoQJNA9oDWwaRBR0FbQRLA9gDbgTcA1ADagSiBjUD/gHDAt0DFgTdA8MCvQGqAt4DRwXeA6oCwAFdA98DIATfA10DWQPgA5UAqwJXA+ADjgDhA40AtAJgA+ED+QFTA+IDGATiA1MDfQDjA3wAuQJkA+MDGQQHAggCGQSMBOQDNQK8AuUDvAJnA+UDGgTmA3EDGwLmA3YD5wMfAiACxQJxA+cD7gToA3QDawPoA3AEdAPoA+kD6AMPAukD6gMZAhoCywJ1A+oDGwTrA3gD0gLGAesDfgNxBOwD2QHaAewDfwPtA90B1QJ+A+0DzQHaAu4D2gKCA+4D7wOlAKYA3QKFA+8DcgTwA4cDJAO2AfADvAHxA7sBHATxA1UDtADyA7MA4QKKA/IDfwSKA+ECuQQmA2cE9AO7ALwA5AKLA/QD9QPFAMYA5gKNA/UDKQOdBMYDjgP2A3MESwEuA/cDigRYBOkCmQT4A5ED8AJFAfgD+QPgAOEA7QKXA/kDnAP6A+kA8QKaA/oD+wPyAPMA9AKeA/sD/AMIAQkB+gKgA/wDQgGYA/0DmAPeBv0D/gOjA3QEFgM8Af4DPwH7Av8DggX/A/sCOQXtBAAEFwUWBbMDHgQBBKcDKAOGAQEENwN2BNADwQQ3AzwEdwErAwMEKwOzAwMEBARhAWIBEgO3AwQEBQS5A3cECgEFBKEDDwEGBA4BEwO5AwYEYwQHBL0DEAEHBLoDvAMIBBQBGgO9AwgEZAQJBL4DFgEJBLwDGwEKBBoBeAQKBBsDCwQiASMBHQO/AwsEcgVPBUQCrwRUBN8CHwQNBMYDyQANBPYDzgAOBM0AKQPGAw4EhQIQBLwFDwSjBrwGdAWWBTMGOwSGAjQDEQTOA3oETgNdABEEEgRgAGEANQPOAxIEJQaCBIEEIgRNApMCjQLUBSIElwJABE4CFQRVAFYASwPXAxUEFgS9BZ4EUwJDBKcGsgJQBBcHVgJCBKYEVANEBVMDJwS5AroCCQIZBAgCjARvBGYDqgRxA8UCwAKHBNgEUgTOAnkDXgLQAn4EVASvBBwFLATfAuACXQT3ArcEXgQuBmsCmAakBmAEbQICA4MEnQQpAzkEjQRzBPYDsgIgBF0DVgMgBBcEfARNAiIEfASBBCEE3QTUBdMFTQJ8BCEEmwIkBKUEkAI9Az4ETwKZAj8EmAIUBGwFqAJDBFMCFgTDAr0FVgKxAkIEpgTaBiYEtgJGBFcCZAOpBEgEWAK+AjoEbwS7AmYDzQLGBH4EUgRDBc4C1QUNBV4CJwXgBAUG0wJgAlAF6wRxBH4DUwRjAtwCVAKtAlQEVQRkAuMCigN/BPMD7AJbBGcCvgazBO0CXQRpAvMCXARoAu8C9gJfBGoCmQPfBpgDBQMyBG4CHgUxBQ4GbQKtBlEF7gV9BgIFjgRyAhYDYwQTA7oDgATHBDQEZAQaA7wDkQIhBIEEdgKCBB8DeAI3BDYEIAM2BGYECAZVBXACYgQNA7UDJQN7Ap8EAAOkBh4EQQIGBswEjwTxBscFhAJ5BLwGiARlA9AFhwJIAlIF4gSMBo0GoASKAokCPASKAqAE2AUOBXMCwANlBB0DoQQ+BJUC+ARPBm0GowRFA5oCJARPAqIEpQQkBKIEpARsBiMESgNsBJ0CmgJGA2sEpwRXA6sCYQWBBacErwIQBa4C9gSeBokGrARQBHwDXwOzAkQEYAO0AoUEswJFBIYEtwJHBPAFVwJGBKgEtwJiA0cEhwBHBGIDZAO5AqkEJwSoBOgGvALWBGcDSgRpA2oDvwJrA3AEZwPWBNkEwALQBGwDTgTFAnIDkwXZBHEFdgVwBHUFiARwA2UDhALVBDEDWwJOBMYCuwaqBMUCQQW4AhgEzAKrBF0CrATRAl8CewQXBCAEvQZhAisE1QJ/A1EEggPaAmYGKgTPAg0FrgSFA90CDAZTBK4ELAStBAsGVQNHBRwE5AKxBIsDVgSxBOQCsgTnAmUCiQRVBLEEjwSNA+YCcAYsA2kELgPJBIoEWgSzBNIF6wLSBEsFWASKBMkEWgSXA7MEWgTSBWYCtQSaA/ECZwK0BC4EngO2BFwEtgTMBlwEMAS3BPcCMAS4BLcEoAP6AtkFLgYtBucEawLnBFQFtwS4BFoGHgUyBQkDAQNRBTIEFwUrA5gEpgN1BAAElgQOAw8DEQY4BWIE1QYaA2QEywQEBTMEvgMKBHgE1QbDBFwFOgPpBGUEFwMOBT0ENwRVBRUFlgRiBA4DfgIoA5wEzAV/BMkFPQa2BWgERgJBAswEJwOXBBkH5gJzBI8EhgLqBDYDzgPcBXoEuwRrBEgD+QY/BKMEvQTXA0sD+wXbA54CTQOhAs4FbATXA4IG2wO/BFEChgaZBr4EaQPKBIwETAZ6BncG7gR0A5ME7gRwBOgD6wR+A9UCKwTTAlAFiwVrBRwE3gQMBCMDxgOdBB8EjQTkBnME/wOCBaMDmgVdBQ8FYgQ4BQ0DKwU4BV4GoATtBTwE+AZ2BMEEaAUgBh4G5gReBKADHwV0Ar8DvgN4BMMEhQK8BQ8EvAbVBIQCNQPsBNwFbgS/BNQEhgREBLMCRQSFBIYE0wXUBUwCgQQ1BJECvQJ9BGgDKATFBNYEewPNAn4ExgTNAl0CiQQtBGQCQwYABUQGxwQUAzMEGQOABDQEIwZKBW0FJQYfA4IEdQI1BIIEgQSCBDUEJQODBKoDbQKDBDgENgXQBiQFKQR+BMYEJgRWAqYE+gQbBTsFOwUcBoAFNgXRBtAGwQKHBG4DTATYBIcEuwLQBWUDiATQBcgEVQSLA7EEygXFBcYF9wMuA4oEyQQuA4ICiwS4A2QB+gUVBRQFGQRpA4wEygRpA0oEfwWdBDkEjwRXBI0D/gOOBBYDjgR0BMsEngWdBH8FxAVBBsoFgwISBUcCkQT+Av8C7QRsAgAEBQcPBl8GiAb+ApEEEgUpBQYG3QVcAsoC4wbbBEwElARYBfAEYgKUBPAE8AL4A5kEXQTCBsEGtwMSA80ENwQVBTYEuQR9AiYDxQXIBbEEugSAAioDYgWRBO0E3gWRA5IDtQQQB1sEFgSeBNIGEAWKBq4CmwSIBYkFoAVQBKwEYASXBpgGfgKcBPUEOQSdBX8FjQQfBJ0EwwJvA70F4AXjBeIFewIkA8AEpwWoBcAE9wSrAwMDwQR2BDcDIwROAqQEzwQUBD8DRQOjBD8EQwOYAo8FzQa7BAEF+wb6BgEFmwKlBEAEQAT4BKQE+gb5BqMEQASlBPgEVwOnBEIEgAX6BDsFqwKsAvkE+QQwBWEF8AVGBGEDrAVRBmMG+wRRBqgE5AQRBZgFBAZsA9AEXALdBZMEQQVSBk8EhAREBCQFmwSgBV8CHQaGBBsGhQOuBFMEHARrBd4C7wbeBLUFLwX9BBwFugVyBi8FuwUMBq4ERwVVA94DLgXUBhsFsgRWBOcCyAV/BIkE8gbxBp4FVgSyBMMFvgYuBA8H6gLrAksFWwSaA7UE3gXOBpEDaAIIBfICvwbqBg8HwQYvBGkC8gIIBfECMARqArgEwAYvBMEGXwRUBRMFhgXgBhQHuQRnBCoGfQK5BEMGRgIQBjkEgAK6BNcGQQSdArwEAQX6Bs0GvQSCBtcD2QMxBgAGTQO+BG0EnwL7BZ4C1ATcA24EvwRuBFECMgaRBb8E9QaaBs8FTwXeBHkClAXlBqcFoASrA/cECQNvAh4FPATtBcEEHgVvAjEFAwV4BHQCKAXpBD0ESAJrANwEUgVTBfYGlAaVBnkGNwaMBMoEqwRPBIEG8gUYBzcFcgLLBDMEBAUhBV8FegYxA9UETQSIBMgEkgRdBoICBwZdBpIEcAR2Bb8CswU5BqYFPwUgBTMFxwQzBAQFzASQBCIFIgUQBswEEgOLBM0E+gWLBGYE1wRyBUAC1wRAAkUCSQU/A0ADPwNJBc8ETATbBNgECgUmBdsEiQWgBZsEGwRpBYgFvgalBbMEJwYHBuUEtgQvBMAGlQSZA/IEcAXUBL8EogaLBuwECAcEB0oG6gVGBkgGKATWBH0ExQTZBNYERQLzA/QG1wRFAgkFSQSTBeMGwALYBNAEpgVNBXEFxQRxBdkEdQVwBO4E2ATbBNAE2gQKBdsEAwYmBQEGnwbgBaYC6AXcBOIFCwU+BKEEDAUjBiIEeQJEAk8F5QaqBXMFoQUGBWkFZQZmBvAEJwUFBg0FGgZxBOsErAamBuEEAgWWBjIFSAJTBVIFvAWPBqMGXwU0BMcEeAQDBcMEEAURBeQEmgREBdMGWQTqAksFKQWQBAYGQAUgBj8FgwWHBWYFhwUvBjAGEwVaBl8EFgUqBQgGFAWWBM0EiwLpBDoDPQQOBSgFVgVzBpYFpQIzBlICvQbVAlEEaAbgBGcGdAaLBqIGoAZ0BZUFKwUABHUEewXxBBcFkwQCBlsFSgR2BcoEAQbvBAMG0ATbBCYFcQQaBpQE4AQnBRkGfAVjBXsFAAQrBTkFmQTOBhoFtgTABsQGpQWyBbEFyAbGBhkFrQaxBqwGswYlBbQGnARZBfUE1wTPBs4EngS9Bb8F3ASmAuAFfAbuBfcE7gX4Bu0FTgaiBO8FzwSuBY4FMAUNBlQEHAUwBVQEFwR7BBsFewSyAhcH+wTwBfEFuAJBBU8EJAU3BRgH/AT3BVUGCwYcBa8ERwUuBRMHDwcQB78GsgVqBrEFuARfBFoGxQYsBRkFdwX1BCgGfwTIBckFuwRBBFgG/AX+BQAGMgQOB6sGMgUIAwkDHwW/Ax0DXAUPBdUGMwUEBcsEPQUhBQQFPgUFBSIFaAQjBboEzgJDBRsEVgY3BfYFnwXRBIkFUwY1BqMFywbTBMkGtQTxAggFdwVnBPUEKAZZBfQE4wYDB9oEAgbvBAEGpAW3BTYGpAWuBa8FpAWvBbcFtwULBTYGXgINBc8CDQXfBCcFcwIOBRcDDgXjBCgFXwVgBTQEXQW9AxoDEQWvAlUCEAXkBIoGqQReBUgEXgURBUgEWQQSBYMCEgXlBCkFLQaHBYQFhAWFBYYFzQSLBPoFCgboBCoFFAUVBegEZgQ2BBUFFwWzAysDFgXxBCoFPgV+BQUFFgUXBfEEOAUrBXUEKgXoBAgGlQTyBCwFGgXyBJkE/gTqBukGLAUaBRkFewQXBzsF+gQSBxsFrwQsBAsGMAUcBf0EAQW7BFgGXAaFBoYGbwKtAzEFHgUCBTIFKAVlBOkEqwV4BVwFywQSBj8FHwa5AxMDBAUzBT0FmwXjBGAFkAQPBj4FIgUFBTUFnQVkBX8FfgU+BTQFJAVEBDYFBwUBByQFAAUqBisGsAa1BrQGAQYmBQoFBAYmBQMGQwVSBGoFggNCBSEGKAXjBHgFKAWXBWUE5QQHBikFYgVfBogGCQYqBfEE6AQKBhQFdQQNAzgFKwUYBTkFGgUsBfIEwAb/BMMG0QTQBtEGhQTaBhsGYQWnBPkELgUSB90G3gRPBbQF3gJrBY0F/QTdBtwGMAX5BA0GBwMxBa0DDgYxBcIEfAZ9Bu4FYAQIAzIFEgbLBHQEMwUgBT0FkAQpBQ8GNAZ9BZwFIwWtBQUFtgWdBa0FHQZEBIYE0QZQBKAFnwUHBdAGRwTyBfEFEQZiBJYEEQYKBl4GCQYYBSoFewV9BfEE+QXhBuIGlQQsBToFewQ7BRsFhgSFBBsGEwajA4IF2QV3BNoFZwU9BSAFZwWaBT0FkAQ+BSIFnAV+BTQFywQ/BTMFQAU/BTwF2wXaBUAFuQNoBR4GmgQWBhUGFAYXBkEFZwZlBlgFaQaiBSIGagVSBCEGiAVpBQYF0wYWBNIGRAWaBBQGvwWcBp4EGAZgBpgFjAU/BosFtQXeBLQFqgIXBNQGHARHBbAETgb4BKUEbAWPBZgCEwQkBpQCbQUkBiUGzwRJBUoFJAYTBCUGkAVLBdIEWQRLBW8FcAW/BJEFzgXPBb4EpgU5Bk0FTQWTBXEFCwVOBT4ETgXdBNMFcwVPBXIF3gKNBXIEBQZgAioEUAXgBGgGrQZtAjgEUQXhBA4HUwVIAtwEUgXiBI0G4AXiBdwE6AXrBfYGawJUBfwCEwVUBecECAZwAmEEVQXoBBUFcAVMBfUGQAZzBnUGkwRbBe4EbwbaBAMHKwRQBWgGZwYZBmUGHgRZBZwEKAb0BFoF9ASwBloFKQZ3BVoFbwZbBQoFdQVbBVcFlwWrBR8FXAV4BZsF1gaaBWcFvQNdBdYGXgWpBJkFmQWYBV4FBAVfBccEYAVfBSEFegVgBSEFYAXjBNgF2wYRB9wG+gSABYEFNAbtBDkFDwY0BT4FFwV8BXsFNAViBZwFPQbzBrYFnQSeBeQG2QbaBqYE2QanBIEFggX7AoMFZgWCBYMFIAU/BSAG1gZnBWMEEwNjBB8GaAUfBmcFogVDBWoFogWhBWkFZAZCBRkG3wQiBicFiwUcBLAEawVGBY0FjgUUBM8EbAVIBY8FIwZtBXwEbQVKBSQG0gSlBbEFJgZYBMkEkAVvBUsFJwZvBW4F2wMyBr8EdAXUBJUFDQemBXEFTQU5BjsGQAJyBUQCcgXOBLoGswa4BrkGpwXABHIElQXUBHAFdAVWBZYFWwV1Be4EdgV1BVcFdgVXBToGvwJ2BUoEtAYpBloFKgYABUMGYAV6BZsFXAUDBasFqQToBpkFFwYUBhUGIQU9BZoFmwV6BQ8FfAUXBZgEfQV7BWMFmASAAtcG2AYFBX4FnAV9BWMFOQUYBQkGYwV8BX4F1wbYBnwFnQU5BDUFfwVkBZ4FHAY7BS0FgQWABWUFgQVlBdkGgQVhBREHgwX7Ah0EggVmBRMGhQWDBR0EhQWHBYMFHQTeBoUF5wQsBhMFHQT9A94GhQWEBYcF4AbfBpUEFAfgBuEGhAUsBi0G2wXmBNoFiQWIBQYFGwSIBZsEBgU1BokFiQXRBKAF1gXfBNUF1wWjBYoFjAWLBbAERgVrBYsFsARHBRMHcgYHBy8F5wbmBqkFpwVyBOYGrgXPBK8FrgWwBY4FgAZPBlAGTAMxBtkD0gWlBdIEbwWQBW4F/wVbBh0FTAVwBZEFlQaUBigE0AW7Am4GkwUDB+MG2QSTBUkEqQWNBUYFtAVzBaoFlQVwBfUGlQWhBqAGQAa8BRAEUgKWBRAEZQSXBR8FKAV4BZcFXgWYBREFFgYYBhUG6AasBZkFmAWZBXkFDwV6BZoFmgV6BSEFXAWbBQ8F4wSbBXgFnAVjBX4FYgXtBDQGNQWtBZ0FtgVkBZ0F8wZxBvIGngXxBuQGoQWjBTUGUwYBB58FoAXRBNEGoAWsBF8CaQVDBaIFoQWKBaMFogVqBSIGigWhBaIFigXWBdcF9AX8BPUFNgYLBaEEsAVIBY4FpQXpBrIFbgWQBbEFDQdxBcUEswWmBZIF5gZyBI0FpwXlBqgFswa5BiUFwASoBbcGRgU/Bj4GuwW1BbgF5gbnBpQFuAW1BaoFHwWrBQMFeAWrBZcF8wVRBvEFeQWZBawFBQWtBTUFPAYjBWgErwXPBEoFrgWkBbAFDAW5BUoFuQXdBLcFbQawBaQFTwb4BE4G0gSxBZAF6QalBf4E3gXfBfMEWAQmBmoGCwc4BpIFswXKBDkGcwW0BU8FtQW0BaoFqgXnBrgF7wauBN0CPAatBSMFaASBAj0GuQW3Ba8F3QQLBbcFqQW6BbgFrgTvBrsFSgW5Ba8F3QS5BQwFPga6BakFDAYvBQsGuAW6BbsFDAa6BS8FQAYQBJYFdgb3Bo8GTQTABVoCRQa/BcAFyATpBU0EBAdIBksGwAW/Bb0F4QXjBeUFWgLABb0FTQTpBUUG5ASYBWAGvwXBBZwGwwWxBFYEzQXJBcIFxgXDBbIEyAXFBcIFsgTHBcYFaQQnAxkHsQTDBcUFxQXDBcYFsgTwBscFxgXEBcoFjwTkBvEGxAXGBccFyAXCBckFsQTIBYkEzQXCBUEGawb0BswFxAUWB0EGwgXFBcoFcQY9BnAGzQVCBkMGRAbJBc0FzAVEBmsGQgbNBcsFyQVEBswFzgV6BM8FTQPOBb4E3AXPBXoEiwagBqEGbwRuBrsCOAZvBDcGKARYApUG0AXRBQwHpQXSBbMEZgLSBdIETgXTBTwD1AXdBAwFIgTUBQwFTALUBY0C1gXVBSkEDQXVBd8E1gUpBNcF1gWKBWkGKQTGBNcF/AT0BVYGYAXYBTQEDgXYBeMEdwQeBtoFoAPZBeYE2wVABTwF5gTZBdoFPAUTBjAG2wUwBi8GNQPcBc4DzwXcBewEywLdBXUDkwTdBe8E3wXpAlgE3gXzBM4GagbfBVgE7gbfBbIFnwamAiUE4wWdBuUF4QXlBecF5gXoBeIF4wXgBfYE4gXhBeYF4wX2BJ0G4QXiBeMF4QXsBeYF5AXrBegFwQW+BeUF5wXlBb4F7AXhBecF6AXmBeQFvgXpBecF5gXqBeQF5AUIB+sF6AVTBdwE6QW+BUUGRgbqBewFRgbnBekFRgZJBkgGdgaPBrwF9gbiBFIFRgbsBecF5gXsBeoFoAT3BO0F7QX3BO4FfAYxBE0G7gUCBQ4GogQ/BPkGgAZQBn8G8QXwBUcERgTwBfsERwQYB/IF8wVjBlEG9AXyBTcF8gX0BfUF8gX1BfEFgQZSBvUFAQf2BTcFVQb3BVcG9QX8BIEG8wXxBfUFNQZTBp8FUwajBVQGVgb3BfwEVgZUBvcF+AVYBlkG/QUdBfsFhgUUB4QFwgb5Bf8EzQT6BRQFZgQVBfoFUALZA/4F+wUdBTIGAAb+BdkD/QX8Bf8F+wVQAv4F/wb/BfwF/AX9Bf4F/gX9BfsFXAaDBlkGHQX9Bf8FfwaPBUgFUAb9BgAGCgVbBQIGywIDBu8E7wQCBpMECgUCBgEGGgSqBAMGAwaqBAQGBAaqBLsG0AQmBQQGUAUFBuAEDQUFBioEBgaQBMwEEgUGBkcCbwUnBuUEhwZfBg8GVQUIBugEFgUIBmEE8QR9BQkGOQUJBn0FKgUYBQoGXgYKBhgFDAYLBq0EHAULBi8FDAatBFMEDAa7BboFrAINBvkEVAQNBlQCDgbCBPgGHgUOBgIFBwaHBikFBwaSBF8GzAQQBkYCNQU5BBAGlgQUBREGCgYRBhQFEwYSBnQEPwUSBjwFEwZ0BKMDEwZmBTAGRAUUBhgEFQYUBpoEmgQCBxYGFQZ5BRcGYAYWBgYHFQYYBnkFYwZ5BawFFwZjBlIGYAYYBhYGmAV5BRgGJwUiBmQGGQZCBWUG6wRYBRoGlAQaBlgFZQUcBhsGHAYtBR0GgAUcBmUFLQXRBh0GHQY2BUQEGwYcBh0G2gUeBkAFuQMeBncEZwUfBmMEuQMfBmgFHgYgBkAFZwUgBmgFggMhBlIEZAYhBkIFIgbfBGkGagUhBmQGIgQjBnwESgUjBgwFSgVJBSQGlAIkBkkFJQYTBB8DgQRtBSUGyQSCAl0GagYmBm4FbgUmBicGJwYmBl0GWQUoBvUEWgV3BSgGzwYpBiUFKwYpBgkFZwR3BSoGKwYqBncFKQYrBncF9AZrBgkFLAbnBC0GFAcsBoQF5wRrAi4GLwbmBNsFXgTmBC4GLwYuBuYEhwUtBi8GLwYtBi4GPAUwBtsFhwUwBmYFQwOPBTEGAAYxBo8F+wUyBtsDHQWRBTIGdAUzBtwDlgVSAjMGfQU0BjkFYgU0BpwFiQU1Bp8FoQU1BgYFoQRsBjYGNgZsBvgEygSzBTcGOAY3BrMFkgU4BrMF0QXQBW4GOgbKBHYFOQY6BjsGOgZXBTsGygQ6BjkGOwZXBW8GTQU7BgMHaAS2BTwGrQU8BrYFgQJwBj0GcAZpBHEGqQVGBT4GRgWLBT8GjAX9BAcHPgY/BnIGQAaWBXMGQAZ1BnYGygVBBsIFywXNBUEGGQdCBssFQgaXBEMGfQJDBpcEKgZDBrkEQwZEBs0FawZEBgAFvwVFBr4FTQRFBsAFyARJBukFDAcLB5IGkQYLB5MGRwZLBkgGRgbpBUkGSgZLBkwGyATQBQwHSAZJBpIGdwbVBHgG6gUEB+QFTAZLBkcGSwZKBgQHTAZHBpAGkAZ7BkwGqQbhBKYGfQZNBqoGogROBqUETwZOBu8FTwbvBVAGbQZPBrAF7wWiBPkGAAaPBX8GUQasBegG8QVRBvsEFwZSBkEFUgbzBfUFVAajBdcFAQdTBvYFVAbXBVcG9gVTBlQGXQJVBsYEVQarBIEGNwVWBvQFVAZWBvYFVQZXBsYEVAZXBvcFWQZYBrwEWAb4Bf4Ggga8BGwEXAZbBv8FFAdaBhMFtwRaBvkF/wWDBlwGCgeGBgkHWQaFBlwGhgaFBr0EJwZdBgcGJgbJBF0GKwVeBhgFEQZeBjgFiAZfBpIEBQdfBmIFBgdhBmAGYgbkBGAGnQabBsEFmwadBokGiQZiBmEGQwSKBmIGUgZjBvMFeQVjBhcGJwVkBhkGIgZqBWQGZgZlBkIFWAVlBvAEggNmBkIFZgbaAtsC6wRnBlgF4AQZBmcGZwbrBGgGvQZoBusE1gVpBt8EogVpBooFsQVqBm4FagayBd8FAAUrBmsGCQVrBisGIwRsBqEE+ARsBqQEpAU2Bm0G+ARtBjYGbwQ4Bm4G0QVuBjgGWwVvBlcFCgXaBG8GLANwBoECGQcaB2kEFQdxBhYH8QYVB8cFPgZyBroFPwaMBQcHVgV0BnMGcwZ0BnUGiwZ0BlYFOwRSBY0G6gSNBo4GQAZ2BrwFdQaMBnYGjAb3BnYG1QS8BngGSgZMBncGxATrBQgHSgZ3BngGeQaQBpEGeQaRBpMGMQN6BjoEdwZ6BtUEOgR6BnsGTAZ7BnoGMQR8BvcEfQZ8Bk0GfgaqBqkGAgV9BpYGpQamBq8GlgaXBjIFgAZIBbAFAAZ/BlAGSAWABn8GsAVPBoAGgQb8BFUGTwRSBoEGhQaCBr0EvASCBlkGhAaDBv8FWQaDBvgF/Ab9BlAG+AWEBv4GggaFBlkGvQSZBoYGvgSaBoYGCQdMBZEFKQWHBg8GBwZfBocG/gKIBpIEYgWIBpEEiQZhBpsG4AWfBvYEigZDBK4C5ARiBooGoAaLBlYFNQOiBuwEdQZ0Bo4G9wbiBPYGjAZ1Bo4G6gQ7BI0G6gSOBnQGjAaOBo0G6wXEBI8GowaPBsQEkQaQBkcGewaQBnkGkgaRBkcGkQaSBgsHSAaSBkcGSQbIBAwHDQeSBaYFlAbFBCgEeQaTBpQGlAaTBg0HOgSVBlgClQZ7BnkGfQZ+BpYGlwaWBn4GmAaXBn4GYAQyBZcGqQamBqgGpAalBh4ESwOZBr0EvgSZBm0EzwWaBr4ECQeaBkwFYQZFBZsGRQXSBpwGwQWbBpwGRQWcBpsGnQbBBeUF9gSJBp0GpwYlBFMCnganBmIGJQSeBp8G9gSfBp4GdAWgBlYFlQX1BqEGzwXsBKEGiwahBuwEagTqBKIGdAaiBuoEowbEBLwGvAWjBg8EYASkBgADpQakBpgGpgalBpgGHgSlBvQEqAamBpgGrQbhBFEFYganBkMEJQSnBp4GmAZ+BqgGqAZ+BqkGfgZ9BqoGqQaqBg4HqwaqBk0GqgarBg4HTQYxBKsGbgKrBjEEnwSuBrEGpQavBvQEsQatBjgE4QStBqwGswa1BrYGsAb0BK8GpgasBq8GrAaxBrIGrwayBrAGtQazBrQGnwSxBjgEsgaxBq4GrAayBq8GtQayBq4GtgauBp8Etwa4BrYGKQa0BiUFsAa0BloFsga1BrAGtga1Bq4GnwS3BrYGuAaoBXMFwAS3Bp8EuAa3BqgFcwVyBboGswa2BrgGuga4BnMFzgQlBbkGzgS5BroGuAa6BrkGWwK7Bk4EBAa7BksEvAZ5BA8EeAa8BsQEaAa9BisE1QK9BusEDwcuBLQEpQW+Bv4Eywa1BAgF6QbqBuwG/wTiBsMGxAbTBMwGwgZdBLcE/wTABsEG+QXCBrcE/wTBBsIGOgXFBsMGxgbEBsMGwAbDBsQGwwbFBsYGLAXFBjoFxQYZBcYGGgXHBsgGxAbGBskG7QbsBusGywbKBrUEGgXIBhkFyQbIBscGyQbHBsoGxAbJBtME6wbKBscGyga/BhAH0wTLBggFygbLBskGzAbTBGgCtgTEBswGmgLNBqMEuwTNBmsEzgaZBJED8wQaBc4GKQbPBgkFzgTPBiUFnwXQBtEEJAXQBgcFHQbRBjYFFwfRBi0FnAbSBp4E0wbSBkUF0wZFBQIHqQLTBkQFLgVHBdQGqgLUBkcFwwTVBmQEDwVdBdUGvQPWBmMEmgXWBl0F2AbXBiMFmATXBnwFBQXYBiMFfAXYBn4F2gbZBmUFpwTZBqYEGwbaBmUF2gaFBCYEMAXcBmEF2wbdBhIHMAX9BNwG3Qb9BIwFjAWwBBMH2wbcBt0G3wbeBpgDhQXeBoYF4AaVBDoF3gbfBoYF4QbgBjoFhgXfBuAG4gbhBjoFFAf5BVoGwwbiBjoF+QXiBv8E2wTjBtoE4wZMBFkCcwTkBo8EnQTkBo0E5QaUBecGcwWoBeUGpwXmBpQFjQWpBeYGuAXnBqkF5QbnBqoFJwToBqkEUQboBqgE/gQPB+oG6QbsBu4GvwbrBuoG7AbtBvMEygbrBr8G7QbHBhoF7AbzBO4G6gbrBuwGxwbtBusG8wTtBhoF3wXuBvME6QbuBrIF3gTvBgwEuwXvBrUFZQLwBrIEjwTwBlcE8gaeBWQF8QbyBhUHZAW2BfMG8gZxBhUHcQbzBj0GZAXzBvIGRQL0BgkFfwT0BvMDmgb1BkwFoQb1Bs8F6AX2BlMF6wWPBvcG4gT3BowG9wb2BusF7QX4BsEEDgb4Bu4FowTNBvoG7wX5BvwGAQX+BvsG7wX8BlAG/wb7Bv4GAAcABv0G+Qb6BvwG+wb8BvoG/Ab7Bv0G+wb/BgAH/gYBBVgG/wb+BoQG/wX/BoQG/AUABgAH+wYAB/0G/AUAB/8GJAUBBzcFnwUBBwcF0wYCB5oEBgcCB0UFTQUDB5MFbwYDBzsGBAfqBUgGCAdKBngGYgU0BQUHDwYFBzQFAgcGBxYGRQVhBgYHLwUHB/0EPwYHB3IGBAcIB+QFxAQIB3gGkQVbBgoHmgYJB4YGhgYKB1wGkQUKBwkHOAYLB9EFkwYLB5IFCwcMB9EFSQYMB5IGlAYNB8UEkgUNB5MGUQUOBzIEqQYOB+EEvgYPB/4EEAcPB7QEWwQQB7QEygYQB7UE3AYRB2EF2waBBREHGwUSBy4FgQUSB/oELgXdBhMHjAUTB90G+QUUB+EGLAYUBxMFcQYaBxYHxwUVB8QFQQYWB8sFxAUVBxYH0QYXB1AEOwUXBy0FhwAYB0cEJAUYB4QEQgYZB5cEywUWBxoHaQQaB3EGywUaBxkH",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="},{p:"3RJIBwAAQBNMBwAAohNbBwAAARR2BwAAXBSeBwAAsBTUBwAA+RQWCAAAPBVgCAAAcRWzCAAAmhUOCQAAtBVuCQAAwxXQCQAAyBUzCgAAwxWWCgAAtBX4CgAAmhVYCwAAcRWzCwAAPBUGDAAA+RRQDAAAsBSSDAAAXBTIDAAAARTwDAAAohMLDQAAQBMaDQAA3RIeDQAAeRIaDQAAFxILDQAAuBHwDAAAXRHIDAAACRGSDAAAwBBQDAAAfRAGDAAASBCzCwAAHxBYCwAABRD4CgAA9g+WCgAA8Q8zCgAA9g/QCQAABRBuCQAAHxAOCQAASBCzCAAAfRBgCAAAwBAWCAAACRHUBwAAXRGeBwAAuBF2BwAAFxJbBwAAeRJMBwAAARHwCD8CuBTwCD0CuBC7CUkCkhAKCbgB6xCACL8BGxIeCEcCnhMeCEkCcRRkCAkCJxUKCbsBCRUKCkoCyBD1CkkCXhAGCsgBghEzCAECWBK8B8gBBRTpB7oBBxPkBx8CUxWvCckBWhVgCs0BuBR2C0ICKxGtC0YCkxBbC8ABZRC3CsgBGxUBCwsCzhTmC7cBnhNHDE4C1xEvDEYCLBEiDMABNxQzDAYCYROqDMUBBBKZDL4BsxJvDDYC7RBWCpACmxIqCHQCwhSGCYAC2RSKCn0CIRODCMwCRRIYCSADzBNgC+4CWxQSCvMC1xMJCfcCzxHdChwDoxHCCRYDKxTCCgcD+RJ2CmoDqRHYCLgCgBKCCwwDhRFYCgkDRBIvCl4D4hKlCVkDlRP7CU0D1xGGC9ICdhLcCk8DGBMmCzsDOhMgCScD",t:"KgA0ACkATwBFADsAJABFACMANAAzACgAKAApADQAEgATAEcAQQAOAEYAKAAzACcAMAAzADQAQgBaAEYALgAvAD0ASwATABQASwAVAEgAJgAnADMAPAArACwAOgBDAEQASQBNABwALQAuAD0APAAtADUATwA6AEUAHwBEAEMAAgA2AD8AOwBFACQAJQA7ACQAMgA7ACYAPQA1AC0ARAAhACIAIwBFACIAUABTAFQABwA4ADEAJQAmADsACQA4AAgARAAfACAAHgAfAEoAJgAzADIAMAAyADMAHgBKAB0AIQBEACAAAQACAD8ALAAtADwASgAcAB0AKgArADQAGwAcAE0ARAAiAEUATQAaABsAFAAVAEsABAA+AAMADQAOAEEAOAAKAEAABQA3AD4ANwAGAAcAPQAAAD8ANgBTAD8ABgA3AAUAQAA5AFEABwAxADcAXAA0ADwABQA+AAQAPwAAAAEAQAAKAAsADAANAEEANAArADwANQBUAFwADABBAEAALwAAAD0ABwAIADgANwA2AD4AQABBADkAFQAWAEwAFgAXAEwACQAKADgANgACAD4AYgBdAEkATABIABUAPwBQAD0AUQAxADgANwAxAFcAPQBQADUAQgBHAEsAQABRADgATwA7ADIAQwBKAB8AEABHAEIARwARABIAEAARAEcADwBGAA4AQgBVAFoARgBSAEEAQgBGABAACwAMAEAAOgBEAEUAAwA+AAIADwAQAEYAUwBQAD8AGAAZAE4AQwA6AFgAOgBPAF4AGABOAEwAQwBJAEoAHABKAEkASwBIAFUARwATAEsAFwAYAEwAGQBNAE4ATQBJAE4AGQAaAE0AWwBhAFoASABMAE4AWQAwAFwAYgBDAFgAVgBXAFEANQBQAFQAUgA5AEEANwBXADYAQgBLAFUAOQBSAFYAUgBaAFYAMAA0AFwANgBXAFMAWQAyADAAXQBIAE4AVgBRADkAZABaAFUAZQBTAFcAUQBXADEAWgBhAFYAWQBPADIAXQBOAEkAVABgAF8AOgBeAFgAWgBSAEYAZABIAF0AWABeAF8AXwBgAFsANQBcADwAWQBcAFQAYwBdAGIAXQBjAGQATwBZAF4AXwBeAFkAVABfAFkAXwBbAGMAZQBUAFMAYQBXAFYAWwBgAGEAYQBgAGUAQwBiAEkAYwBiAFgAXwBjAFgAZABjAFsAWgBkAFsASABkAFUAYQBlAFcAVABlAGAA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"},{p:"LQw+BwAAkQxCBwAA8wxQBwAAUw1qBwAArw2RBwAABA7GBwAATw4HCAAAjw5TCAAAww6nCAAA6w4DCQAABQ9jCQAAFA/FCQAAGQ8pCgAAFA+MCgAABQ/vCgAA6w5PCwAAxA6qCwAAkA7/CwAATw5LDAAABA6MDAAAsA3BDAAAVA3oDAAA9AwCDQAAkgwQDQAALgwUDQAAywsQDQAAaAsBDQAACAvnDAAArQq/DAAAWAqLDAAADApLDAAAzAn/CwAAlwmrCwAAcAlPCwAAVQnvCgAARwmNCgAAQgkqCgAARwnGCQAAVQlkCQAAcAkECQAAlwmoCAAAywlUCAAACwoICAAAVwrHBwAArAqTBwAACAtsBwAAaAtRBwAAygtCBwAAUgrhCD8CrQ3dCzwCCQqxCUsC4wn/CLoBOwpxCL4BagsVCEkCKQ4xC0gCIA7iC7cBpA1PDLwBqAxNDEkCGgrtCkgCrwn9CcsB0AorCAQCqQuyB8oB8gwUCEoCWQ5SClICkw4DC8IBCQ2ODMUBWwynDM0BfAqrC0MC5AlUC8ABtwmuCsoBWAzcByMCWA3eB7wBCA7hCEUCbw6sCSQCtAtZDDwCzgorDAMCtQynB7EByg1UCAQCdw7+CLwBtw77CbIBUwuSDL0BPwpNCpYCIg0BDHUC6wshCHcCLAwyDHcCSgsVDGYCdAyACNMCjgydC/UCxwvGC9QClAsRCSADLw3tCOoCOg0+C/UCKgtXC/EC8gq4CRUDdw3gCRMDxwrBCvkC8QtpCmwD+QrOCLgCawxnCVADDAwdCzoDsQypClQDpg2cCu8CpgvFCVkDyQz7CV0D",t:"KgA0ACkAUQBFADsAJABFACMANAAzACgAKAApADQABAAFAEcAPQAAAEYAJwAoADMAMAAzADQAPgBWAEYALgAvAD0AGQAaAFAAGAAZAEIAJwAzACYAPAArACwAOgBDAEQAVABCAEoALQAuAD0APAAtADUAWABXAFQAHwBEAEMAYQA0ADwAOwBFACQAJQA7ACQAMgA7ACYAPQA1AC0ARAAhACIAIwBFACIAWQBTAFYAPQBTADUAJQAmADsAFwBCAEEARAAgACEARAAfACAAJgAzADIAMAAyADMAHgAfAEMAOQBXAFIAAQBMAEYALAAtADwAHgBDAEsAKgArADQAUgA4AEEARAAiAEUADwBAAA4ABgAHAE0AAwAEAEcAQQA5AFIADQBAAD8ARwA+AEwAPQBGAFMATQA+AEcAWwAxAFIABwBIAE0ANgA/AEAATgAKAEkADABPAAsABgBNAAUAAgBMAAEAYQAwADQADQAOAEAANAArADwANQBZAGEATwBJAAsALwAAAD0ASQAKAAsACABOAAcASwBQABwAEwAUADgAOAAxADcAFAAVADgAEAA3ADYAQgAXABgAFgBBABUAPwBPAA0AMQA4AFIAMQA2ADcAQgA5AEEAEAARADcANwARABIAUQA7ADIAHQBLABwAEgA4ADcAOAASABMASwAdAB4AGQBKAEIAOgBFAFEAQAAQADYAEABAAA8AFgAXAEEAOgBEAEUATAADAEcAOAAVAEEARgAAAAEATgAIAAkAVgBTAEYASQA/AF4ASAAHAE4AUAAaABsAUQBfADoASwBDAFwASgAZAFAATAACAAMAPgBGAEwASABaAE0ARwAFAE0ACgBOAAkASQBIAE4ADQBPAAwAPwBJAE8AHABQABsAVQBQAEsAXQAwAGEAOQBUAFcAVAA5AEIAUgBXAFsAWgA+AE0ANQBTAFkASgBQAFUAXABgAGMAVQBcAFgASgBVAFgAVgA+AFoANgAxAFsASgBYAFQAZwBiAFoAVQBLAFwAXABfAGAAWgBiAFYAXQAyADAAXgBIAEkAWgBIAF4AVwBYAGMANgBbAGUAXwBDADoAXQBRADIAYgBZAFYAXwBcAEMAPwBlAF4AYwBkAFcAUQBdAF8AXwBdAGYAWQBmAF0AZABbAFcANQBhADwAXQBhAFkAZwBaAF4AZgBiAGAAXABjAFgAYwBgAGQAZwBgAGIAZABnAGUANgBlAD8AZABlAFsAYgBmAFkAXwBmAGAAZQBnAF4AYABnAGQA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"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",t:"iACJAK8ALAAtAOgAhQCGALMAMgENAdcAEgATAL4AhgCHAOMAhgDjALMAOQEMAR0BjQCOAL8ArgFLAa0ByQBeAPcAcADQAM8AjQC/APMAiQCKAK8AiwCMAPMAAwAOAQIATQBOABwBpACIAK8AfQB+ALQArwDZACIBxAD5AC0B3wAdAB4AuQB7AHwAewC4AHoAfwC0AH4A+QDEAGEA4ACDAIQAbgAaAQQB4gCBAIIAEAEfACAADAANAAUBgQDhAIAAgwCyAIIAbwGlAKYBBgEOAA8AggCyAOIAhQCzAOAA/gA2ADcAvACbAJwAvACeAO0ApgC7AJsA8QAoAb4AIQHuANMAmgCbALsAnQC8AJwAogDuAKEAmADsAJcA6wC6AD0BmgC7AJkAJgHsALsAmQDsAJgAngCfAO0AvACmAJsAlACVAOsA7QC9ACcB0wCiAAAA0gAGATEBkADyAI8AJgG7AKYAJAAlALUApwDAAJEAwACQAJEAlADBAJMAaAD8AGcA7ACZALsAvgDvAPAA6wCWAOwASQBKAAoBFQDxABQA7ACWAJcA6wCVAJYA7wARAPAAKAHxANsAkADAAPIAjwDyAI4AHwGnAMEAKQHAAKcApQC5AHwAZQBmAMIAnQCeALwA9wAsAckAywAwAaoAxQBjAGQAxQD5AGMAxQBkAKgA9gA9AD4AygBpAP0AHAAdALEAygBoAGkAPAA9AMMA5gAlACYAZgBnAPwAagD9AGkAugDrAOwAjgGoAC4BwgCoAGUAWwBcAKkAdgB3AOkAWQBaAFgAMgHXAAUByABbAKkA1wANAa4AXQDJAFwAIQHTAKwAGAFTAFQA6QAUAXYAxABgAGEACwE8AdYADADXAAsAxAD4AGAA+wBWAMcA0gAOAAYB9AD1ACsBYQBiAPkA9QA6ADsAiwDzANkAcwB0AM0ALADoACsAbQBuAAQBnwCgAO0A7gCgAKEA0ABxAHIA0AByAKsAGwH2AD8AFQHpAHcAeQB6AOoA6AAZAToBewGeAR8BdwB4ABUBdAB1AM0AtwB4AHkAxQAtAfkAEwAUAPEAqwBzAM0AqgBrAMsAbgBvABoByABaAFsAWgDIAFgAhAGDAUUBbQDLAGwAcADPAG8AUgAXAVEAVgBXAMcAyABXAFgA3QDaABoA3QAaABsA+wBUAFUAUwAYAfoAsADbANwA8gApAb8AXADJAKkAIwG+AV4BcQDQAHAA2gAjAbAA6gB6ALgADgEEANgATwAdARwBBAAOAQMAAADRANMAKgHzAL8AAQACANEAFAE3Ac0A0QAAAAEArADTANEALgAZAS0ABAAFANgAcAG3ALgAuAC3AOoAowCuANgAbwG4AKUABwAIAKMAKAApAOcA5wASASgAowAGAAcAWwGiAaEBowDYAAUAGQEuAAEBowAIAAkACQCuAKMARwBIANUA9wBeAF8AywBtAAQBBgEQAO8A0gAFAQ0AGwE/AEAABgCjAAUAIQG9AO4AIAHQAKsApACvACIBkQCSAKcAEgC+APAA8AARABIAagBrAKoAEAARAO8AJQHlALUA1wCuAAoAIgDlAOQA8QAVANsAFQAWANsACgCuAAkAEwEpACoAhwCIAKQAGQDaABgAFwCwANwAkgCTAMEAsAAXABgA2gAZABoACwDXAAoA7gCiANMAYAD4AF8A3wAeAB8A3gAcALEA7QCgAO4AGADaALAA0gANAA4AHADeABsA3wCxAB0AfAB9AKUAXgDJAF0AcgBzAKsAIwAkAOUA5QAiACMAZABlAKgANQGxAN8AQQBCAAgBawBsAMsAtAAPATQB5QAkALUAtQAlAOYA/wADATMAigDZAK8A5gAmACcADgEzAdEA4AAkAbIAtAClAH0AIgDkACEAiwDZAIoAFgAXANwAeQFQATcB5wApABMBKwC2ACoAvADtACcBdgAUAXUAEgE2AeYAjACNAPMALwABAS4AXwEiAYQBUgD6ABcBMAACAS8A8QC+ABMADwGAAOEApQC4ALkAUAGrADcBtgArAOgA4ACyAIMAzgACATAA8gC/AI4ANAD/ADMA3QAbAN4ARwDVAEYACgGtANUACwHWAEoA2gDdACMBXQHVAd0AsQDdAN4AHQFRABcBxQFgASQBSgDWAAoBCwFKAEsASABJAAoBhQDgAIQAIQDkABEBJAHgALMASwBMAAsBCQHVAK0AEQEgACEANAGlALQAEgEnACgAAAE1AMwAgAAPAX8AJwG9AD8BuAB7ALkAOAA5ABYBMQADAc4APQGUAOsANgDMADUAFgE5APQApwCSAMEA/ABoAMoAyADHAFcA/gDMADYAOwA8APUAPQHBAJQAwwD1ADwAqQDHAMgAOgD0ADkA9gA+AD8AwAApAfIAQgBDAAgB9gDDAD0A4gGpACwBCAFDANQAVgD7AFUALgHCAPwAUgBTAPoAvQDtAO4AMAAxAM4ARQAJAUQARQBGANUApACzAOMAhwCkAOMARAAJAdQA5QAlAeQA1ABDAEQAMQAyAAMB4QCBAOIAuQHWADwBNQAAATQAAwEvAc4AsgDhAOIA3wAfABAB2ACuAA0BtwB5AOoA2wAWANwA1gHXAdMBKwH1AMMAOgD1APQAQABBAB4BHgEbAUAAlgFIAeQBqQDJACwBxAD3APgA9wBfAPgAYwD5AGIALQHFAKgA4gHjAVYBHAE8AQsBxwDGAPsA+wDGABgB/ADKAC4BZgD8AMIAagCqAP0AqgDKAP0AFgE3ADgA/gAWATgByAH/AGMBIAHPANAAzAD/AAAB/wA0AAABzgDHAWQBOgG2AOgAzgABAQIBAQEvAAIBMwADATIALwEDAf8AZQEgAWsBywAEATAB0gAyAQUB1wAMAAUBEAAGAQ8AMQEGAe8ACgE+Aa0AkQGOAS4B1AAHAQgBQQAIAQcB1QAJAUUArQDUAAkBCgHWAD4B1QBIAAoBTABNAAsBTgBPABwBHQFPAFAAYgEsAfcA0gBAATIB2AANATMBDgHYADMBAgAOAdEADwHhADQBtAB/AA8BYAE0AeEA3wAQATUB5AAQAREBEAEgABEBEgHnADYB5gAnABIBKgC2ABMBtgDnABMBFAHpADcBzQB1ABQBeAC3ABUBtwDpABUBFgH0ADgBNwAWAf4AOQEXAfoADAEcAR0B+wAYAVQAxgD6ABgBGQEBAToB6AAtABkBbwDPABoBzwAEARoBGwFsATsB9gAbATsBHAEMATwBCwFNABwBUQAdAVAAOQEdARcBQQAHAR4BBwEbAR4B7AAmAboAwQFnASgBqwDNADcBzADSAWMB0QAzAawAugBBAT0B8wAqAdkAXQGxAMMBXQHdALEA2QAqAXoBpABfAbMAagFpASUBNgG1AOYAxQFFAcYBpgC8ACcBQQEmAVQBPwG9ACEBpgAnAVQBsABeAdsA7wBnATEBdgFHASkB2wBeASgBKQFHAb8AtAG1AVgB9gA7AcMAZgHKAKoA9wDEAGIB4gHHAKkAqADCAC4BUwGtAD4BygFmAaoAOwErAcMAYwH/AMwAZAE6AQEBBAHPAGUB/gA4AcwA7wC+AGcBPwG0AVQBMQFAAdIAMgFCAQ0BQgEyAUABrAAzAZgB4QCyAGABTwG1ADYBEAHkAGkBXwEkAbMA5wC2AHEBfwFqAU8B6QC3AHMBLwH/AMgBUQGzAZQBBAFlAckB4gFWAcYAnQG5AVIBAQHOAGQBcAG4AG8BGwEHAWwB4AFRAZQBOQFSAQwBOQFZAVIBQQG6ACYBwQA9AR8BPAEMAVIBrQBTAdQAMwENAUIBPQFBAZsBZwFXATEBmQGsAJgBJgGmAFQBPwEhAZkBQAExAVcBMwFCAZgBaQHCARABRwF1ASoBQwG8Ac8BRwEqAb8AdQF6ASoBqAGpAU4BqQHDAcIBagFOAWkBewF2ASkB2QB6ASIBLQGoAI4BVgH6AMYAZgEuAcoASwFlAWsBsAGsAYIBcwE3AekAIAGrAFAB2gGvAdQBrAGtAUsB1gHLAdIB0QGgAcEBVAFYAUEBTwElAbUAgwG/AUUBfQFyAXgBJQFPAWoBdAF5AYABIAFQAWsBBwHUAFMBjgGTAZUBOQFWAVkBWQGdAVIBuQE+AdYAbQFsAQcBJwE/AVQBtAFYAVQBtwFAAVcBewHnAcABVgGcAVkBOQH6AFYBoAHAAbgBtgG3AVcBmgG1AbYBPQGbAR8BWQGcAZcBbQFuAeUB5gHEAYgB5wBxATYBdAGBAYwBNgF4AU8BdwFcAXABgQGkAYwBwwGxADUBzwHVAUMBIwFeAbAARAHRAV4BIgFfAaQAXwFFAcUBJAFgAbIAYAFGAeYBfAF1AUcBugG8AYMB5AHEAC0BYgFIAeMB0gHMADgBSQGrAcgBxwHOAC8BZAFKAaMBIAFlAc8ASwGuAckBygGqADABZgFMAZIBKAFnAb4AZwFNAVcBwQGgAU0BuwF8AYUBJQFpAeQATgGpAcIBeAF/AU8BfwGJAacBUAF5AYIBggFrAVABbQEHAVMBbAFRAeABbQFTAc0BUQFsAW0BPgG5Ac0BlgGXAUgBpgGlADQBcAFvAVoBdwFwAVoBcAFcAXMBogG2ADoBcQFbAX0BcgF9AX4BhwFaAaUBcAFzAbcAcwFcAYABgAGBAXQBigGCAXQBRwF2AXwBdQFhAXoBKQGnAJ4BdgFoAXwBfgGHAXIBjAGhAaMBfQF4ATYBeAFyAX8BgAF5ATcBeQF0AYIBgwF6AWEBXwGEAUUBHwGbAecBaAF2AXsBhQF8AWgBdQF8AWEBcQF9ATYBfQFbAX4BhgF+AVsBhwF+AXcBjQF/AXIBagGnAU4BcwGAATcBgAFcAYEBdwGkAVwBhgF3AX4BjAGyAXQBigGwAYIBugGDAWEBTgGnAagBIgF6AYQBgwGEAXoBoAGFAWgBvQG7AYUBcQGiAVsBXAGkAYEBdwFaAYcBpgGIAaUBjQGHAaUB5gGIAaYBiQF/AY0BiQGqAagBSgGrAYoBrAFLAWsBigGxAbAByQGuAcoBoQGGAVsBigGyAUoBhwGNAXIBiQGNAYgB4QGRAZIBjgGRAZMBrgGtAdoBlQGWAeQBkwGUAcwB5QGXAbMBkgGRAS4BkwGRAY8BZgGSAS4BTAHcAeEBkwGPAZQBkwGQAZUB2QHbAd4BlAHbAeABlgGVAZABjgGVAS0BlgGQAZcBSAFiAeQBswGXAZABbgFZAZcBtwGYAUIBmQGYAVUBtQG0AVUBrACZASEBTQG4AVcB5wGbAVgBQQFYAZsBtQHnAVgB4wGcAVYBlwGcAUgBWQFuAZ0BzQG5AZ0BHwGeAacAewEpAZ4BnwG6AbsBvQFEAb4BwAGgAWgBTQFnAcEBowGhAToBjAGGAaEBtgCiAXEBOgGhAaIBZAGjAToBowFKAbIBdwGGAaQBjAGkAYYBpgGlAVoBjQGlAYgBbwGmAVoBpgE0AeYBfwGnAWoBqAGnAYkBiQHEAaoB0AHOAakBqgHQAagBwwFDAV0BxQGqAUYBvwGDAbwBSgFkAccBSQGvAbEBggGsAWsBrQGsAYsBiwGwAbEBrQGLAa8BrwHLAdgBygFMAWYBSQFjAdIBSQHLAa8BsQGKAasBrAGwAYsBSQGxAasBrwGLAbEBdAGyAYoBowGyAYwBzAGzAZABUQFtAeUBPwGZAbQBVQG0AZkBtgG1AVUBtQGaAecBVQGYAbcBtgFXAbgBtwFCAUABVQG3AbYBoAG4AU0BtgG4AZoBUgG5ATwBzQGdAW4BuwG6AWEBvAG6AZ8BfAG7AWEBvQGFAUQBzwG8AZ8BzgFDAakBRAFeAb4BnwG7Ab0B3QDVASMBvQG+Ac8BvAFDAc4BxQHGAaoBewHAAWgBuAHAAZoBXgHBASgBhQHRAUQBEAHCATUBTgHCAWkBwgHDATUBQwHDAakBiAHEAYkBRgGqAcQBYAHFAUYBxQEkAV8BRQG/AcYB0AHGAb8ByAHHAS8BSgHHAasBSQHIAWMBxwHIAasBBAHJATABSwHJAWUByQHKATABygGuAd0B1gE4AdcB2gHdAa4BkwHMAZABlAGzAcwBbQHNAW4BPgHNAVMB0AGpAagBvwG8Ac4BvQHPAZ8BvgEjAdUBxgHQAaoBzgHQAb8BoAHRAYUBXgHRAcEB1gHSATgBSQHSAcsB2wGUAd4B3AHUAdkB2AHLAdYB2AHZAdQBQwHVAV0BvgHVAc8B1wE4AfQA2AHWAdMB9AArAdcB1wErAd8B2QHYAdMB2AHUAa8B2QHTAdsB3AFMAd0BrwHaAa0B1AHcAd0B0wHfAdsB2wHfATsB3gHcAdkB4QGPAZEB3QFMAcoB1AHdAdoBlAGPAd4B3AHeAY8B1wHfAdMBOwHfASsB2wE7AeABbAHgATsBTAHhAZIB3AGPAeEBxwDiAcYA4wHiASwBYgHjASwBnAHjAUgBxADkAWIBlQHkAS0BlwHlAW4BUQHlAbMBYAHmATQBxAHmAUYBwAHnAZoBHwHnAXsB",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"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",t:"HQJ/AYABiQGqAiICqgIoAm4DHQLwASEChAGFAaQCbAOoAicCpQKBAYIBHAOsAa0BpQKCARkDqQEbA6gBqQIcA60DpAKGASQCowJ6AXsBrgJwAXEBPQJrAa0CowJ7AXwBIQJ9AX4B8gEoAqsCfQEhAnwB+QG8A1UDowJ8ASACHQOzAbQBrQIqAm8DfgF/ASECpAIZA4QBqwKNAY4BiQEiAogBGwFQAhoBOQU6BVgDiwGMASgCjAGrAigCRQK1AUYCqgKKAYsBrQJrAWwBwAK+AkACjAGNAasCKQNIAsYCjwElAo4BJAKHAYgBWQICAoAD8gGrAiUC8QEkAiICkAGRAaYCuAIUADcCkwGnAhoDdAF1ARgDsgMvAvQBGgOmApEBuAJyAzMChwEkAoYBvgO3AjUC0wI2AdECHgOWAbACpwImAhoDaAPzASwC9QEwArECsQICAAMALALzAa4CdgF3AaICKwIqAq8CogJ1AXYBzgOyA/QBoQIYA3UBrQKvAioCHgObA6cCogJ3AXgBrwKtAmwBygM0ArUCrwJuASsCAwJbAlwCHQOsArMBMQKyAnADbgFvASsCrgJvAXABrgIrAm8BCQAKALMCCgALALcCbwO8A/kBeAGgAqICwAUyAnEDGwFRAlAC/gRrA98DrgGeAq0BuQHFArgBFAMNAZgCJwKpAq0D/wAAAToCJwKoAqoBLQL0AacBYwFkAb0CHAOpAqwBVAM2AvYBMAExAVoCtwMgAlIDPQE+AVQCnwIeAq8BZwSmA2gEoAJ4AXkBawPgA/IBpQGmAS8CpAJTAyMC6gHkAeYBLwKmAfQBEwKlAS8CPQKtAm8D1wOOBCEFqQGqAagC8AFqA7oDLQKnAagBoAIfAqICkAGmAiUC8wErAq4CIAIhAlIDqgKLASgCOwIJAbwCrgGvAR4CIAMIALMCYQQDBCsCBgCyAgUAjwGQASUCsQIxAvUBqwGsAakCBwAgAwYAsgIGACADlgEeA5UBtQCdArQALAN8A5kC8wTPA7IDMAIBALEClAJLAEwA6gGkARMCPAL4AQsBAgCxAgEA2gDbABIDzARZA/8BmAEfA5cBCAAJALMCGQKYAg4BEQASADMCHQKlAmoDzgUjAlMD9gE2AjMCFQA3AhQAhgGkAoUBOAIWAPcBZwOjAiACeQGjAqACFQAWADgCUwOkAiQCEwAUALgCMQIFALICVgHEAlUBJAO3AgsAswIKALcCJAMNALYCGQAaANYCDwAQADYCJQKmAmsDtgIPADYCgwPmA1cCtgINAA4A1gKEAzkC/QFLAqkDNgIQABEAMgIgA7MCpwKbAyYCZgE/Aj4CtAIDAQQBwwHEAc8B4AHcAcMBKQFZAlUC4AHPAeMB0QI2AS4D5AHoAd4BogHgAeMBWQNRAv8B1AHNAdABrwNLA6YD0AHOAdUBBgQbAhsExwHIAdEBxwHRAdcB/QGABEoCyQHWAcgBVgFXAcQC2QHYAcsB1gHRAcgBYgFjAUICywHYAcoBVgNHAvwBSAFJAUwC3wHRAdYBzAHNAdQBkgEaA5EBMwI2AhEAOwIIAQkBcgNwBXIFYQFCAmABwAHBAf0BIgO0AgQB0AJSAiABtAIhAwMBBAEFASIDUgIeAR8BAAG7AjoCGwKbAnoDvgLAAlsBaQVnBSYFugG7AfwBEQESASwDRQK0AbUB7QHpAeIBFgAXAPcBMQJwA/UBAwAEADEC1QHcAd4BCwEMATwC+AEKAQsB2gHQAd4BmgGbAf4BwQHCAUsCvAIJAQoBtQI0AgYBygHTAckBtgG3AfsBlgGXAbAClQEeA5QBGwOpAagCPQJpAWoBPQL5AT8CIABfAtsCHwDbAh4AtQG2AUYCnQFPApwBrAIpArIBaAE/AmcBPwFAARYDPwJoAWkBrwJsAW0B1wL6APsAPgIlA2YBZgFnAT8C2wJbA10ChAU6BM8FJgBjAuACZAFlASUD5AIsAGYC+gHBAkICvQJkASUDKwDkAioAtgH7AUYCJQDgAiQAXwHBAkECAwJdAlsDewNMAssCSQFKAcsCtwG4AUMCPgK/A70C9wE3AjgC3wHlAaEBugH8AUcCrAIdA5oDcAO9A/oEvwLAAncDvgJ2A0ACRwK5AboBwwIoA1MBBQEGATQCSgK+Ab8BrAMbA6gCqgJuAyICvAG9AcYC/AG7AUgCgQGlAh0CywJLAcgCnwKvAbAB7gEcBGgESgK/AckCEwPrARcCyQK/AcABVwOZAU4CtwFDAvsBDAAkAwsASwLCAZkBwQJfAWABXwFBAl4BngPfAjAD3wLxAPIAMAAxAGQCvgJeAUEC4wI0ADUAvgJcAV0BWwFcAb4CMwA0AzIAWgFbAcAC4AJcA2ACWgHAAlkBWAFZAb8CWAKDA9UCMQEyAdICWANPAhgCvwLEAlgB/AFIAikDqANDAsUCpgS/BIEEFQEWAU0CJwPDAlQBWQIpASoBJwNUAVUBagIzA58DVAHDAlMBJgNRASgDxQK5AUcCVQM+Aj8CFANKAzwCKANRAVIBNwIVADgCUQEmA1ABTwHHAk4BAAEBAbsCxwIqA04BQgJjAb0CcQMyArMCTAEqA8gCFgS1A9IFTAHIAksBKgNMAU0BbgGvAm0BsQGyASkCGwJEAZsCfAEhAiAC7gFDARsCRwErA8oCUwMkAvEBygJ6A5sCgAGBAR0CmwJFAUYBtQIGAQcBRQGbAkQBxgK+AUoCBARhBGgD8ADxAGICpwKTAZQB5wGgAeUBngGfAewBUgMhAvAB5wHlAd0BSwNUAhYD7AHnAekBHQAeAF0CVQIBAigB7AGgAecBFQFNAs0CngHsARgCDgEPARkCGAJRA1gD/gFOApoBlgIQA10AmwFPAv4BMQP0APUALQMZARoBLgAvAAYC7wDeAu4AGAHOAhcBnQEYAk8CLQPPAhkBYALcAiMAtgB+Ap0CFgHOAk0C5AA1A+MAOwA8AAgCHAFRAhsBlQIRA1oAQgBDAAkCTgKqA1cD8QKRA3UC1QDWAAsCUQIdAf8B6QDqAGoCHAEdAVECHwEgAVICqgCrAHoC7gFCAUMBvgC/AA4CgAK5ALoAIwFXAtQC1AIhASIBwwDEAA8CJgFYAtUCyADJABECzQDOABACJAElAdUCQQOIAIkAJAFXAiMBDQORAhICHgH/AR0BJwEBAlgCJgEnAVgCmgIWAxUDGgIVA0IB1gMYBNEDSAErA0cBAAAuAh8DPAE9AVQCxAJ4A0QCAAI7AVQCQAEVAxYDJAO2AjUC7gEaAkIBLQIbA6wDVAI7ATwBQQEVA0AB5gDnAuUA5AKJA2ECiANlAuMCOwEAAlMCBwJoAmkCOwFTAjoBOQFTAi4DXQOsBW0COAEuAzcB4ADoAmwCNwEuAzYBIQHQAiABWgKAAwICEwIvArIDzwMVBbIDKAEpAVUCWQIrAQICXQBeAJYCLgECAiwBgwEZA4IBmQIPARABAgIrASwBSgBLABUCKwFZAioBPgDtAj0ALwPSAjIB7ADtAEwDWgIxAdIC7ABMAzMDNAHTAi8DIgEjAdQCWgIuAS8B4ADhAOgCLwEwAVoCuQUfBWkELwMyATMBLgEsAS0B7QI/AG8CGANzAXQB0wI0ATUBKAEBAicBaALnAGkCQwBEAHECUgL/AR4B4gHhAdMBBgJkAocDOQIYABkAWwIbAFwCGwBbAhoAaQOiAh8CGANoAywCiwR0A4oEAwJcAhwAoAKjAmcDFwA5AvcBoAJnAx8CowJ5AXoBGwAcAFwCuAOhAmkD/QD+ALoCIAAhAF8CHQBdAgMCqQInAqsB3AIhACIA2wIfACAAZgOdAn4C2gL4APkAewKuAJwCtgCdArUA3AJfAiEAZAWHBCAF3AJgAgQCFwOwAbEBYQFiAUICJwAoAOECmwJGAcoCygJGAUcBYwInAOECKgBhAikASwMAAlQCYQIFAuECzAIsAxIBEgETAcwCJgDgAiUAPwEWAz4BLAAtAGYC5QJmAi0AmAIZApkFLADkAisA3ADpAhIDZQQJApgDMABkAi8AMgA0A+ICXgBfAJYC4gIxADIAjAPFAw0E8AIRA48DZAIGAi8AXwBgAAwDLQAuAOUCDQEUAwwBYwImACcAZgO2AxwCZQIzADQAtQIHASMD+gDXAl4C/wA6AroCMQKxAgMALAJxAXIB/QC5AvwALAKuAnEB+gBeAvkA1wL8ALkCHwOwApcBugL+AP8AJQKrAo4BsQCyAO8BpgGnAfQBJQJrA/IB7wGyALMAHQIhAn8B+QBeAtoCsAEXA58C2QIyA/cA2QL3APgAHgKeAq4BIgIkAogBtAAcArMABAJgAlwD+wMpBLQD5AEUAugB9QD2ANgC2AIxA/UA6QHtAVEDGAKdAZ4BYQKJAwUCSgO1AzwC8ABiAt4CagLrADMD2wMAADAC8wDfAvIA4QHpAecB5wHdAeEBMwPrAOwA6gGjAaQBagIHAukA7QDuAN0CzwHbAeMB0wHaAeIBNwDsAjYAowHmAaIB6ABpAucABwJpAugA3gHoAdoB6wBqAuoAogHmAeAB3gLvAPAAGwJDAUQB8QDfAmIC5QHfAd0BMQDiAmQCFwAYADkCbQI3ADgA7gI2A04ASACTApIC6wI4ADkA5gDnAGgCcQJFAA8DOgA7AG4CaQBqAPICjQMVApQC6wI6AG4CZAOTAhUCDwQHAp8DPQBrAjwAYwAOA2IAkAISAv4DCAI8AGsCcAJAAEEAkQKQAxICQQBCAHACEQJiA3gEDwKGAmMDPwBAAG8ClgJfAAwDbgI7AAgCaABpAJEC7QI+AD8A6gLdAN4AywCNAsoAiwLMAIwCQwBxAgkCRwBIAJICegB7AFADRgAPA0UACgN4AHkA+AOKAqcDSQMPA0YAEAKLAowCSQCTAkgAkwJKABUC9QKrA4kCNgNMAE0ADgKEAmAD9QLPANAAlAIVAksAcgLuAk8ABgOEAIUAUABRAHIChgLGAI4CBgNGA4QAjANyAgoCYwNzBA8CSgCTAkkACgMJA3gAcAJCAAkCYgONAosCcgJRAAoC0wHhAckBaALnAuYA5ADlAGcC3gHcAeQB2gHZAdQB5gLiAOMA2AHZAdoBEgOXAtoA4gDmAugCEQEsAxAB4wA1A+YCxQHXAdIB1QHDAdwBbALqAt8A3gDfAOoC2AHTAcoB0gHXAdsB1wAXAusBzwHEAdIBlwLZANoAlwIXAtkAFQHNAhQB3ADdAOkC1gHdAd8BbALfAOAA1QHOAcMBcwJSAFMAAwOMAI0AAwMCA4wAcwIKAlIAcwJTAO8CiALBAMIAVwDwAlYAdQSDAg4CggK9AIMC7wJWAHQChALBAIgC8AJXAFgAlwITAxcCWwCVAloA1gDrAbEDxQHSAcQBEANbAFwAxwHXAcYBcwLvAo4DgAL9Aj0DjwN0AvAC/QKAAroA/gKVAJYAlQJbABADgwJ1BIICFgIQA5YCDQKAAj0D2ADZABcCUQBSAAoC3AHgAeYBjgLGAMcANwBtAuwCTgBPAO4CzQHOAdABegJ7AgwCnAFPApsBvAFIArsBrwDvAZwCsADvAa8AsQDvAbAAswAcAu8BewKcAmUDmgFOApkB7wEcApwCPQI/AmkBrQB7AqwAqAD7AqcA6ADpAAcCfQI8A/sCPAOnAPsCrAB7AnoCLgFaAgICegKrAKwAIwAkAGACegIMApIDHAAdAAMCYQLhAikA/AKlADwDfgK2ALcAOgFTAjkB7AFRAxgCmQIZAg8BpQCmADwDuAANAn8CnAA5A5sA1gDXAOsBvQCCArwAEwKkAaUBFwLXANgAuwD9AroA4gHoAe0BtACdAhwCDQK5AIAC6gEUAuQBkQBAA5AA4gHpAeEB6gHmAaMBvgAOAoMCDgK/AIQCDgGYAg0BwwAHA8IAoQHlAaABiALCAAcDoQHjAdsBFAHNAhMBwADBAIQC7AGfAaABvgCDAr0A3AHmAeQBxQCGAsQA9wKiAKMAfAL6AvcCuAC5AA0CtwC4AH8CUAN8AEQDkwN8AvcCxwOFBKwE9wL6AqIA+gKgAKEAggAFA4EA+gKfAKAAwACEAr8A+QI7A58AngCfADsD/QHBAUsCUQPsAekBGQOkAiMCnQCeADsDsgGzAawCOQNNA5sAmQBNAzoDqgGrAScCTQOZAJoAigGqAokBmQA6A5gAsgMVBRMCgQI/A/4CPwOVAP4CBAAFADECAAABADACAAOTAD8DjAACA4sAlQOHAgYDogMkBBEE3wSZAVcDtgJUAzUCiwACA4oAEgATADMC1gIaAFsCPwOTAJQAagFrAT0CkwAAA5IAAANAA5IAvAK0AzsCswNGAvsBTwOPAJAA+gF1A/IEjwBPAz4DqAPFAkcCAgMDA4UCYAOEAogCVQM/AvkBxgJIArwB9wE5AoQDAgNBA4oAcwEYA3IBhwCIAEEDjQNtBBUCzAHUAdkB2QHLAcwBzwCJAs4AzQAQAowC9gLTAHgC1gHJAd0B9QLRAHcC2wHXAdEB0gB3AtEAzwHgAcMB0AHVAd4B0ADRAPUC4gHaAegB2wHfAaEBCwOOAscAyAALA8cAiwLLAMwA3wHbAdEBjQLJAMoA4wGhAaIBywCLAo0CyQHhAd0B6AEUAu0BDwLEAIYCjALMAM0A2gHUAdAB1ADVAHkC2gHTAdgBagBrADcDYwCQAg4DfgK3AH8ClwOsBBYCZQMMAnsCYgAOA2EAewR/Ag0CDANgAEgDYABhAEgDDQLDBXsErQCuAHsCkQINA2cAegKSA/sCkQJnAGgAqQCqAHoC8gJqADcDZQO2A8YDZgANA2UA+AKgA/MDZAANA5AC+gKhAKIADQNkAGUAYwBkAJACnAKuAK8A9wKkAPwC0wDUAHgC1wHFAcYBdQJrAGwAAwXaAwEEfwCAAEMD7QJeA2sC3ANvAl8DRwBJA0YARQN8AH0AQABwAm8CRQN9AH4ARABFAHECRQN+AAQDQwOBAAUDXwNwAgkCQQNCA4cAhgCHAEIDVQJZAloDUQJZA1ACXQNuAggCfwAEA34AoQVCBLIFhgKOAmMDZQI0AOMCggBGAwUDRgOCAIMA1QJXAiQB6wJtAjgAyQCNAhEC8QJuAPMCCwJ5AtUA0gDTAPYC9AJxAHIACwJ4AnkCdgJxAPQCVwSRA/MCbwA4A/MCCAOWA/cDcAA4A28AdAB1AAgDcwB0AEcD7wJUAFUACgOKAgkDTwBQAHICYQMQAokCVADvAlMApQN2AvQCkQJpAPICiQIQAs4AjAPuAnICeAAJA3cA/gPHA48CdgB3AAkDdgAJA3UAVgDwAnQCcABxAHYCbADxAnUCbABtAPECTgA2A00AeALUAHkChgLFAMYAzwHSAdsBzgIWARcB/QK8AIICIQMCAQMBdQGiAqECXQNtAusCrwQ6AnQDIwMHAQgBIwOcA8oDDwC2Ag4AVAO2AjYCNQJUA74DswK3AnEDuAI3AnIDMwITALgCOgSFBYYFcwO5AroCcwO6AjoC/QC6ArkCIQMBAQIBuwIhA3QDCgH4AbwCvAL4AfsDVQO/Az4CQgK9AnUDXgG+Al0BdgO+AkECdgPBA0ACJwPEAkQCdwPAAkACWQHAAr8CQgLBAmAB+gFBAsECwwJFBMICxwJJAioD/ANEAngDUwEoA1IBWAHEAlcBeAPEAr8CqANHAlYDQwK4AcUCvgHGAr0BKQPGAkoCJgNPAVABxwImA3kDSQJ5A8AEywJMAkkBwAH9AckC/QFKAskCmgUHBMoCmQHfBEsCSwHLAkoBewPLAsgCTwJYA/4BmQJ8AxkCfQPNAk0CEwHNAswCzwIYARkBzwLOAhgBWQM3BVAEzgLPAn4DggOyBNACUgLQAn8DUwIAAq8DLwPTAlYCWgMBAlUCWgLSAoADNgHTAjUBgQPTAtECggPUAlcCIQHUAtACJgHVAiUBgwNYAgEC1gJbAoQDOQIZANYC/ADXAvsAhQPXArkC9wAyA/YAiQM7BHAEhQMIBF4CXgIIBBcFXgLZAtoC2QL4ANoCWwPbAl8CHgDbAl0C3AIiACMABAJfAtwC3QLeAoYDCQSfAzMDhgPeAmIC7gDeAt0CMAPzAPQA3wLzADADXAPgAmMCJADgAmAC4QIoACkABQJjAuECVQSIA+kDZALiAocD7AI1ADYA4wLsAogD5AJmAokDKgDkAmECLgAGAuUCBgJmAuUC5gILBIoDIAReA9wDaAJnAucCZwLlAOcC4gDoAuEAigPoAuYCzgRsAooDEgOZA5cCiwPqAmwC3QDqAukCOgDrAjkAXQPrAm4CiAPsAm0CNQDsAuMCXgPtAm8CPQDtAmsCCgJzAo4DNgONA5QCVgDvAlUA7wJ0Ao4DWQARA1gAEQNZAFoAbQBuAPECbgBvAPMC8gJ1AlgEkQLyApADVwSlA8IF8QLzApEDcgBzAPQCRwN0AAgDqwP1AncCzwD1AokCeAJ3AvYCdwLSAPYCowCkAPcCpAClAPwCsAOTA64D/gJOA6EDoQM6A/MDOQP4Ak0DfAL5AvoCnwD6AvkCqACpAPsCegL7AqkAfQKSA64D9wL8ApMDvAD9ArsAPQP9AoIClwBOA5YAmAA6A04DgQKhA2QEAwOOAD4DAANkBBAEkgBAA5EAAQNBA5QDBgOHAkYDlAMCA4UCQgNBAwEDjQCOAAMDjgCPAD4DCwUoBDMEYgMRAo0ChwKVAwIFQwMEA38AQgOFAIYABgNCA5UDwwAPAgcDDwKIAgcDCQOWAwgDRwOlA/QClgMJA4oCdQAJAwgDeQB6AAoDewB8AFADyAARAgsDEQKOAgsDkAL+A48ClgIMA5cDZwANA2YAEgKQAg0DkAKPAg4DDgOPAkgDTwRkA58EcQIPA5gDEANcAF0AFgKVAhADjwMRA5UCWAARA/AC3AASA9sAmQMSA+kCzQSLA7MEZAOSApMCSgMUA5gCPAIMARQDQgEVA0EBGgKaAhUDFgOaAksDVAI+ARYDsQEpAhcDuQNpAx8CaAMYA6ECcgEYAywCGQODAYQBIwKlAhkDGgOSAZMBJgKmAhoDrAOoAmwDLQKoARsDrQGeAhwDHgLNA54CtAFFAh0DmgMdA0UCHgOwApsDlAEeA6cCAAAfA5gBLgKwAh8DIAMHAAgAMgKyAiADdAMhA7QCAQEhA7sCBQE0AiIDNAK0AiIDCAE7AiMDIwM7Ap4FJAMMAA0ANQK3AiQDZgElA2UBPgK9AiUDeQMmA8ICTwEmA8cCxAInA1UBRALDAicDwwLCAigDJgMoA8ICQwSABKkDeQNJAscCKgNNAU4BSQLIAioDSAFMAisDTALKAisDfAMsA8wCEAEsA5kCGgFQAi0DUALPAi0DOQEuAzgBnQMuA1MCLwMzATQBVgLSAi8D2ALZAlQETgVQBR8E2AIwAzEDMAP0ADED2QLYAjID2AL2ADID3QKGAwoE8gMPBB4EMwBlAjQDZQLiAjQD5ABnAjUDZwLmAjUDjQM2A+4CTAA2A5QCawB1AjcDdQLyAjcDcAB2AjgDdgLzAjgDOwOcAJ0AOQM7A6ADsAP5AnwCmABOA5cAoAM7A/kCnAA7AzkDPAOmAKcAfQL8AjwDDgLSBHUEoQOBAv4CLwQlBPUDAwM+A6IDPwOUAJUAgQIAAz8DAAP/AkADQAP/Ak8DigBBA4kAlANBAwIDlQNCAwEDhQBCAwYDgQBDA4AAowNDAwUDMgQEA6MDUAOnAwoDpANFAwQDfABFA0QDRgODAIQAhwIFA0YDRwMIA6UD9AJzAEcDDgNIA2EAjwIMA0gDRwCSAkkDkgIPA0kDmQV8A80FtAO8AvsDGgKmA5oCSwOvAwAC7QDdAkwD3QIzA0wDTQOaAJsA+AI6A00DoQNOAzoDlgBOA/4CQANPA5AA/wI+A08DUANEA6cDCgN6AFADfgSkBEEE5APMAn0D8AEdAmoD0QNhBdYD8QEiAm4DugNKBVIDMwJyA/YBtQIjA8oD+QE9Am8D+gFCAnUDvwQqBSkDdwPCA78CTgL+AaoDfwPMBP8BsQR9BOQDTQJ+A7AE/wFSAn8DNwXlA1AEVgLEA9ICgQNWAtMCXwIEAm8EuQJzA9gEYwIFAnAE2QIXBVQEXgMIAmsCDwQbBQcCcAJfA28CigNsAugCcQKYAwkC6QLqAosDcQSIAnMEhQKiA/UD1QN3AswDCgOnA4oCAwUQAmEDowMEA0MDdwQRAngEAQOUAwkF7gKMA+wDDwNPBJgEZgMcAp0CnAK2A2UDewR+An8CkgN9AvsCIAK3A2cDaAOhArgDogJpA6ECNAQYBAAEZwO5Ax8CaQO5A7gDuwOlAiMCSwVqA7sD3wOmAiYCbQM9BT8FbQPcBCcCJgKbA0YFngLNA60D8QFuA0cF8gHgA/wE/QTgAwAFYQQrAvMByQOsApoDvQOyAjIC9QHSAzACvgPABXEDcAOyAr0DNwL3AXwEygOcA9QDOgK7AnQDhQNeAtcC2APKA9QDhAMyBXwEvANCBVUDQQLAA3YDQQL6AcADswNFAkYCdgPAA8EDvwLCA3gDwQMEBXcDRALDA8MCwwLDA0UEewPIAuIDawWaBXsDLAR6AwcESQLiA8gC4gOmBGwFzQJ9A8wCfQTNBeQDTQLOAn4DfAPMAuQDUAJQBM8CfQOwBIwE0ALUAoID7gEbAgYExAOAA9ICWQKAA1oDnQPRAi4DxANaA4ADVwLVAoMD5gOCA1cC1wPEA9MD/wOdA68DAwJ/BFsCigTYA4gEjgUIBB0EWwNfAm8EngNiAt8CVgQGArMFZQJVBOICpQVmAlYEHAWRBdMFBwJqAp8DZgIGAlYEYgKeAwcFCwTmAh0FbwLcA14DHwVdAwgCXwNlBBkExQOMAwoCtQREBIME7AONA+4CFQJtBGQDjwMiBAYFCgKOA8UDyANGBBYClwMWApYCkQPHBVgEsQMLAtYAVwTzAnYCWASQA/ICxgMMAmUDoAP4AjkDrgP8An0CxgP9A5IDhQIDA6IDlAP1AyUEJQQwBAkFowMFA/YDRAOkA/kDYQOrA9UDxwMMA48C7QPGBccFDwOSAk8EXwMZBNwDIQTOBIoDlwKZA+8D6gRFArMDAwQqAisC8AOwAi4CawOmAt8DnAWeBVUFVAP2AXIFSwOaAqYD0QKdA8sDDgQwAxkFTgUfBC0ECQTdAgoEaAJbBGcCkwP8Aq4DsAOgA/kCOgP4AvMDEAT/AgAD/wIQBCQEhQL1A5QDAgUFA4cCpANEA0UDNwQyBPYDYQPVA9oD2gPVAxIFsQMsBS0F7gEGBBwEgQPRAssDpwNEA/kDEgXVA8wDVgPEBagD+wFDAqgDnAQsBGwEBwR6A8oCUQO+BFgDzwJQBH4DdwJ4Ag8FiQKrA2EDrANsA84D9AEtAqwDngKtAxwDJwKtA20DvAU/BK0FsAN8ApMDpgP/A68DUwKvA50DkgP9A64DewTDBT8EEwOCBOsBlwMMA8cDrAPOA/QBzgPzBLID0AP5BKgDvwPyBHUDtQP4ATwC+gT1AXADzQVnBWkF+AG1A/sDHAK2A5wCxgOSAwwCUgPwAboDYgUYBDkEwQXWAxcDyQMpAqwCtwNMBWcDOQQYBDQEpQK7A2oDSwVjBQ0FbgP9BEcFzQNtA60DAwRiBG8DdQO9Ar8DtwK+A3EDKQRWBVgFcAVyA28FVANyBXMFegUFBJYE7wTsBO0ElwTvBPEEwQN3A0ACFwQEBQUFswP7AfkEwwP8AyoEdwMEBcID/AN4A8IDwwOpBEUEgQPTA1YCgQPLA9MDBgWOA3QCIgQNBMUDZgPUBbYDuwX9A64FkQT+A5IEjwOVAkYE0AQsBUQELgTsAw0EbwMFBLwDwQUYBNYDdAXUA5sF2AM0AsoD1wPTA10E0wPEA1YCSgR4AgsCpQMIA/cDYQUeAtYDfAXOBUcF/ARuAygC8AObA7AC2wMuAgAA6gETAhUFqgSEBKkEwwNEAvwDnwLWAx4CnwIXA9YD0gP6BPsETgTbAzACIQUBAloD1wNaA8QDfARvBTcCigS0AtgDdwLVA6sDSgTMAw8FKQLBBRcDwQXJAwAE/wNdBMsDywOdA/8D2APUA4gEtAI0AtgDigL4A5YDFAQxBCYECwUmBKcDAwVeBBACTgQwAtIDLgJaBPADZQQCBBkECwQhBIoDjQPsAzYE7wMTA5cCBARoA7gDmgMaBMkDywX4BEYFRQVsA94E+ATfA0YF3ARsAycC4QTjBOYEkASCA+YDeQNFBKsEgASBBEoC4gNsBWsF6AQsBGsEsARRBIwEUQN+BL4EsgR/A9ACfQOMBOQDjQSOBCIFjQSPBOYD2ASFA7kCngMwAw4EiAUfBFAFVQS0BeICuQXTBawFpgWoBYgF4gK0BYcDCAXoAwoEaAIbBVsEIARpBB8FDQTsA4wDDQQ1BC4EwgX3AxMEFAURBRMFSgQTBREFLAWxA0QE1wSzBM4E7wOoBKcELgLbA1oERAXwA1oE8QNUBBgFcARcA2MCHgQPBJ8DuQWsBV0DlQWwA7oFlAUeBfMDlAWWBR4FdQR2BIICPgMkBKID9QOiAxEECQWVAwEDuAQ3BKAEMQSWA/gDMQQKBfcDJgT4A6cD+AMmBDEEMgQoBKQDXgRiA4sC6gFMBBQCVAVOBFIFtQNKA9IFFgT7A7UD/APCAwQF/AMXBCoE1AXGA7YDewRmA34CEgKQA/4DkgTuA1wEGgJoBKYDXQTTA8sDlwTxBEIFBATeA2EEJwTaA9kDkwQzBJQEpwSoBFkEzQTvA5kDYgQDBN4DbwMqAgMEagQrBJUElQQ4BGMEKwQ0BDgEGgR6BZYEGwQbAnoD4QM8BQYEmgXKAkwCGwThAwYEHQQIBIUD5wNUBBcF3QIJBDMDCQToAx4EhgMHBQgFCQQKBOgDHQXmAmcCIQQLBJMF3ANmBCAEmgTXBGYExQMGBSIEIwQuBDUEGQUwA9gCLQQfBAcFHgSfAwkE8gNbBBsFZAQAA4ECEQQkBPQDvQTTBKIEJQQvBBIEcQRgA4gCegQ3BLgE2QPaAxIFVwTCBe0DKAT5A6QDJAXaAycEFQQyBDcEAQRfBF4EVAVWBYoF+wMWBCkEwQMFBQQF8ATtBLMDAAQ4BDQESgW3A1IDXwMJAmUEZgQZBAIEYgTeA2MEyQMaBAwF4wMsBAcEegMsBBsEkASyBIIDjQTmA4MDrwR0A4sEWwJ/BIQDiAWoBbUFXgWQBbcFLQQHBZ4DngMOBC0EZgTcAxkEIAQMBGkEkwULBOsDmgRmBAIERwSPA0YENQRHBIYEsQPrAYIELgQ2BOwD/wIkBD4D9AMkBBAELwT1AxEEJQQSBDAECwWnA/kDFAQnBDEEJwTZAzEEFASTBCQFpAMEAzIEMwQoBBUE+gNZBYkFVwUWBVMFFwTQAyoEKgTEBaoEagQEBLgDuQNnA0wF4wNrBCwE4QMbBJwE8QN/BQ4EpAVPBYIFNQQNBCIELgQjBDYEoQS5BHIEcgTRBNIEKAUpBbsElQMwBLcECgUxBNkDlgMxBPcD9gMyBKMDFQQoBDIEeAR5BD4EFAQmBAsFOAQABAwFNAQrBDkERwQiBI8DhgRHBEkEngS1BIMEjQM2BG0EtwRuBKAEdwRjA44COASWBGME3gOVBGMEfQVqBH4FTQVLBbsDgwU7BKQFGAXnA40F6gNQBYcFTwUOBU4FdAQ+BLgEoQQSBC8EcgRgA3EEdgQ9BLwEXgRfBHkE9gOgBDcEdgQ9A4ICrgW8Ba0FMgWEAzMFrgTEBMUEUQPtAX4EpAR+BO0BWwWGBYUFrwSLBMYEqQNrBGoFgQQpA0oCpwSDBBMDhgTCBCMEqQTDA6oEeQPCAkUEFgJGBJUCRgTIA0cESQRHBMgDNQQiBEcEhQRJBMgDkQTHA/4DyAOsBIUESQRIBIYEEAVRBbEDEwQKBRIFbQPNA4cEhwTNAyAFWgRdBfUEpARoBWYFTQSIBIkExASLBE0E0gNSBU4EWgUaBVQFZANPBJICTwTdA5gEWQNQBFACUATlA8cEsATIBHkF1QSlBMkEpgNnBP8DnQQ7BTwFmwS0BI8EnASdBOEDGAVUBOcDGQXxAw4EiANVBGUC6QOnBbQFswUGAocDVgTqA6UFpQNXBHYCkQNXBO0DkQNYBHUCWATuA5IEnwTdA08EEwODBIIEXAVOBBoF9QTzBPYEHAVbBPIDHQXrAwsECwJRBUoELwVtBVwEIwX/A2cEXQQjBSIFEAJeBIsCFAQzBJMEMwQVBJQEXwR6BHkEiwPNBOkCZQSZBAIEYQTzAWgD3gMDBGEEBASVBN4DbwNiBAUElgQ4BBoEBQRiBGMEHgWhA/MD9AMQBGQEmAOYBGUEZQSYBJkEAgQlBZoEIARmBAwEmwRnBBwEIwVSBCIF7gFoBBoCZwRoBBwEIQSTBZIFHAXrA1sEuQN+BbgDtwNKBUwF4wMnBWoFqQPfBOAEqQPgBGsE4gTjBOEEngRtBDYEZANtBJ8EEgQpBSgFPARzBHQEzwUEAlwDWwNvBDoEiQNwBAUCXANwBDsEcwSIAg8CcQQ8BLoEKQWhBLoELwS5BKEEdARzBGMDcQRzBDwEdARjA3cEdARuBLsE0gQOAmADdQQ9BHYEvAS9BKIEPQN2BKMEEQJ3BI4CdAR3BD4EeQR4BGIDdwR4BD4EXgR5BGIDlAR6BF8ENwR6BBUEPgR5BHoEwwUNAj0DewQ/BLwFhAN8BPcBfARABG8F5AOMBLEEZQVBBKQEpATtARQCvgR+BDYFsgUDAlsDfwRCBDMFqQOABP0BgARDBIEEQwSmBIEEvwQpA4EE7wOnBBMDsQOCBEQEgwRZBJ4ERASCBIMEVgP8ASoFqQSrBEUEhQTHA5EESQSFBG0FwgSGBEgEIwQ1BIYEHgJhBc0D/AT9BG4DiQSIBNQDigSIBE0EcQV0BW4FMQUwBUAEiwSKBE0EigR0A7QCTQTFBMQErwRzAzoCfQNNArAEjARRBLEEjgSNBIMDjwSNBFIEIQWDAwEC1wNdBCIFUgQjBZsEjwRTBJAEjwSQBOYDkARTBLIEkgT+A5ADhQSRBFwEkgSQA1gEXASRBJIEXwQBBJMEJAWTBAEEegSUBBUEkwSUBF8EagSVBAQEKwQ4BJUEGgTuBHoFBQRjBJYE7ATuBJoD6gSaA0UCmASYAw8DmATdA5kEmQTdA7YEJQWZBKgEswSaBGAEswTXBJoEnQTbBDsFjwRSBJsELAScBBsEnQScBGwE4ATiBOQEtARTBI8ENgQjBM8EWQSZBLYEbQSeBJ8EtgSeBFkEtwSgBPYDoARuBLgEuQQvBBEEugShBHIEHgWvBWQEZAShAx4FvASjBHYElgXRBa8FaAUUAkwEZgUmBWUFQQRnBcoEyQSlBMoEJwWmBEME4gPABKYE7wPNBKgEWQSDBKcEJQWoBGAEWQSoBJkEqgTDAyoEqQSEBKsExAUqBNADhASqBMQFKwXBBIQESQLABOIDFgKsBMgDxwOsBJcDwgTDBK0ELAXQBK0EMgU1BTEFHQTUBHUFiwTEBMYErwTGBNQEfgPHBLAEsATHBMgEyQSxBFEEygSxBMkEsgRTBNYEfwOyBMwEzQSzBGAEzgSzBIsDOwWbBBwE5wRsBOQEzwSeBDYE0AQjBK0E3QOfBLYEngS2BJ8EtwT2AwIFtwQwBCgFdAS4BG4EegS4BD4EEQT0A9MEuQS9BNEEcQS6BHIEugQ8BLsEdAS7BDwEuwRuBCgFvQS8BD0EvASiBNEF0QS9BD0EvQS5BNMENgV+BEEEvgSlBDkFpgTABMEEKwVWAyoFeQOrBMAEwASrBMEEhATBBKsEpgTBBL8EwwTCBEgEIwTCBK0ESAQvBcMEXATuA8oFxQRNBIkErgR3BcQEMAXFBIkEMQXFBDAFNAV3BTUFrwTUBHMDUATHBH4DxwTlA8gENwU4BeUDOQXVBDoFeQVRBLAEQAXVBMkEpQS+BDYFfQSxBMoE2QTaBNsEnQTnBNkE1gTMBLIEywQ4BTcFzQRgBKgE6QLNBJkDzgSLA2wCzgQhBNcE0ATPBCMEngTPBLUERAS1BNAE0AS1BM8E0gTRBD0EuQTRBHIEdQTSBD0EcgTSBGADEQTTBLkE0wT0A7AFdQXUBMYE2AQdBIUDeQXlBEAF/gE6BaoD2gRTBLQEzATWBMsEIQQMBNcEZgTXBAwEcwPUBNgEHQTYBNQEywTWBNkE1gRTBNoE2wTaBLQE1gTaBNkEtASbBDsF2QTbBJ0EPQVtA4cE3AQ/Bd4EPQWHBD4F3ATeBGwD/wTeBAAF4ANrA/4E4ATfBFcDSwLfBKkD4gTgBFcD4ATkBOgEVwPjBOIE5wThBOkE4wRXA6oD5ATiBOEEqgPlBOME6QRBBecE5wTkBOEE5ARsBOgE5QSqAzoFOAV4BeUD4wTlBMUFeAXlBMgE4QTmBOkEbATnBJ0ELAToBGwE4AToBGsEywRBBeYE2QRBBcsE7QTqBLMD7gTsBJcE7QTwBOsE+gHyBMADmgPqBOwE7ATqBO0E+QTwBLMD7QTrBO8EQwV6BZcEmgPuBBoE8QTvBOsElwTsBO8E0AMXBPAE8AQXBEkF6wQFBUgF8QS/A0IFvwPxBPIESAXyBPEE9gTzBM4D9ATLBUQF9AT2BPcEywVGBZsD2wNcBVoEzwPzBPUE9wT2BM4D9QT2BPQERQXOA2wD3gTdBAAF9AT3BPgEAQXeBP8EqAP5BPsB8AT5BNAD+gS9A78F9QH6BNIDsQW/BcAFzAUpBFgF8gH8BCgC/QT8BOADPgX9BN0ERwVTA/EB+AQBBd8DAQX3BEUF4AP+BP8EAQX/BP4E/QQABd0E4AP/BAAF3wMBBf4E9wQBBfgEtwQCBZUDBQMCBfYD2gMDBWEDXgQDBQEEwQPAAwUF/AMEBRcESAUFBcAD6wTwBEkFjgMGBcUDjwMGBXQCCAUHBR8EBwWGA2ICCAUfBIgFhgMIBQoEJQQJBZQDlQMJBTAECgXZAxIF9wMKBRMEKAQLBfkDFAQLBTMEyQMMBQAEGgQ4BAwFDQVKBUsFKwRqBH0FTwUtBH8FiQOHBaMFdwIPBcwDeAJKBA8FEAUtBS4FxwXGBcoFzANKBBEFUQUTBUoEzAMRBRIFEgURBRMExgXIBckFEQUUBRMEyAUUBRMFwgUUBe0DzwNMBBUF6gEVBUwEUgXSA1MFVgUpBIoFXgIXBdkC5wMXBQgEjgVbBY0FggWABYEF2AJUBBkF8QMZBVQETgRUBRoFXAVdBVoEBwIbBWgC8gMbBQ8EHAXyA5AFkQUcBZAFZwJbBB0F6wMdBVsE8wOVBZQFHgWWBa8FCAJeAx8FIAQfBV4DYgUgBWEFSwVNBWMF1wMhBVoDgwMhBY4EjQQiBVIE1wMiBY4E/wMjBV0EmwQjBWcE2gMkBQEEFAQkBScEmgQlBWAEAgSZBCUF0gVpBZgFQQRlBWcFagUnBUMEJwXjA2sFtwQoBW4EEgQoBTAEoQQpBRIEugS7BCkFKQMqBfwBKwUqBb8EwQQrBb8EVgMrBYQErQTDBCwFLQUsBcMELgUtBcMEsQMtBRAFLgXDBC8FygUuBVwEbQUvBUgELgUvBVwEcwVxBW4FbwUwBXAFMgUxBUAErgTFBDEFfAQyBUAEfwQzBYQDMwVCBKAFMQU1Ba4EjwVbBY4FNAV1BXcFMgUzBTUFNAU1BTMFQQTKBDYFpQQ2BcoEWQPMBDcFywQ3BcwEywTmBDgFeAU4BeYEvgQ5BVgDpQTVBDkFWAM6Bf4B5QQ6BdUEPAU7BRwEtAQ7BdsEBgQ8BRwEnQQ8BeEDPgWHBEsEPQXdBD8FewVHBf0E3QQ9BT4FPwXcBG0D3QTeBD8FyQRRBHkF5QTVBEAF5wRBBdkE5gRBBekEVQNCBb8DQwW8AwUElwRCBUMFvANDBUIFWgT1BEQF9AREBfUEAQVFBd4EzgNFBfcEJgJGBd8DywWbA/ADewX9BD4FewV8BUcF8gRIBcAD6wRIBfEEFwQFBUkF6wRJBQUFSwVKBboDTAVKBQ0FagNLBboDuwMjAs4FogV9BUwFuAN+BWoEYgVkBSAFYgVjBWQFTwVOBS0EUAVOBQ4FfwXxA4AFfwWABU8FhwVQBQ4FiAXoAwgFsQNRBQsCEwVRBRAFUwXSA/sEUgUWBVQF+wRVBVcFFgVSBVMFVgUWBVgFVAUWBVYFdAWbBZ0FzAWeBbQDWQUpBIkFWQWKBSkE+wRXBVMFzAVYBVcFFgVXBVgFVwVVBcwFlwUmBWYFzwOLBakF+gOXBVkFjAX1BF0FdgWPBXUFhQU6BIQFTgRcBdsDXQVcBRoFWgXQBRoF0AWLBYwFkAUeBLcFqwXpA4gDXwVpBJIF6wMcBV8FsAOuA7sFowTRBa0FYgVhBdEDzQNhBSAFGARiBdEDYwViBTkEYwU5BKIFYwVNBWQFTQVLBGQFhwRkBUsEZgVlBaQEZwVlBSYFpAQUAmgFJgWXBfoDmAVpBSYFygRnBX0EqQVoBUwEWgWKBbgFmQVKA5gCaQWZBc0FqQNqBUME4wNqBWsE4wMHBJoF4gNrBXsDpgQnBWwFawVsBScFSQRtBUgEXARtBYUEiQR0BXEFbgWdBbEFbwVyAzcCQAQwBW8FcQVwBTAFcwVyBXAFMAWJBHEFdAWJBNQDcgNyBfYBcAVxBXMFvQVuBbEFvgNUA3MFmwXUA5wDnQVuBXQFdwV1BcYENAWgBXUFoAV2BXUFoQVbA4YFxAR3BcYENQV3Ba4EeAXmBMUF5QN4BcgE5QR5BcgEyQR5BUAFlwR6Be4EBQR6BUMFPgVLBHsFfAV7BUsESwRNBXwFTQW7A84FogVMBQ0FOQQrBH0FuQNMBX4FfQV+BUwFDgR/BS0EgAXxAxgFGAWNBYEFgAUYBYEFzwWDBYQFgAWCBU8FgwWCBYEFOwSjBaQFhAWDBYEFOwSDBVwDhQWEBYEFOgRvBM8FjQWFBYEFhgVbBXYFoQV2BaAFWwM6BIYFowWHBQ4FiQOlBYcF6gOmBVAFUAWmBYgFKQQWBIkF+gOJBRYEuAWKBVkFVAWKBVoFzwP1BIwFlwWqBbgF0AWMBV0FzwOMBYsFjgWNBecDjQVbBYUFCASOBecDjgUdBI8FdQWPBR0EWwWPBXYFHgSQBfIDkQWQBV4FXgWrBZEFqwWIA6wFaQQMBJIFIQSSBQwE6wNfBZMFkgWTBV8FlQXzA6ADlgWUBWAFsAOVBaADYAWUBZUFrQWWBWAFlgWtBdEFZgVoBZcFaAWpBaoFJgX6A5gF+gMWBNIFfAOZBRkCaQVKA5kFewOaBUwC4wOaBWsFnAOcBZsF+wS+BZ8FngWcBZwDnwWcBVUFmwWcBZ8FwAW9BbEFIwOeBZwDtAOeBTsC+wSfBVUFmwWfBZ0FMwWgBTQFoQWgBUIEQgR/BLIFhgV2BaEFYwWiBQ0FOQR9BaIFpAWjBQ4FiQOjBTsETwWkBQ4FpAWCBYMFpQWJA2YC6gOHBaUF6gOnBaYFtQWoBbcF6gNWBLMFtwW2BV4FpwW2BaYFtgWnBekDzwOpBUwEqgWpBYsFiwXQBbgFaAWqBZcF6QOrBV4FiANtAqwFXQMfBbkFkQWrBawFrgWtBWAFowStBT8EugWuBWAFrgX9A7wFogSwBa8FrwWwBWQE0wSwBaIEZASwBfQDnQW+BbEFvgW/BbEFAwKyBX8EWwOhBbIFtAWzBYcD6gOzBacF6QO0BVUEswW0BacFHgToA7UFiAW1BegDXgW2BekDpgW2BagFtQW3BR4EtgW3BagFlwW4BVkFiwW4BaoFXwXTBWkEuQVpBNMFlQW6BWAFuwW6BbAD/QO7Ba4DugW7Ba4F1AX9A8YDvAXUBXsEvgNzBb0FbgW9BXMFnwW+BZ0FvwW+BfsE+gS/BfsEvwW9A8AFwAW9AzICwAW+A70FyQPBBSkCGATBBQAE9wPCBaUDFAXCBRMEPQOjBMMFPwTDBaMEqAPEBdADhATEBVYDeAXFBeUE5gTjBMUF7QPIBcYFEwUQBckFWATHBe4D7QPHBZEDFAXIBe0DyQXIBRMFEAUuBckFygXJBS4FxwXKBe4DyQXKBcYFRAXLBfAD+ATLBfQEngXMBVUFKQTMBbQD5APNBXwDZwXNBX0ERwXOBVMDTQXOBXwFBALPBW8EgwXPBVwDGgXQBV0FuAXQBVoFvATRBaMErwXRBaIEaQXSBUoD+gPSBZgFHAXTBV8FrAXTBZEFewTUBWYD/QPUBbwF",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"Z9LZDQAAytLeDQAALdPsDQAAjdMGDgAA6dMtDgAAPdRhDgAAiNSjDgAAydTuDgAA/dRDDwAAJNWfDwAAP9X/DwAATtVhEAAAUtXFEAAATtUoEQAAP9WLEQAAJNXrEQAA/dRGEgAAydSbEgAAiNTnEgAAPdQoEwAA6dNcEwAAjdODEwAALdOdEwAAytKsEwAAZ9KwEwAAA9KsEwAAodGdEwAAQdGDEwAA5dBcEwAAkdAoEwAARtDnEgAABdCbEgAA0c9GEgAAqs/rEQAAj8+LEQAAgM8oEQAAfM/FEAAAgM9hEAAAj8//DwAAqs+fDwAA0c9DDwAABdDuDgAARtCjDgAAkdBhDgAA5dAtDgAAQdEGDgAAodHsDQAAA9LeDQAAa9C8D0gC5tMRD0ECHdBGEBkCRNBQD7oBXdHIDkQCkNLwEk0C4dKgDk0Cg9OeDgQCWdQMD7cBi9RMEE8CH9DvECgCytDvDgACjNFeDr8BOtJCE9ABH9GhEjwCQtQNEj8CcdPBEkgC7NI6E8oBPNJ8DiwChtStDxAC5dSYENABa9DNEUQC5s9LEbIBl9EDEw0Cr9C5ErcBWdR9ErgBo9STERIC3NPqEr0BlNI8DrUBRNA6EroBX9BVEWUCD9K+EoQC0tNfEmgCStT1EJ0Cz9AvEmcCAtGoEBEDHNF+EfoCNdNGD9ICSNGlD+gC5tLXESkDdtEPEugCg9JSEucCoNOmEfkCwdPXD94CZdJHD/cCFNJIEWADztI2EFoDxdFBD9oCDtL8D0kDEtMDEVUDRdKhEGwDD9LmESIDqdOSEBoD",t:"KQAzACgATgBGADoASABNAFIAJwAoADMAMAAyACcAPQAaAEcAPgBYAEcAJwAyACYAJwAzADAAIQBGAEUALQAuADwAOQBbAEMAPAAvAEIAPAA0ACwAKwA7ACoADQAOAEoADAANAEQAPAAsAC0AOwAsADQAOAAIAEMARQBGAE4ANQBBAD0AIwBGACIAOgBGACMABwA4AAYAJgAyACUATQAhAEUAIQAiAEYAJAA6ACMAPgBIAFIAMgA6ACQABQA4ADEATQAgACEAHgBIAB0AAQBMAAAAKwAsADsASAAcAB0AGwBHABoAMQA4AEMAVQA2ADcARwAcAD4AWwAxAEMAMgAkACUAKQAqADMAAABMAEIATAACADYAAgADADcAFQBBAEAANQBAAEEANwADAAQAMQA3AAUANQBPAFkAUQBEAEoABAAFADcAEABJAD8ABQAGADgAOQBDAAoATwA1AD0AHABIAD4ACAAJAEMARAALAAwAGQAaAD0AQgAvAAAACgALAEQAGwAcAEcAOwAwADMASQBQAD8ARAA5AAoAQABLABUAFQAWAEEACQAKAEMABwAIADgAFwBBABYASwAUABUAVQA3ADEAPABCADQAAgA3ADYAQQAYAD0AEQBJABAAGABBABcAMwAqADsAOwA0AFYAFABLABMAEQASAEkAMgAwAFMAVwBaAFAATwA9AEcAGQA9ABgAEAA/AEoADgAPAEoALgAvADwASgAPABAAVQBcADYAVQAxAFsAHgAfAEgATQAfACAASwASABMASQBLAFAAPwBaAEoADQBKAEQAUABLAEAAEgBLAEkAAgBMAAEANgBCAEwATQBFAFIASAAfAE0AUwA6ADIAMAA7AFYAWABSAFQAOgBTAE4AQAA1AFkAOQBEAFEAYwBZAE8AVABSAEUATgBUAEUATgBTAFQANgBcAEIAVwBQAEAAYABfAFwAUgBYAD4AYQBdAGIAUwAwAFYAXwBCAFwAVwBZAGMAXQBUAFMAUABaAD8AWABUAF0ARwBYAE8AYwBPAFgAQABZAFcAVwBhAFoASgBaAFEAUQBkADkAWgBhAGQAVQBbAF4ANABfAFYAYABWAF8AXgBcAFUAOQBkAFsAUwBgAGIAQgBfADQAYABcAF4AYgBgAF4AUwBWAGAAXQBhAFcAXgBbAGQAYQBiAF4AUwBiAF0AWABdAGMAVwBjAF0AWgBkAFEAXgBkAGEA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"uMvPDQAAG8zUDQAAfczjDQAA3cz+DQAAN80mDgAAi81bDgAA1c2eDgAAF87nDgAATc47DwAAdc6VDwAAkM71DwAAn85XEAAAo866EAAAn84dEQAAkM6AEQAAdc7fEQAATc46EgAAF86NEgAA1c3XEgAAjM0ZEwAAOM1PEwAA3sx4EwAAfsySEwAAHMyhEwAAucumEwAAVsuhEwAA9MqSEwAAlMp3EwAAOspOEwAA5skZEwAAm8nYEgAAWcmOEgAAI8k7EgAA+8jgEQAA4MiAEQAA0cgeEQAAzMi7EAAA0chYEAAA4Mj2DwAA+8iWDwAAI8k8DwAAWMnoDgAAmsmeDgAA5cldDgAAOcooDgAAk8r/DQAA88rkDQAAVcvUDQAA3Ml4Dz8Ck814Dz0Ck8lDEEgCbcmTD7gBxskID74B+MqnDkgCesymDkkCTM3rDgkCAs6SD7sB5M2REEkCo8l9EUgCOcmPEMgBXsq+DgQCNMtEDscB4MxxDroB4stsDh4CLs42EMkBNs7nEM0Bk839EUICB8o1EkMCbsnjEb8BQclAEcgB982IEQsCqs1tErcBeszPEkgCtMq2EkYCBcqpEr0BE826EgUCPcwyE8QB4cogE78Bj8v4EjoCyMneEJACd8uwDnICns0NEIACtM0REXwC/MsLD8sCJcueDyADqMznEfUCNs2ZEPICssyRD/cCq8plERoDgcpJEBcDBs1KEQQD1Mv+EG0DhcpkD7oCYMsJEgUDYcrfEAkDH8u4EF4DvMsvEFoDcMyDEE0DuMoNEtACUMtjEU4DC8xBEukCFMypDygD",t:"KgA0ACkATwBFADsAJABFACMANAAzACgAKAApADQAEgATAEcAQQAOAEYAKAAzACcAMwA0ADAAQgBaAEYALgAvAD0ASwATABQASwAVAEgAJwAzACYALAA8ACsAOgBDAEQASQBNABwALQAuAD0APAAtADUAQwBYAGIAHwBEAEMANgA/AAIAOwBFACQAJQA7ACQAMgA7ACYAPQA1AC0ARAAhACIAIwBFACIAUABTAFQABwA4ADEAJQAmADsACQA4AAgAHgAfAEoAHwAgAEQAJgAzADIAMAAyADMARAAgACEAHQAeAEoAAQACAD8ALAAtADwASgAcAB0AKgArADQATQAbABwARAAiAEUAOQBAAEEAFAAVAEsABAA+AAMADQAOAEEAOAAKAEAABQA3AD4ANwAGAAcAPQAAAD8ANgBTAD8ABgA3AAUAQAA5AFEABwAxADcAXAA0ADwABQA+AAQAPwAAAAEAQAAKAAsAQQAMAA0ANAArADwANQBUAFwADABBAEAALwAAAD0ABwAIADgANwA2AD4ASwBCAEcAFQAWAEwAFgAXAEwACQAKADgANgACAD4AYgBdAEkATABIABUAPwBQAD0AUQAxADgANwAxAFcAPQBQADUAGgAbAE0AQABRADgATwA7ADIAQwBKAB8AEABHAEIARwARABIAEAARAEcADwBGAA4AQgBVAFoAUgBBAEYAEABCAEYACwAMAEAAOgBEAEUAAwA+AAIADwAQAEYAUwBQAD8AGAAZAE4ATwA6AEUAOgBPAF4AGABOAEwAQwBJAEoAHABKAEkASwBIAFUARwATAEsAFwAYAEwAGQBNAE4ATQBJAE4AGQAaAE0AWwBhAFoASABMAE4AMABcAFkAWABDADoAVgBXAFEANQBQAFQAUgA5AEEANwBXADYAQgBLAFUAOQBSAFYAUgBaAFYAMAA0AFwANgBXAFMAWQAyADAAZABOAF0AVgBRADkAVQBbAFoAZQBTAFcAUQBXADEAWgBhAFYAWQBPADIAXQBOAEkAVABgAF8AOgBeAFgAWgBSAEYAZABVAEgAWABeAF8AXwBgAFsANQBcADwAWQBcAFQAYwBdAGIAZABbAFUATwBZAF4AXwBeAFkAVABfAFkAXwBbAGMAZQBUAFMAYQBXAFYAWwBgAGEAYQBgAGUAQwBiAEkAYwBiAFgAXwBjAFgAZABjAFsATgBkAEgAZABdAGMAYQBlAFcAVABlAGAA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}],wa:[{p:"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",t:"RQCQALoAggAAAAEABgAHALYAkgCBAIIAgQCSAIQAPwBAAIMAegB7AIUAhACRAIAAdAB1AIYAlwCFAHsAkQB+AH8AewB8AJcAgQCEAIAAgACRAH8AbgBvAIcAlwDrAIUAiACgAOAAegCWAHkAhQCWAHoAbwBwAJ8AYwBkAIkAwAB4AJUAXQBeAIoA7ACGAJsAdwCbAHYAZABlAKcAmwCGAHUAaQBqAIgAfQCXAHwAdQB2AJsAAgADAJMAIAAhAMQAVwBYAIsAcwB0AJoAkgCTAIQAAgCTAJIAtQAFAAYAwQAbAMIAmgB0AIYA1wAZABoAmADBAMIAtgAHAI4AxADYACAAcgBzAJoAsgBVAK0AmQBxAHIAUgCxAFEA3gDfAJkAmQCfAHEArADQAPMAEwDTALQAbgCeAG0AuAAQABEAoABsAJ0AnQBsAG0AvADrAJcAhwCeAG4A9ACxAIwAawCgAGoAWABZAK8AAQHEAJwAXgBfAKsAuwBHAEgAaQCjAGgAlwB9ALwAZwCiAGYAZwBoAKMAjAD5APQAggABAJIA4QDjAKIABADUAAMAYwCmAGIAiQCmAGMAAgCSAAEAogCnAGYAfgCRALwAFgAXAJQAYQClAGAA/ACFAOsA5QClAOIApQCrAGAAvwAXABgAhQCVAJYAXQCqAFwAvAB9AH4AqQBaAFsAWwBcAKoAlQB5AJYAigCqAF0AeQCVAHgAYQBiAKYA1AAFALUAHAAdAJgA5ADmAKkA3gCZAJoAVwCuAFYAiwCuAFcAwwAdAB4A3gCaAIYAUwCyAIwAeADAAHcAUwCMAFIAUwBUALIAcgCaAJkASgBLALAAhwCfAN8AIgAjAJwAUACNAE4AhwDfAPoATgBPAFAAUQCNAFAAxQAjACQAhwCdAJ4AjQBNAE4AcQCfAHAAjQDSAE0AsABLANIA3wCfAJkAjACxAFIAnQBtAJ4ASwBMANIAoACIAGoAWgCpAK8AmwDAAOwAaQCIAKMAkQDqALwAjgAHAAgAswCOAAgAswAIAAkAmwB3AMAAjwC3AAsAvwDXAO0AwACVAOwACQAKALcADAAOAI8AvQAVAL4ADQAOAAwAFQC9ABQAlAC9AL4AjwALAAwA1wAaAMEADwCPAA4AEACPAA8AjgDoAAABuACPABAA0QD3ALsA6gCRAIQA1QC4ABEAFgC+ABUAgwBEALoAFgCUAL4A0ACsADoAuQDWAPUAswC3APYASQDRAEgA1QATALQACAGUAO0A1wAYABkAwQAaABsAjgCzAOgA7QCUAL8ACQC3ALMA1QARABIAHADCABsAHACYAMIAtQAGALYAwwCYAB0A+ACTANQAjgC1ALYAwwAeAB8AuADoAPYAvwCUABcAbwCfAIcA6gAEAbwA2QDEACEA9gC3AI8A0wATABQA2ADuAMMAJwDHACYA5wCyAK0AxQDvAJwAjQBRALEA9ACwANIAxQCcACMAVQCyAFQAJwChAMcACwC3AAoAJAAlAMUA7QAVAQgB2QAhACIA6QC7APcAKQAqANoALQDKACwAjACyAOcAyAChACgAWgCvAFkA5gCvAKkAyQCkAAYBywAvADAAiwCtAK4AMwDNADIAiwDmAPsAVgCtAFUAzAAxADIArQBWAK4ALQCkAMoA4ACgAJ0ASgDRAEkAyAAoACkARQBGAJAAuwBGAEcAJwAoAKEARACDAEMARQC6AEQA4QCjAIgAQgBDAIMAywCkAC4ApwCJAGQA5ACKAOUAiADgAOEAOgA7ANAAKwAsAMkAMwCoAM0A5QCrAKUAzgCoADQAWwCqAKkAYACrAF8AzgA1ADYAWACvAIsAiwCvAOYA3QDPADgAzgA0ADUA5ACpAKoA3ADyAM4A5ACqAIoA3QA4ADkAPQC5ADwA4wCnAKIA1gA9AD4AYQCmAKUAZgCnAGUASgCwANEAPQDWALkAqwCKAF4AQQCDAEAAywAuAC8ALQAuAKQAQgCDAEEApQCmAOIAgwC6APUA4gCmAIkAPwDWAD4AMwA0AKgAPAC5ANAAOQA6AKwAZwCjAKIAkABGALsABQDUAAQAwQAFAe0AbACgAGsA2AAfACAAxgAlACYA7wDFAMYAowDhAKIAJQDGAMUAoQDGAMcAxgAmAMcA2gArAMkAyADaAPAA8ADJAAYB2gAqACsApADJAMoAyQAsAMoA2wAxAMwAywDbAPEA8QDMAAcB2wAwADEAqADMAM0AzAAyAM0AzwDcADcANwA4AM8AzwCsAAIB3AA2ADcAPADQADsA8wDQALkA0QCwAPcAuwBIANEATQDSAEwA9ACNALEAFAC9ANMAvQC0ANMA1AC1APgAAwDUAJMAEwDVABIAtAC4ANUA9QA/AIMAkAD1ALoA7QDXAMEAGADXAL8A7gDYAMQAwwAfANgAIgCcANkAnADEANkA8ADaAMkAKQDaAMgA8QDbAMwAywAwANsA8gDcAM8AzgA2ANwAOQCsAN0ArADPAN0AhgDsAP0A7gCYAMMA/QAKAd4AnADvAAEBhwD6AJ0A8AD+AKEADQHgABEB8AChAMgA4gCJAOMA8QCkAMsA4wASAQ8B4wCJAKcA5QCKAKsA8gCoAM4A5QATARABzACoAAcBAgH7ABgBrADzAAIBiwD7AK0A6QCQALsAuAC0AOgAvQAIAQwBrQD7AOcA/wD1AJAAhACTAPgABAG1AAABtQAEAfgAvQCUAAgBhQD8AJUAwQCYAAUBmADuABYB/ADsAJUAGgH+ABEB/QDeAIYA/gDGAKEA+gDgAJ0ApADxAAYB4QDgAA0BqADyAAcB4gDjAA8BFAHzAP8A5ADlABABuQD/APMAAwHpAPcAjADnAPkAjQD0ANIAkADpAP8A9QDWAD8AuAD2AI8AswD2AOgA9AD5ALAA5wADAfkAjgAAAbUA+ADqAIQA5wD7AAMB9wCwAPkA3gAKAd8A7wDGAP4A5AAOAeYAFAECAfMA+AAEAeoAFQEFAQsBBQEKAQsBCwEKAf0AGwEGARIBGgEBAe8A9QD/ALkA6QADARQBtAC9AAwB6wAEAQkBFwHfAAoB7gDEAAEBGAHmAA4B8gDPAAIB+QADAfcA+wACARQBCQEEAQABvAAEAesAFwEWAQEBCwH9AOwAEwEcAQcBEgHhAA0BAgEOARkBEwHiAA8BCQEIAfwAAAHoAAwBCAEJAQAB/ADrAAkBFgEKAQUBFwEBAfoA7AD8AAsBFQH8AAgBAAEMAQgB6AC0AAwBEQHgAPoA/gDwABsBEAEOAeQA8gAZAQcB4wDhABIBBgHxABwB5QDiABMBEAEHARkBGgH6AAEB/gANAREBDQH+ABsBBgEPARIBDwEGARwBBwEQARMB6QAUAf8A+wAUAQMBBQEVAe0ACwH8ABUBmAAWAQUBAQEWAe4A3wAXAfoAFgEXAQoB5gAYAfsADgECARgBAgEZAfIAEAEZAQ4B/gAaAe8A+gAaAREBBgEbAfAADQEbARIBBwEcAfEADwEcARMB",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"},{p:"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",t:"cgIZAhoC2gP5AvECGAJxAhcC2AP2At0CLAIYAhkCrwD8AvsCAAABABoCCgHpAm4CGQJyAiwCcwIaAwMA6gLjA1MCdwMoASkBBQIjAycDFwJxAhYCEAIRAi0CcAT0AlYCDwINAg4CKQPoAygDEgJ2AhECBwT4AlIEkAMTAhQCWQL9AooDFQIWAhkDtAD6ArMAEgITAnYCigP9ArADAwQAA3cDEAItAnUCAgADABoDkwMnAyMDLAJxAhgCigBvA4kABwAgAx4DkAGzAo8ByAIVA8sDCQB4AiADeAIJAAoAsQGyAYUCHwMKAAsAZAFlAVsCKQIJAW4CEwKQA3YCvgOeApwC5QMZA3ECHAMJAgoC4wBkA+IAeQIuAh8DLQAuAI4CwQPhBBgEfQIlAxAAEgB+AhEACwJ0AgoCDgAPACUD9QD2ACoCMgEzASgCEwB+AhIAGwMEAAUAEQB+AhAAegJ+AhMACgAfA3gC/QK4ALkAAwAEAHMC0QPfAsMCEwAUAHoCHQMtAnQCDwIQAnUC5APvAo8DCwIMAh0DDQJ1AgwCDgNPAFAA+QLKAMsACgJ0AhwDrAMSBHwD5gMvAnoCkQMJAhwDjQFeAowBHQMMAnUC/AL6AlgCWgBbAAYDBgJ8AiMDxwLIAkcClAMcACgDJwMEAgUCFgJxAhkDtgOBAn8CJgMBAgICDAQcBYgCgQIAAn8C/wGBAv4BpASyASUCAAIBAn8CDwAQACUDfwIBAiYDZQFmAf4CfAIGAgcCMAAyAy8AQgBDAJgC/QGEAvwBQAO4AbkBKwP6AfsB/AGEAisDOwNaAVsBGAAiA5IDcwAWA3IA/QExAoQC+wBvAvoAxQArAiQCIQMVABYAkgMhAxYA+QH6AYMCnAGiApsBEwNoAvUBPgIZBKwClQP4AfkBlQMqA/gBOwKlAqYClgGwApUB9QFoAvQBJwS1AvcD8wGNAxID9AGNA/MBxQNCArYC8AERA2cCQAKzArQCEQPiA2cCTwPQAUsDegIVACEDvAG9AZ8CLwJ+AnoCJQPnA3kCRQFGAScCvQJdAL4CHAAdACkDNgE3ASECHQAeACkDUgACA1EARQEnAkQBHgCCAikDgQK2AzECXgKLAYwB/gGBAjEC2QHaARsC2wE8AqcCnwSTA1oEJgFfAiUBaAITA+kDMAO6A4cCogGjAV0CiQIkACUAhwGIAR0CNwA4AJECIwAwAyIAJgAzAooCUwFUAR8CiwIxA+sDOAFsAjcBRAEnAiACIQCHAjICWQBhAgUDJgCKAiUACAEpAgcBMgKGAiAAjAIqACsABwEpAiICLAA0Ao0CxgArAsUA+QD6ACMCLACNAisApwGoAS0DsgGzASUCjgI0Ai0ARwFQAuQC6wBhA+oALwCOAi4A8QHyAREDJwCLAjMCMgAzADQDCAEJASkCkAI1AzQA/AD9AO4CCQEKAW4CNAA1AzMANgAzAzUAiAPIAMkAaQSSBI0EEQJ2Ai0CeQIfAwwAVQQOBDQDcgIaAywCkQIzAzcAxgDHACsCNAA1AJACbAI4ATkBNAObAzIADAANAHkCKAApAIsCAAMmAScBEgNDBOID1QMYA24ClwOwAbEBLAOwAZcDnwM/A7YBEAB+An0CEwUyAroDlAI5AzwArgGWA60BLAOWA68BHwCGArkDLwOIAqwBkAMUArEDNgNgAWEBqwEuA6oBHgAfAIIC/wKlAZgDqgEuA5oDMwKJAooCGgIBAHICpgGYA6UBIwEJAyIBpQH/AqQBXQIcAqIBXAI3BL8DowH/Al0CzQLlAGUDqQGaA6gBFAAVAHoCiAIuA6sBmAI3AkUEOgCPAjkAMAIDAoACNQI5AI8CBAKAAgMCAgIDAjACOwCPAjoAlQI+ADYCJgAnADMCQACSAj8A6gHrATgCNgNiAZwDOwA8ADkD/QH+ATEClQI9AD4APwCSAjYCdQF2AbkCmQJEADcCZABlAEUCVgP2A7cCQwBEAJkCRgCWAkUA1wKOAI8ARQCWAjcCEQESAVEC7wL+AP8AjANKAAsDfgMtAS4BlgJGAEcAbABtAMgCQQBCAD4DwwHEAasCQABBAD4DNQI4ADkASwALA0oA1QD2AtQAkgMiA3sC8wB/A/IAZgKzAbQBUwEfAsIC6wGaAjgCgAQmAqcE7gHvARADZwIQA+8BGQFaA6ID7QGaAuwB0gQHA98DhABtA4MA7AGaAusBnQLqATgCtQFmArQBPwPvA2YCagN/ANICjwCQANcC6gGdAukBdQMGBNwC6AGcAucB6AHpAZ0CmgCqA5kATwLhAuIC5gGeAuUB7ADtAOYCRAPjAeQBoALjAUQD5AJQAtID5wGcAp4CKgErAeACJQKzAWYCiwDWAm8DAgByAgEAtgG3AZ8DZgK1AT8DFwCSAxYA6QIKAQsBPwO1AbYB6ACkA2IDoAGhAVwCtQN+Ai8C/gJbAmUBXAKjAqABFAIVArEDXAKhARwChwK6AzICuwG8AUIDiQIlAIoC8wNGBJ8CQwO9Ab4BkgI+A7wDQgO8AZ8CzgFPA60CpQLeAaYCqgJNA8ABswKQAbQCQwK7AsYDQwOfAr0BXwIAAwMEvQO+A5wChgIfACAAQAObArgBnAFIA6ICugFAA7kBQQInBPcDTgPBAcIBMgEoAuoC4QGkAuAB1gPuAlQCSgPSAdMBOwKmAt8BUwLrAuwC9ALRANIA3AHdAUkDWAL6AooD2wGnAtoBPALbAdwBFATzAoUD3gHfAaYCqwCCA6oARQNnAWgB2QEbAtgBAgMDA9wD2AEbAtcB1gHXARsCAQNXAAQD3AMDA2ACWgLWARsCQAQEA2EC1QFaAtQB0gFKA6gC3QO5BGAC1gFaAtUBUgADAwIDSgPTAdQBAgPcA+AD4gGgAqQCigP6AlkCRgTwA0EDZwPOAikEPQLEAcUBkgCpA5EAhQDVAm0DPQKrAsQBxQHGAakC4QJLAeICrALIAT4C4wMoAmwCfAPtAO4AxwGsAsYB1ALQA9oAqALRAdIBBANYAAUD0QFMA9AB3gMGA70CTwPOAc8BzQGtAj4CXAAGA1sAywE+AskB8gLRAPQCywHMAT4CywHJAcoB8QP+AkUDHwEHAx4B9wKHAwcEzAHNAT4CyQE+AsgBWQTfA2IC+wDuAm8CwwGrAsIBoALiAeMBYQIEAwUDMAAxAJsDDwHoAg4BoANoAWkBIAAhADICoANFA2gBowI6Ap4BswOcA2MBZgFnAf4CowK/AzoCrQLNAc4BSAOcAZ0BywIVARYBuwJ/AYABawFsAUYDvgG/AUMDbQFuAaEDnAKdAr0DmwGiAkcDqAJ4BEsDmQGuApgBmgFHA5kBoAGjAp8BsQKXAT8CfwPzAO0CxAO4ArkClwGxApYBkgGyAkACGwEcAb8CoQJGA/QDoQNQA20BrgI/ApgBPwKwArEC2gLZApYAOgOWAkcAPgA/ADYCNgOcAw8EkQGSAUACYQFiATYDkwJgATYD3wHgATsCggDQAoEAOwOXAloBzgDPAFUCXwE4A14BkwI4A18BTAFNAU8CkwJfAWABZQBmAMECagFGA6ECWwL+AvEDcgFzAVgDFwM5AToBWQE9A1gBcQFRA3AB2gKWAJcAXAE7A1sBCgR2ApAD/AMyBGoCVQEKA2QCBwIIAiQDlwJZAVoBDAENAVIC2gNXAvkCcwG4AlgDnQNdATcDJwAoAIsCHAKhAaIBUQOvAm8B5ADlAM0CkwGyApIBcwObAJwAtQJUA4UBQAK0ApEB2gDbANQCJwJGAeQCjgGPAVMD6wIvAewCiwFeAh0CQQKNAY4B1APoAucCkAGRAbQCeQMrASwBVgL0AvUCiwEdAooBHwEIAwcDiQGKAR0CiAGJAR0C2wNYAooDIQEJA2ICXgKNAUECCgNXATwDtQKGAVUDhgGHAVUDngNkAgoDXgJVAx0CPANXAVgBhQGGAbUCYwJiAgkDlAFSA5MBggOrAKwAuQJ0AXUBtwOEAjECdwFCAnYBNgKUApUCDQT/ApgDuQJ2AUICdwF4AbYCvQOdAjgCugJ6AUMC4gGkAuEBpAI7AuABeQG6AngBmAJDAJkCugLGA7YC4ANlAg4DgQGCAbcCZQIMAw0DuwKAAVkDWQOAAYEBTQAMA0wAfQFDAnsBwgOrAj0CfQF+AUMCfQF7AXwBmQOmAacBUQAOA1AArgJHA/IDfgF/AUMCewFDAnoBDANNAA0DGwKnAloC+AOvAlEDlQGwAlIDlgI6A+4DtgJCAncBygM6BMYCOQPtA48C3wMIA2ICPQNZAZcCBANXAFgASwCLAwsDMgOOAi8ADQNOAGUCTgBPAGUCWQBaAGECTQBOAA0DZAKeAyEE5QMsAnMCUgBTAAMDDgAlAw0ADwJ1Ag0CUQACAw4DWATLAh8ECgM8A54DAwNUAGACAAKBAv8BAQNVAFYAjAIrAI0CiQIzAnEEVQBgAlQAWABZAAUDSQBKAIwD3QMBAwQDhwR6BL8DtwG4AZsCYAJVAAEDmAI+A0IAAQNWAFcAfgK1A30CAwNTAFQAXABdAL0CyAGsAscBvgJeAEQC5QR7BPIDxgGsAqkCXQBeAL4CYAC8Al8AeAG6ArYCYwDAAmIAaABpAGADRAK9Ar4CYABhAF0DVgOCAYMBWgAGA2ECwAJjAF4DfgBqA30ARAJfALwCbwPOA9MCpwNmA84CGAEZAaIDxgJgA2kAAAQrBEwCagBrAMcCbgDIAm0AwwJQAcQCagDHAmkAzAPPAkkCRQJlAMEClwCYANoCXgNjAGQAFwEYAcUCvQIGA1wA3gGlAt0BYANnAGgA5AHlATkCZAIfAlQBIQAiAIcCCgNVAVYBVgFXAQoDOAA1ApEC3gO9Aj8EYwIkAR4C7gL7APwAYwIJAyMBYwIjASQB0gMnAuQCJQEeAiQBVQFkAlQBwgJGAlIBAwRkBF8CLAAtADQCUwHCAlIBXwIeAiUB6QMqAzAEIgMYABkAIQEIAyAB7wHwAWcCMQK2A7cEMQMqAIwCeAMpASoBHwEgAQgDRgLCAsgDHgMGAAcARgLEAlEBYgIIAyEBXgE3A10BXAO/AhwBxgO6AkMCFQNuAG8AywM7BEcCUQNvAXABRAK8AscDbwBwABQDRgNqAWsBcABxABQDMwOQAjUA4QOaAg8DFAMVA28ArAIZBKkCFQMUA2kCuwOQAjMDHgEHA1wDJAAwAyMAGwFbAxoBvwJbAxsBGgAbAJQDCAAgAwcAGQEaAVoD3gNhAgYDFgEXAV8DFAEVAUgCEQPwAfEBFQHLAkgCcwIEABsDyQNFAsECNwKYApkCcQByACYCCgWyBFYEawBsAMgC0gN7A2sCYwIjBFkESQCMA0gAzAJ8AH0A9ARRBPMEfADPAnsAagP+A8wCzwLMAkkCkwDZAtgCawPSAoAA4gQ9BNED0gJ/AIAAgQBrA4AAAQECARgD0wPlAuECiQStBNMDagN+AH8AcgAWA2oC5wGeAuYBFgNzAHQANAKMAo0CpwNnA3YASAA6A0cAegDPAmYDZwBgA2YApwN4AGYDGQStAsMD9QN2BEACZgN4AHkAdwCnA3YAQwJ/AbsCOQQ7AsADegB7AM8CgwDQAoIApwRqAjIEhgDVAoUAhQOlAKYAhgCHAG4DzAD5AssA1gD2AtUAhgBuA9UCiACJANMCmQOnAS0DbgPTAksCDQAlA3kCAgIwAiYDhACFAG0D2wP8AlgCjADWAosAcAPWAowAsgMcA3QCigCLAG8DBAInA4ACCQKRAwgC2AIqBHEDqQNxA5EAGwAcAJQDkwCUANkCegIhA+YD6AMLBCgDkwDYAqkDGQAaACID1wJMAnADfAIiBCAEjQBwA4wAJQN9AucDSgJrA9ACCATwAoIDlACVANkC2gDeAtkAZAPjAKUD+QJXAsoAaQPiAGQD5AClA+MAUAJIAeUCeQPgAisBbAPUAtsAUQFSAUYC3gDfAKgD3gCoA2gD0wJuA4gA0ALNA0oCzwDQAPICngGfAaMCcgBqAiYC4QO9AzgCowNhA+sATAPRAagC6QDqAMkCzALPAnwApALAAzsCXgBfAEQCYgPnAOgA+ANXA0oEgwGEAVQD0wLOA0sCTgT9A+YE6QCkA+gARABFADcC3QBoA2wD0QLgAGkD0AMaBN4CeAJ3AiAD2QLaAk0CHwMLAAwALgJ4Ah8DmQCqA3IDmwBzA6oDHATlA3MC2wKqA3MDLQIdA3UCdAILAh0DcgOYAJkAGwMGAB4D3gJOAtkAdAOeAKsD2gKYAHIDrgLyAz8CdgPdAtcAngCfAKsDnQGeAToCcwMCBNsCHgMcBBsDdgPXANgAcgICABoDLAIaA3MCqwN1A9wCBgAbAwUAnQB0A3MDJAORA7IDIQEiAQkDBwIkA3wC1wKQAHEDlQCWANkCygIUAUgCHgMgA3cCxQJfAxcB5gISBBEErwOjAKQASQPdAaUCxAJQAVEBJwEoAQADTwHDAt8CTwFQAcMCUwOPAbMCyAM8BEYCXgR3AngCAANfAiYBMAMkAIkCewIiAwsETwLfAtEDeAMqAeACTQFOAd8C5QJIAUkBTwLiAkwBJAW5BEAE4QJKAUsB4gJLAUwBpwIbAtoBRwFIAVACSgHhAuUCeQLnAy4C5AJGAUcBLgEvAesC2QPHAPgC6wJ+Ay4B9gETA/UBPAA9AJQC3gBoA90AuAOGAjICygJjAxMBKQU1Au0DKgAxAykAfQPnAhABgAKTAzACngI5AuUBEAHnAg8BvgM4BDkCDQEOAegC6AIPAecCNgKSArwDfQMQAREBvwOjAlwC7AIwAVMCwQGqAsABMAExAVMCdAG4AnMBsAKWAbECPgHjAj0B9gO1AicEUgLpAgwBXAMcAR0BXQNiAMACbgJtAikCPATRA8MCCwEMAekCmwFHA5oBwQOnAjwCMgHqAjEB/gDvAlQC7AIvATAB1gNvAu4C6gJTAjEBqwGsAYgCIAJCAUMBlQFSA5QBQwFEASACIAJBAUIBNAKOAuwDIAInAmsCQQFrAkAByQOBBEUCIAJrAkEBewM+AT8BYQBiAF0DMwE0ASgCxAO5AkICygPHAkcCQAFrAnsDZQMdBM0CPQHjAnoDewPjAj4BEwFjAxIBbwRLAs4DIQJsAigCdQOrA6AANwFsAiECNQEhAjQB2gDQA94CFwNsAjkBkACRAHEDegM7ATwB4ADhAGkDNAEhAigC3wJPAk0BZQPlAOYAIgIEAQUBNQE2ASEC2wDcAGwD3wDgANECygIoBPoD2QLPA9gCBwEiAgYBdQOgAKEAIgIFAQYBIgIpAm0CTwHfAk4BbQIEASICGgROAt4CbQPNA9ACAwEEAW0CFgN1AGcDbQIYAwIBAwFtAgIBTQT9A2QDaQDHAsYC/wAAAe8CXQPHA7wCKgIjAm8C/QBUAu4CRALHAz8EVAL9AP4ARgLDAsQCbQJuAhgDywJfAx8EbwIjAvoAzwPZAk0CYAPJA8EC0QM9BE8CygITARQBBgIjAwUC8QDyAH8DUQJjA/oDDQHoAlICTwAOA2UC0wDUAFYCfAPvAKwDxwJrAMgCLwRhAxEEEwP2AfcBTACLA0sAlwGYAT8CjgDXAo0A5gLtAHwD8wD0AO0C9ACAA+0CsgMiBCQDKgL2APcAKwODAvoB6ATmAyQEbwLWA4AD8gL0AtcDCQAgAwgAGQX1BHEEJwOTA4ACgwPNAM4ALwOsAa0BzQCDA/EC2QMrAscAFwPjA2wCKgL3ACMC0QDyAtAA9AD1AIADPAE9AXoD1wDdAtYAvAC9AIYD9gLYA1YC3QL2AtYAwQMYBEoDdQOiAIQDcQIsAuUD8wKvA4UD6QLVA24CAQGPAwABVgLUAPYCpgNlA+YAzwDyAlUCggPwAq0D/wKjAaQBJgJpAhQDrwCJA64AVgL1AtMA0gDTAPUCjgM6ATsBqQCBA6gArQOBA6kAqgCtA6kAdAB1ABYDyAJuABUDdQB2AGcD1wNVAvICgQOuA6gAywMVA2kCBQTjAxcD2ADZAE4CowCvA4QD+wKJA68A+AD5ACMCwAOkAqACSgMYBKgCsgJSA/UDaQFqAaECIwL3APgAyQDKAFcCDwPtAe4B+ALIAIgD6AGdApwCwAAbBL8AlAI9AJUCuwORAjUC+ALHAMgAJALDAMQAbgFvAa8CegG6AnkBxADFACQCJALCAMMATgOqAsEBSgHlAkkBcAIkAisCUATrAlMCJAJwAsIAwQBwAhsE1QPpAlICcALBAMIATATnAlEC9wK+AIcD5AMYA9UDzADxAvkCdAG5ArgC4gMRAxIDswD6ArIADwPuARAD+gK0AFkCEgPyAfMBsQCyAPoC6QMTAyoD8QLMAM0A8gESAxED/AKxAPoCKgP3AfgBvgD3Ar0AtAC1AFkCQwQSA2gCGAOPAwEBvQD3AoYD9ALSAPUCuwC8AIYDhwO+AL8AhQOvA6UA/QK5ALoAuAD9AlkCtwC4AFkCtwC1ALYADwNnAkIEggOJAwgE7QEPA5oChwMbBAcEWQK1ALcAPgRVAtcDZwIPAxADsQD8ArAAsAD8Aq8A0wOtBFACcQAmAhQDfAPuAO8AyQLqAGEDhQFUA4QBNQRfBJoEqQI9AsUBMAJ/AiYD4AMOAwIDlAMLBCID6AMpA4ICHAApAygDgwIXBDAE9wEqAxMD/AErA/sBFwSEArcD9gQTBR8FsAEsA68BmgPqAy0DNAJEBIwC6gMuA4gCmgMtA6gBrwGWA64BLwOWAwwEugMwA4kCIgAwA4cCMQOMAusDiwIpADEDmwMyAzAAjgIyA+wDNwAzAzYAuwMzA5ECuwMoBZACDgTCBDIDkAI0AzUDNAMzADUDYwGcA2IBYwFkAbMDDwRWBJMCRQQJBZgCkwI3AzgDNwNeATgDOQOUAu0DjwI7ADkDrwQ6AwkENwKWAu4DXQGdA1wBOwOdAxAErwSwBO4DDANlBAsDlwI8Az0DPANYAT0DvAM+A5gCQAA+A5ICvwSXBL4EZgLvAyUCQQO6AbsB8ANAA0EDOQKeAr4DugFBA0ADnwJBA0IDQQO7AUIDwAFNA78BQwNNA/MD5AE5AkQDOQKgAkQDRQNIBPEDZwFFA/4CUANsAW0BUANGA2wBRwOiAvIDmQFHA64CnQE6AkgDOgKiAkgDpQI8AkkDPALcAUkDWgLBA9QBwQNaAqcCeAQYBOEEqQLDAz0CqAJLA0wDSwPQAUwDTQOqAvMDQwO/AU0DwgGrAk4DwgNOA6sC0AFPA88BSwOtAk8D9ANQA0kERgNQA/QDVwNxAXIB+ANRA1cDUgOwAvUDkwFSA7ICswJBAlMDQQKOAVMD9gNUA7UCggFWA7cCHQJVA4cB9wNeAkECgwFUA1YD9gNWA1QD3QS4AsQDcQFXA1EDuAJXA1gDVwNyAVgDgQG3AlkDtwK7AlkDWgO/AksE7QSIBO4EvwJaA1sDWgMaAVsDHgFcAx0B+QNcAwcDxwNdA8ACYABdA7wCZABFAl4DRQLAAl4DHwRfA8UCywIWAV8DyQNgA8YCZgBgA8ECowPrAOwAVwR+BBIENAQxBGIDzgJmA8wD+gNjA8oCUQISAWMDzQL7AxAFSgLNA3IEpgPmAOcAZQOmAx0EegBmA3kAzANmA88CzAMpBM4CFgNnA/wDTgTRAv0D8gQrBLYE4gBpA+EA/QNpA2QDagPSAv4DfQBqA8wC0AJrA4EASgLSAmsD3QBsA9wA/wNsA2gDzQNtA9UCgwBtA9ACbgOHAIgASwLVAm4DzgNvA9YCiQBvA9MC1wJwA40ATALWAnADzwMqBNgC1wJxAwAEAgQtBNsC2gJyAwEEnACdAHMDnQCeAHQDLgTcAgYEcwN0AwIEoQCiAHUDogCjAIQD2ABOAnYDTgLdAnYDBARPBOACKAF3AwAD4AJ3A3gDdwMpAXgDfgMsAS0BeQN+AwQEBQR6A+MCOgGOAxcDQAF7Az8BJwLSA2sC8ACsA+8AtAPwAPEAEQFRAn0DUQLnAn0DBAR+A+sCLAF+A3kD7QITBH8DtAOsA/AA9QAqAoADbwKAAyoCgQPwAoIEhQOuAxQErACtAIIDiQOtAK4AzgBVAoMDVQLxAoMDUQQGBIQDdQOEAwYEpwCuA6YArgOnAKgAfARoBGcEugC7ALADGwTAAMEA2QNwAisCyQBXAogDVwL4AogDiQP7AggEggOtAIkDsAP9AroAhgMVBLADTAAMA4sDDAMLA4sDCQSMAwsDSACMAzoD9AFoAo0DaAISA40DOwF6A44DBQSOA3oD5AOPAxgD7wIAAY8DmwRgBOUDCgQtAnYCsgORAxwDJAMIApEDkgMXABgAewIhA5IDIAQjA3wCewILBCQElAMoAwsEIgMaAJQD+QGDApUDgwIqA5UDlgMsAwwErQGWAy8DsQGFApcDhQIsA5cD6gNUBC0DRAQaBYwCLQOYA5kDmAOmAZkDqgGaA6kB6gOaAy4DMgCbAzEADgSbAzQDWwIWBGQBNgK8A24EnQM3AxAEOwNcAZ0DEAR0BJcCZQLgAw4FtwGbAp8DmwI/A58DaQGhAqADoQJFA6ADbgGvAqEDrwJQA6EDWgPFAqIDxQIYAaID7ADmAqMDEQSjA+YC6QDJAqQDMgT8AykE5ADNAqUDzQJkA6UD5wBiA6YDYgMxBB0EpwN3AHgAzgJnA6cD3wDRAqgD0QJoA6gDkwCpA5IA2AJxA6kDqgOaAJsA2wJyA6oDqwOfAKAA3AJ0A6sDVwSmBH4E1ANSAugCggOtA6oA8AKBA60DrgOBAxQEpgCuA4UDrwOkAKUA8wKEA68DuwCGA7ADFQSGA/cCFQIZA7EDGQOQA7EDdAItAgoEJgRrBOcDswNkARYEnAOzAx4E8QB/A7QDEwS0A38DJQQvAuYDkwMjAyAEfwIwAm0EgwIrAxcEYQToA4ICHwC5A4IClATWBDAEtgP3BLcEhgK4A7kD1ASUBDYE6wMZBTMCLANzBAwENQKPAu0DJgUhBSoFNwLuA0UEDwSTAjYDmgLhAzgC8AObAkADlgSXBLsE8wOfAkMDXAIcAjcEoQL0A0gEoAI5AjgEqgJOA8IDPALhBMED1AHBA0oDPQLDA8ID8wOqAi4FrQJLA8MDGAR4BKgCQgLFA8QDsgL1A0ACuwK3AsUDtwL2A9sEuwLFA8YDtgLGA8UDyQNmBIEE3wMHAwgDwgIfAsgDIQQfAmQCxwLKA8YCSwS/AvkDRwLIAssDxgI6BMkDJgKABGkCOwQ6BMoD/gNJAswCFgP8A2oC1QJLAm8E/QPRAmkDKwTWAkwC/wPUAmwDAQRNAtoC1wIABEwC1gIrBM4DTQIBBCwERgI8BMMCeQMEBOACUALlAtMD4wJ7A9ID4QJPAj0EBQRQBOMDUQL6A0wE4AQTBO0C1AOlBFICtAMTBKwDVALvAuQD1gPtAoADVgLYA3AEggQIBGgEGgSTBLQE8wIUBFEEBwTZA/gCGwSHA78AVQI+BPEC+wL8AtsDFQSKA7AD2wNnBFMEAQPdA2ACHwIhBHUEQARhAt4DoQQHBQgFRAI/BL0CIwRjAh4CYwJZBGIC+QO/AlwDyAMfAnUEQQQMA2UCZwLiA0IEmwLwA0cEQwRoAukDeQTABMEE4wPqAigCBQQXA44D1QNSAqUEVALkA+AEHARzAhsDYAQKBJADJAQhA3sCLwIlBLUDJgR9ArUDXgTnA2sEuQNhBIICbQT3BH8CKgODAjAEeQSkBCUCDASIAi8DMwKLAusDNALsA0QEGwXqAxwFMgObAw4EDQRdAv8ClAI2Am4EHgSzAxYEjAMJBDoDlwI7AxAERwQ/A5sCvgQPA0IEQQOfAkYElwS9A+EDSARFA6ECbASDBIYEOgJ6BKICrwL4A0kELgWqAsIDwAOgAjgESQRQA68CogJ6BPIDPwLyA3sEdgTcBCcEdgQnBLMC2wTFA7cCtQJVA/cDXgL3A1UDVwO4AkoEPwJ7BLAC0gT5AwcDRQKBBMACygJIAigEEQRhA6MDMgQpBOkEyARJAv4D/ANnAykEyQI0BKQDZAPNAk0E/wNoA04ESgJyBNICXASZBMcE0QJOBGgDKwQABCoEcQMqBAAE1AIXBTMEcgPbAi0E0wTPAywEdAPcAi4EdAMuBAIEdwPgAk8E6gQDBE8E4wNQBFMC0wPhAj0ErQTjAtIDPQSsBIkEUQSEA/MCdwTYA90CVwJSBPgCUgRXAtoDUwT7AtsDPgTaA/ECZQQMA0EElwJ0BDwD5QMcBJsEdAIKBJoEfwSFBGEEJATmAyEDcwQsA4UCHwWJAnEELQNUBJgDVQTFBMMENAOQAlUE7APCBMQEDwScAx4EsgRFBLEEkwJWBDcDrwRlBJAEfAMSBOYCWwQvBBEErAMTBFcETATUA+cC4ATtAtYDfQRXBBMECASCBPAC9AJwBAIFnAT3AgcEigMVBGcEbARiBBYEbgQMBSwFhAIXBCsDMAQXBLcDpQLhBDwCOwI5BKUCrQIZBD4CqQIZBMMD1AL/AxcFLAQBBC0EcALZAxsEBwQbBNkDHgN3AhwEmwR3Al4EYgMdBKYDzQIdBPsDbARbAvED7QOUAm4ESwSIBFoDYwTLA4AEfAIkAyIEJgS1AyUECQQLA2UEugTgA9wDsgOaBF8E5wN9AiYEXwJkBIwEBANABN0DJAQLBJ4EWgSTAyAEnwQkBJ4EXwRrBK4E6ASPBCUEXwQiBLIDQQKzAicEswJAAnYESALLAlgELwTJAmEDoAT+A3IEMQT7Ax0EzwNNAiwE0APUAjME0wSTBLYETgTnBBgFcgMtBAEELAQtBJMEtAQCBC4ELQS0BJMEBgRRBPQEdwS0BC4EjgQRBH4ESAJYBCgEMAS3A5QEhQLKBHMENARiA6QDMQQ0BC0FLQVcBDEELwRbBF0EMwS2BLUE0AMzBLUEXQTJAi8EKQSZBOkEXgR4Ai4CCgRgBJoEuQM2BGEEuQO4A9UEXQJpBI0EWwJsBBYEvgO9A5YELgWiBKMEowTAAzgEogTDA3gEygNHAjsEWgOIBMUCYwQ7BMsDOwRjBOwEPATIA+sEAwR3A08E4gTRAzwEUASJBKwEqQSqBAIFUwQIBPsCAQWBBKgE/wSYBD8EAAU/BJgEIwQeAiMF3AO5BLoEhAQDBfoEwQTABEIE7wM/A0cE1wQwBNYEeQQlAu8D7AMyA8IEDQSYA1QEZQT7BJAEVgQQBDcDvARGBL0EvAS+A5YERgS7BPADRwSXBL8E9ANJBOQENwSGBIcESgTfBBUFegTkBOUExAPFA9sESQQVBXsE+ASBBGYEOgRmBMkDagSOBPoDVwQSBKwDxwQQBVwE/gPSAnIE5gT9A00EzQPVAm8EBASsBOMEAwTqBGQEUAQFBIkEBATrAlAEcARRBKkEcATzBFEEfATaAz4EBwRSBJwEigNnBNsDaARTBGcEGwUcBR4FxATGBEQEIAX9BGIEHAJdAo0EsgQKBQsF7gOwBEUE4AR9BBMEfQSmBFcExQKIBB8ENATJAl0EmARZBCMExwMBBT8EIAQiBK4E6AQlBOYD+gMoBGoE0ASLBM8EzAOZBCkE+wMxBFwEagSRBFsEXQTOBDQE5wNeBC4CXgQ1BJsEawQ1BF4EjwSuBGsEkAMZA2AE5QNgBBkDlAS3BDYENgR/BGEE/QQgBfwEFgRiBCIFywNpAoAE7QSLBB8EdQShBMgDXwKMBB4CngP6BAMF+gQ8A3QEOgQ7BOwE0gT5BPkDFQScBGcEfARSBNoDgQOCBBQECARTBGgEDQTYBF0CVATGBNgE0AQoBFgEjgRqBFsEjwRrBCYEawRfBDUESASDBPEDbATxA4MEMAKTA58ECwToA4UEvAOYAgkFsgQLBW4EKwTyBPEE5wROBOYE8wRwBNgDqQRRBBQE9QQZBRoFcwQUBR0FzQNvBOcEcgQWBaAEsgGkBIUCywQSBRMFVgSxBBAEQQQEBfsEAwWrBHUEYAK5BNwD9QN7BN8EuALdBEoE3QJOAncEGgR3BE4CogR4BDkEwwNLA3gE7wO/BMAE1ATWBJQEvwN6BDoCSAT0A+QESQT4AxUF9QOwAnsEaAR8BD4EnAR8BGcEpQTkA9UD1AOmBKUEfgRMBI4EEQQSBH4E9wR/BLcEYQSFBOgDpwQmAmoCpwQyBMwE+ARmBEsExwPAAoEEPgSqBGgEAgWqBNcDSAR6BIcEbASGBGIEdASQBPsEBAWrBAMF9wSFBH8EhQRtBJ4EhwSGBIMEIAWGBDcEhwSDBEgENwSHBL8DZgTuBEsE7gTsBO0ErQSJBAUE0wM9BIkEzgRbBJEEWAQfBIsE0QRjBIAEzgTNBIoEoQRkBOsEHgKMBCMFnQTDBMUENwQcAo0EjgRbBBEE+gOOBEwEJQSPBCYEIASuBFoEswQQBLEEOgOvBO4DagQoBNAE0QTMBM8EKgUhBSkFNwSNBPwEGgS1BJMEtQS2BJMEtwSUBLcD1QS4BNQEJAVABCUFIQQDBXUElgS9A5cEvASWBEYEvgSXBOEDlwRHBLsEIwQjBSUF3gMABUAEyASgBMcE6QSZBFwEmgSyA3QCNQSaBGAEdwKbBBwENQRgBJsEnAQVBPcCfAScBFIEJwXFBFUExgTEBJ0EhQSeBAsEnwSeBG0EnwRtBDACnwRaBOgEzQIQBU0EyASZBMwDBQV1BKsECAX+BCMFowSiBDkEwwOiBMIDwAOjBDkEowQ4BL0EyQTZBEMEhQKkBMoEpgTUA0wE5AOlBH0EpQSmBH0ETAR+BKYEzAQyBIoEpwTMBNEEWQSoBNIE/wRZBJgEFASCBKkEqgSpBIIEaASqBIIE1wOqBD4EQQRlAg4FdQQFBaEEPQTiBOMEUASsBAQE4wKtBAUErQTSA1ACXwSuBCIEWgSuBI8EZQSvBAkErwSQBLAEswSQBHQEsgSxBFYERQSwBLEEsQSwBLMECgVWBA8EvAMJBW4EkASzBLAEEASzBHQEtAQtBAIEGgS0BHcE0AO1BBoEMwQXBfIEKwQqBLYEtgQqBNMEtwS3AzECNgS3BH8EEwW6Ax8FpAR5BNkEQAS5BN0DuQSVBLoEBgWVBAUFBAUOBQYF8AO7BEcERgSWBLsEvQRGBPMDvgO8BDgEvQTzAy4FOAS8BL0EDwO+BOEDvgRCBL8EwAS/BEIE7wNHBL8EQgTiA8EE7wPABHkE4gNDBMEEeQTBBEMEwwQOBFUExATCBJ0EnQTCBMMEDgTDBMIEnQRpBMYE7APEBEQEkgRpBMUEaQSdBMUE2ATGBGkExgRUBA8FyATHBJkEoARNBBAFSQLIBMwD/gOgBMgE6QMwBNcEygSkBNoE2gSkBNkE2gQRBcsEywQRBRIFcwTKBMsEigTNBMwEzQTPBMwELQXOBIoEzwTNBJEEWwTOBF0EkQTNBM4E0ATPBJEEiwTRBM8EagTQBJEEiwTQBFgEYwTRBIsEgASnBNEEWQTSBN8DqAT4BPkEzwPTBCoEkwTTBCwE1QTUBDYE1AS4BNYEuQPVBDYE1QS4AxIFEQXWBLgE1wTJBEMEyQTXBNYEQwTpA9cEXQLYBGkEVATYBA0EQwTZBHkE2QTJBNoEEQXaBMkEywTKBNoE9gPcBNsE2wTeBN0EJwTcBPYD3gTcBHYExAPbBN0E2wTcBN4E9QPeBHYESgTdBN4ESgTeBN8E9QPfBN4EVALgBNYDfQTgBOQDpQI5BOEEeAThBDkEPARPBOIE4wTiBE8EBATjBE8EPQTjBKwE5QTkBEkEegRIBOQEewTlBEkEegTlBPIDFgVNBKAE5gQWBecEzQPnBHIEbwTxBBgFnwToBCQEjwToBFoELQXpBFwEigQyBOkETwQ8BOoE6wTqBDwEoQTrBMgD6gTrBGQE7ARjBO0EOgTsBGYEiwTtBGMEiATtBB8ESwTuBIgEZgTsBO4EFgQiBR4E7QMsBSkFFwVOBBgF8QRvBM4DKwTxBM4DGAXxBPAEMwTyBLYE8QTyBPAE2AN3BPME9ATzBHcEdwQuBPQE9AQuBAYExgQPBUQE6gMbBVQEHgX1BBsFFAVzBMsEfwL3BLYDhQT3BG0E+QT4BEsEqASBBPgE+QP5BEsEqAT5BNIEPAP6BJ4D+wT6BHQEQQT7BGUE+wSEBPoEjQSSBPwEkgQmBfwEJgUnBSEF7wQrBSIFjARkBAgFJAX+BJUEAQX/BD8EqARZBP8EPwQABd4DmARABAAFgQQBBccD/wQBBagE9AICBdcDqQQCBXAEAwUhBJ4DBAUDBYQE+wQEBYQEBAVBBA4FBgUFBasEBwWVBP4EBAUGBasElQQGBboEoQQFBQcFlQQHBQUFoQQIBWQE/gQIBQcFRQSyBAkFbgQJBbIEHgQNBQ8EDQUrBQwFCgUPBA0FDAXvBCwFbgQLBQwFDQUMBQsFCgUNBQsFHgQiBSsF4AO6BA4FDgW6BAYFGwUPBVQEGgUPBfUEXAQQBfsDoAQQBccE1gQRBckEEgURBbgE1QQSBbgEEwUSBbgDEwW4AzICHQUUBfYEywQTBRQF9gQUBRMFSgQVBfgDewQVBd8E5wQWBXIETQQWBeYETgQXBf8D8gQXBfAEbwQYBecEFwUYBfAEMwIZBXEEGgUZBesDjAIaBesDDwUaBUQEiAIcBeoDDwUbBfUEDAQdBRwFHgVxBPUEcwQdBQwE9gQfBR4FHAUdBR4F9gQeBR0FiQIfBboDHgUfBXEEhgQgBWIE/AQgBTcEKAUhBScFIQUoBSkFYgT9BCIFIgX9BCoFCAUjBYwEJQUjBf4EuQQkBZUEJQVABJgEIwQlBZgE/gQkBSUF/AQmBf0EJwUmBZIExQQnBZIEKAUnBVUEkAIoBVUEKQUoBbsDKQW7AzUCKgUpBe8EIgUqBe8EJgUqBf0EDAUrBe8EHgQrBQ0FLAXtA24E7wQpBSwFzgQtBTQE6QQtBYoEogQuBcIDvQQuBaME",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=="},{p:"9w2dDAAAZQ6uDAAAzA7aDAAAKw8VDQAAgg9bDQAA1A+oDQAAIRD5DQAAaBBPDgAAqRCqDgAA3xAMDwAAAhF3DwAAAhHmDwAA4xBSEAAAsBC1EAAAcRAREQAAKRBoEQAA2w+3EQAAhg8AEgAALA9EEgAAzg6AEgAAZw6sEgAA+Q29EgAAiw2sEgAAIw2AEgAAxAxFEgAAagwDEgAAFgy5EQAAyAtoEQAAggsREQAAQQu2EAAACwtUEAAA6wrpDwAA6wp5DwAADgsPDwAARAutDgAAhAtRDgAAzAv7DQAAGQyrDQAAbAxgDQAAxQwaDQAAIw3eDAAAiQ2wDAAASwyvDkIBrQ2JDS0Bqg3SETEBChBCDzQBTAy3EEABwAuxDyQBxwvEDvsASwwoDgMB0w0TDd4Aig6tDTUBAg3EDSgBig6vETYBGw4uEvMAMQ0AEvMAKBDCDvgAhBBkD+QADBAiEDIBxgubEPsAuAxUETIBYgtmD98AYwv/D94Aaw4vDekADA+VDfkALQ1VDeQANQ9METcBhRD9D+UAMBCgEPUAPgxFEfMAXw9jDkYBFQ/HEfIAsg9BEfcAHww+D1AB5gxrDmcBJQwjEFUBQQ11EU4B4Q4eDlYBnA/lDlQBYg+KEG8BLw2OEJkB/Q0KEY4B+A12DpgBtw4CD54BTQ+xD4oB3gwrD5cBGw7vD78B",t:"JAAxADAANwAZADwAIwAwACIAPQA+AB8APQAvAD4AIwAkADAAJQAxACQAPQAhACIAMgApAAAASAAQAEIAKAApADIAOwA+AEsAPgAdAB4AJwAoAEEAOwBFABwAPABQAEwAUAAuAEsANAAnAEEAMQAqADAAIgAwAD0APQAgACEAPQAfACAANABKADEAAwBAAD8AHwA+AB4ARwBCABEAHAAdADsAOwAdAD4ARAA6AEMANAArAFIAFgAXADcALAAWADcAPABMADcAUABRAEwARQA8ABoAUwBSAE0AFwAYADcAGwBFABoAQQAyACsAPgAvAEsABABAAAMACgALADkARgBAAAUARgBNAEAAPAAZABoAQAAzAD8ABgAHADgABwAIADgAPwArADIAEwA2ADUAOQAJAAoALQA5AEMALAA3AEwAOAAIADkALAA1ADYAOQAIAAkAGAAZADcAOAA5AC0AJQAmADEAFQA2ABQANgAWACwANgAVABYASQAwACoAOwAuAEUASQA9ADAANgATABQAQwANAEQADQAOAEQATQBSADMAKgAxAEoARwARABIAEQBCABAAAgADAD8AAAABADIABgA4AEYAEwA1AEcADABDAAsANAAmACcAMQAmADQAAQACAD8ADAANAEMALwA9AEkAKwA/ADMAMgABAD8ABAAFAEAABQAGAEYAMgBBACgAKwA0AEEASgA0AFIARABIAE8ALQBDADoAOQALAEMADwBIAA4ASAAPABAARQAbABwALgA8AEUALQBOADgATgBGADgAEwBHABIANQBCAEcASABCAE8ADgBIAEQAKgBKAFUAOwBLAC4AQABNADMAVgBRAFAALwBJAEsASQAqAFUAUAA8AC4ALABMAFEARgBOAFMAUgArADMATwBUADoAOgBEAE8AQgA1AFEAVAAtADoASwBJAFUAUQA1ACwAUgBWAFUAQgBRAE8ATQBGAFMAUwBWAFIALQBUAE4ATwBWAFQAVgBPAFEAUwBOAFQAUgBVAEoASwBVAFAAVQBWAFAAVABWAFMA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"},{p:"HgedDAAAjAewDAAA8QfgDAAATQgfDQAApQhlDQAA+AiwDQAARQkBDgAAjAlYDgAAzQmzDgAAAgoWDwAAIQqBDwAAHwrwDwAAAApcEAAAzgnAEAAAjgkcEQAARAlwEQAA9Ai+EQAAnggGEgAARAhIEgAA5QeEEgAAfQeuEgAADwe9EgAAoQapEgAAOgZ8EgAA3AVAEgAAggX9EQAALgWzEQAA4QRiEQAAmwQKEQAAWgSvEAAAJgRMEAAACATgDwAACwRxDwAAMAQIDwAAZgSmDgAApwRKDgAA8AT1DQAAPgWlDQAAkQVaDQAA6gUVDQAASQbaDAAAsAauDAAANQXzDj0BigatDTkB/QbiESkB/ggADzwBZQWyEEQB5ATdDy0BtAQRD/IAKAVuDgABqgYvDegApwewDToB4gUIDjIB8Qd8EUABfwceEvgAmgYtEuYAfwkcD+0AKAkvEDcBlwhaDjcB4ASUEPsA0QVPETEBdQSsD9oAPQcsDfIALQiiDf8AAgaQDfAAeQiDEQQBkQm1D/kATgmrEPgAEgl0DvQAVwU/EfQA8QXHEe8AggZgEVwBvgWjDmEB+Qc6DmIBQQiPEIMBkQaDDo0BCAa+D6QBHQgZD5sBQQdKDoUBPAaTEJIBPwcoEYIBLgc7D7QBWgcwELUB",t:"MQAwACMAGQBGABgAIgAwACEAAgA+AAEAHgA9AC8AIgAjADAAJAAxACMAPQAgACEAKAApADIALgAvAEwAJgBAADQALwAuADsAHgA7AB0ARAA6AAYAOwBFABwAMwACAD8AKgBIAEwAKAAyACcAKgAwADEAMAA9ACEAPQAfACAAHgAfAD0ANABIADEAAwAEAD8ALwA7AB4AJgAnAEAAGgAbAEUAGgBFADwASAA0AEsAPwBJADMAFQAWADcAFgAXADcARwA3AEYATQA5AEoAOwAcAB0AMgA+ACsAFQA3ACwAGQAaADwAMgArAEAAKwA+ADMAMgApAD4ADABDADkAOgAFAAYACgBCAAkARgAZADwAPwACAAMAQgAKAAsARAAGAAcAEgBBABEAEgA2ADUAOAAIAAkALQA4AEIANwBHACwAQQBKAEMAUAA2ACwANQBBABIAFwAYADcALQBEADgAJAAlADEAEgATADYAFQAsADYAFAAVADYAKgAvADAARQA7AC4AMAAvAD0ANgATABQAQgA4AAkADAANAEMASQBOADMAKgAxAEgAEAARAEEAQwANAA4APgAAAAEAAAA+ACkAPwAFADoAOAAHAAgAQgAMADkANAAlACYAMQAlADQAMwA+AAIAQwBKADkATAAvACoABQA/AAQASQA/ADoAMgBAACcAKwA0AEAAQQA1AEoADwAQAEEADABCAAsALQBCADkADgAPAEMAQQBDAA8AOABEAAcALQA6AEQARQAbABwALgA8AEUARgA8AEcANwAYAEYATwA8AC4ALABHAFAAKwBLADQASwBMAEgATQA6AC0AKwAzAE4ANQA2AFAATQBJADoATgBNAFEAUgBPAEwASwBOAFEAPABPAEcAOQBNAC0AUgBKAFAATQBOAEkAKwBOAEsALgBMAE8AUQBSAEwATwBQAEcASgA1AFAATQBKAFIATABLAFEATwBSAFAATQBSAFEA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"Zu6I9wAA1e6I9wAARO+I9wAAtO+I9wAAI/CI9wAAkvCI9wAAAfGI9wAAcfGI9wAA4PGI9wAAT/KI9wAAvvKI9wAALvOI9wAAnfOI9wAADPSI9wAAKvTa9wAAKvRJ+AAAKvS4+AAAKvQo+QAAKvSX+QAAKvQG+gAAKvR1+gAAKvTl+gAAKvRU+wAAKvTD+wAAKvQy/AAAKvSi/AAAKvQR/QAAKvSA/QAAKvTw/QAAKvRf/gAAKvTO/gAAKvQ9/wAAKvSt/wAAKvQcAAAAKvSLAAAAKvT6AAAAKvRqAQAAKvTZAQAAKvRIAgAAKvS3AgAAKvQnAwAAKvSWAwAAKvQFBAAAKvR0BAAAKvTkBAAAKvRTBQAAKvTCBQAAKvQxBgAAKvShBgAAKvQQBwAAKvR/BwAAKvTuBwAAKvReCAAAKvTNCAAAKvQ8CQAAKvSrCQAAKvQbCgAAKvSKCgAAKvT5CgAAKvRpCwAAKvTYCwAAKvRHDAAAKvS2DAAAKvQmDQAAKvSVDQAAKvQEDgAA8vM8DgAAg/M8DgAAFPM8DgAApPI8DgAANfI8DgAAxvE8DgAAV/E8DgAA5/A8DgAAePA8DgAACfA8DgAAmu88DgAAKu88DgAAu+48DgAAZu4iDgAAZu6yDQAAZu5DDQAAZu7UDAAAZu5lDAAAZu71CwAAZu6GCwAAZu4XCwAAZu6oCgAAZu44CgAAZu7JCQAAZu5aCQAAZu7rCAAAZu57CAAAZu4MCAAAZu6dBwAAZu4uBwAAZu6+BgAAZu5PBgAAZu7gBQAAZu5wBQAAZu4BBQAAZu6SBAAAZu4jBAAAZu6zAwAAZu5EAwAAZu7VAgAAZu5mAgAAZu72AQAAZu6HAQAAZu4YAQAAZu6pAAAAZu45AAAAZu7K/wAAZu5b/wAAZu7s/gAAZu58/gAAZu4N/gAAZu6e/QAAZu4v/QAAZu6//AAAZu5Q/AAAZu7h+wAAZu5y+wAAZu4C+wAAZu6T+gAAZu4k+gAAZu61+QAAZu5F+QAAZu7W+AAAZu5n+AAAZu739wAAuvPMDasAOu+e+DABOu86+5wBOu/V/bIBOu9xALYBOu+dArcBOu85BboBOu/UB7YBOu9wCqABOu+cDFkB8+66DcUAqPFc+HIBZfNF+AIBbfJoDV0B5u4O+Q4B5u4v+M8AfO8W+P4AVvOM+6EBOu+I/KoB5u6p+00B5u7L+kMBVvMn/rIBOu+0/rMB5u5F/lcB5u5m/VgBVvPDALYBOu9QAbcB5u7gAFoB5u4CAF0B5u4uAlwBVvPvArcBOu98A7cB5u4NA1sBVvOLBbUBOu+HBrIB5u6oBV0B5u7KBF8BVvMmCLMBOu8iCaoB5u5ECFkB5u5lB1sBVvPCCpkBOu9OC40B5u7fCkIB5u4BCk8BQPBoDWAB5u4MDfwA5u4tDCUBF/II+CEBVvPP+XgByvBc+HIBOfEI+CYB9vL/9/IAhfPw+CYBVvMPDHUB3PK8DQQB/fG8DSYBOu/s+X8BVvOt+pIBqvMc+0UBqvP7+1ABVvNJ/a8BqvO4/VYBqvOW/loB5u4j/1oBVvPk/7YBqvMyAVwBVvMQArcBqvOAAlsBqvNeA14B5u7rA10BVvOsBLYBqvMbBVkBqvP6BVwBVvNIB7MBqvO3B1gBqvOVCFkBVvPjCaQBqvMxCz8BsPC8DSMB0e+8DQgBqvM++jUBWvAI+B4Bu/Nf+QsBqvN/DBcBqvPZ/FYBqvN1/10BqvNTAFoBqvM9BF0BqvPYBloBqvN0CVEBqvNSCkgBo+/h++sBo+8v/fYB5O+Z/x4Co+/2Af0Bo+/gBfwB5O9hBCECo+97CPYBo+8uB/oBo+/JCewBo+/1C7QBe/L/+KkBlfG+DMwBo+9F+ZIBo++T+tMBrPJj/BACrPL//h4C7fJqAf4BrPLHAyMCrPJiBhwC7fJpC8kBhe8sDUwBFPP/DF0BrPILCRAC5vKV+FkB4/AEDa0BKPC/+I4B7++aDKkBo/BF/loCo/DgAGQCo/ANA2QCo/DfCjMCYvI1DNgBNPHC+Q0C9/FaAGAC9fF6AmIC9/FZCkAC3PDvCwkCa/CG+egB6vEc+zsC6vEbBWEC0PG3B2AC9/G4/VkCkvBz+hwCbfI++vcBB/EiCV0CofDUB1gCA/GI/F0CxvCHBmMCt/BPBWUCJPEqBHICuvD2AWICrvFqAWcC/fDQ/2kCv/FgCyUCnfG//mcCFvEPCk0C0/GmCFoCFPF0/WMCpvCF+z4CzvEK/EoCsvEZBmMCxfFtA2AC",t:"ugBFAJAAggAAAAEABgAHALYAgQCCAJIAhACBAJIAPwBAAIMAegB7AIUAhACRAIAAdAB1AIYAewCXAIUAkQB+AH8AewB8AJcAgQCEAIAAgACRAH8AbgBvAIcABAHrAPgAiACgAOIAegCWAHkAhQCWAHoAbwBwAJ8AYwBkAIkAlQB3AHgAXQBeAIoA3wDgAJUAlQCbAHcAZABlAKcAeAB5AJYAaQBqAIgAfQCXAHwAdQB2AJsAAgADAJMAnwBxAMMAVwBYAIsAcwB0AJoAkgCTAIQAAgCTAJIAtQAFAAYAIAAhAMQAmgB0AIYAwAAbAMEAxADZACAAjgC2AAcA4QDDAJkAcgBzAJkAsgBVAK0AwwByAJkAUgCxAFEAnwDhAIcAcQCfAHAArADRAPIAEwDUALQAbgCeAG0AuAAQABEAoABsAJ0AnQBsAG0A7ACXALwAhwCeAG4A8wCxAIwAawCgAGoAWABZAK8AxACcAAABXgBfAKsAuwBHAEgAaQCjAGgA6wC8AJEAyQBnAKIAZwBoAKIA+QDzAIwAggABAJIApwDkAIkABADVAAMAYwCmAGIAiQCmAGMAAgCSAAEAZgCnAGUAfgCRALwAFgAXAJQAYQClAGAA3wCVAJYA4wDmAKUApQCrAGAAvwAXABgA3wCWAIUAXQCqAFwAvAB9AH4AqQBaAFsAWwBcAKoAeACWAJUAigCqAF0AhgCbAOAAYQBiAKYA1QAFALUAHAAdAJgA5QDnAKkA+gCGAOAAVwCuAFYAiwCuAFcAwgAdAB4AhgCZAJoArQBVAFYAdwCbAHYAUwCMAFIAUwBUALIAmQBzAJoASgBLALAAwgDuAJgAIgAjAJwAUACNAE4A4QD7AIcATgBPAFAAUQCNAFAAxQAjACQAhwCdAJ4AjQBNAE4AcgDDAHEAjQDTAE0AsABLANMAnwDDAOEAjACxAFIAnQBtAJ4ASwBMANMAoACIAGoAWgCpAK8A4ACbAJUAaQCIAKMAlwB9ALwAjgAHAAgAswCOAAgAswAIAAkA2AAZABoAjwC3AAsAvwDYAO0ACAHAAJgACQAKALcADAAOAI8AvQAVAL4ADQAOAAwAFQC9ABQAlAC9AL4AjwALAAwA2AAaAMAADwCPAA4AEACPAA8AjgDpAP8AuACPABAA0gD3ALsA6wCRAIQA1gC4ABEAFgC+ABUAgwBEALoAFgCUAL4A0QCsADoAuQDXAPQAswC3APYASQDSAEgA1gATALQA6QAKAf8A2AAYABkAwAAaABsAjgCzAOkAdQCbAIYACQC3ALMA1gARABIAHADBABsAHACYAMEAtQAGALYAwgCYAB0A+ACTANUAjgC1ALYAHgAfANkAuADpAPYAvwCUABcAnwCHAG8A7ADfAIUA2gDEACEA9gC3AI8A1AATABQAIADZAB8AJwDHACYA6ACyAK0AxQDvAJwAjQBRALEA8wCwANMAxQCcACMAVQCyAFQAJwChAMcACwC3AAoAJAAlAMUABQGUAO0A2gAhACIA6gC7APcAyAApACoALQDLACwAjACyAOgAyAChACgAWgCvAFkA5wCvAKkApwCJAGQAzAAvADAAiwCtAK4AMwDOADIA5wD9AIsAsgCMAFMAzQAxADIArQBWAK4ALQCkAMsA4gCgAJ0ASgDSAEkAyAAoACkARQBGAJAAuwBGAEcAJwAoAKEARACDAEMAugBEAEUAiACiAKMAQgBDAIMAzACkAC4AoQDIAPAA8QDMANwA/ACIAOIAOgA7ANEAKwAsAMoAMwCoAM4A5gCrAKUA0AA3ADgAWwCqAKkAYACrAF8AzwA1ADYAWACvAIsAzwDdAPUA3gDQADgAzwA0ADUA5QCpAKoAzwCoADQA5QCqAIoA3gA4ADkAPQC5ADwApwDJAOQA1wA9AD4AYQCmAKUAZwDJAGYASgCwANIAPQDXALkAqwCKAF4AQQCDAEAAzAAuAC8ALQAuAKQAQgCDAEEApQCmAOMAgwC6APQA4wCmAIkAPwDXAD4AMwA0AKgAPAC5ANEAOQA6AKwAogBoAKMAkABGALsABQDVAAQAmADAAMEAbACgAGsA2QDuAMIAxgAlACYA7wDFAMYA+wASAREBJQDGAMUAoQDGAMcAxgAmAMcA2wArAMoAyADbAPAA5ADJAKIApwBmAMkA8ADKAAYB2wAqACsApADKAMsAygAsAMsA3AAxAM0AMQDcADAA8QDNAAcBqAAHAc0AqADNAM4AzQAyAM4A3QA3ANAANwDdADYArAACAdAArwDnAIsAPADRADsA8gDRALkA0gCwAPcAuwBIANIATQDTAEwA8wCNALEAFAC9ANQAvQC0ANQA1QC1APgAAwDVAJMAEwDWABIAtAC4ANYA9AA/AIMAkAD0ALoA7QDYAMAAGADYAL8A7gDZAMQAHgDZAMIAIgCcANoAnADEANoA8ADbAMoAyAAqANsA8QDcAM0AzAAwANwA3QDQAPUAzwA2AN0AOQCsAN4ArADQAN4AlwDsAIUA7QCUAL8AFQEYAQgBmADuAAgBhgD6AJkAnADvAAABhwD7AJ0AHAEBAfAAiQDkAA8B8QCkAMwAiAD8AKIAygCkAAYBigDmAAwBqADPAPUABwEMAQ4B5gCKAKsAAgH9ABYB/gAUAfIAiwD9AK0A6gCQALsAuAC0AOkAvQAFAQoBrQD9AOgA/gD0AJAAhACTAPgABAG1AP8A6wAEAbwABAH4ALUAFQEIAe4A7AAEAQkBAQESAe8A+gDhAJkAoQDwAAEB4gCdAPsABgGkAPEA/ADkAKIA9QAXAagADwEGARsBuQD+APIAAwHqAPcAjADoAPkAjQDzANMAkADqAP4A9ADXAD8AAgGsAPIAigAMAeUAuAD2AI8AswD2AOkA8wD5ALAA6AADAfkAjgD/ALUA+ADrAIQA6AD9AAMB9wCwAPkA3wANAeAAFQEAARMBEwEAAfsAxgABAe8AEQHiAPsAEAHwAAYB5QALAecAFAECAfIA9AD+ALkA6gADARQBCgG0AL0AvQCUAAUBEwH7AOEA7gDEAAABoQABAcYAEQH8AOIAFgHnAAsB9QDQAAIB+QADAfcA/QACARQBCQEEAf8AvAAEAewAGgEIAQ0BGQHsAAkBBwEOARsBDwHkABABAgELARcB5gAOAQwBGAHgAA0B7QDAAAgB/wAFAQkBGgEZAQUB/wAKAQUB6QC0AAoBDAELAeUAFwEHAagADgHmAOMADAEHARcBGQENAd8A7QAaAQUBDwEOAeMAGwEGAfEAiQAPAeMAEAHkAPwA/AABARwBBgEPARABEgH7AAABAQH8ABEB7wASAQABAQERARIB4QD6ABMB+gAYARUB6gAUAf4A/QAUAQMBAAEVAe4AEwH6ABUB5wAWAf0ACwECARYBAgEXAfUADAEXAQsB4AAYAfoADQEIARgB7AAZAd8ABQEZAQkBCAEaAe0AGQEaAQ0BBwEbAfEADwEbAQ4B8AAQARwB/AAcARAB",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"},{p:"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",t:"SgBLAK0BLgJaAS8CgwIdAk0AhwHBAcQCMAO9Aa4CggGyAa0BvQEuAi8CTQAdAkwARwCxAUYAiAHCATICZQCIATICsgFHAEgAsgFJAEoAMQLCAcQCKwJcADACSABJALIBYQAxAsEBRgCxASECgwJPAB4CMAK/AcMCVgCzAVUAKgIHA8ICswHCAoMBgwEjArMBVwBYACoCzQE1ACgCKAK5AcACKgJYAIYCBwPJA8IChAOGAcECUgC0ASQCWAGHAi0CrgIsAr4BHQKtAUwAUwBUACMCKwIwAsMCXQAwAlwAUgBTALQBXQG+ASwCIwK0AVMAUAAeAk8AswEqAsICtgK0A4gBVwAqArMBtQE/AEAAzgK8A7sDyQHMAooBhAG3AbUBQgCEAiICVAHGATQCxQIzAscBhAJCAEMArwI0AsYBtwE+ALUBugE7ALYBQAKlAqkC5wLxAvUCPAC2ATsAPgC3AT0ALgAvADcCUAGJAk8BPQC3ATwAOwIvADAArAKAA7YBRAAhAoQCOwPFAboDUwJ6AOkBvQKuAR4CZAGFAmMBkQHeAd8BCAAJAEsChgFgAbsBYgG7AWEB1wFAAdgBZQEfAmQB0wF1AdUBJQJpAbgBFQIkA88CAwAEAOEBygEmAmwB6AFQAtICZgEgAq8BIQJEAEUAWAKAAOwBJQJnAWgBkQIQABEAPALHAg0DvALzAmwDYQG7AWABNwAnArkBMAJdAL8BOQEzAjgBXgC/AV0AOQAnAjgAvwImAsoBXwDAAV4AvQEsAq4CZwElAiACvgIlArgBWwG9AS8CbAEmAmsBXwCHAcABZADCAWMAJAK0Ab0CgwG0ASMCMgJkAGUAYADBAYcBtQEiArwC7wLzArsCWAFZAYcCIwJUAFUAZAAyAsIBHgJRACQCYgAxAmEAagARAmkARgAhAkUArAK2AbcBfQJqAGsAogFrAGwAKQLBArsB5gIfAhkDbABtABAChQG6Aa0CfQIRAmoAfgJvAHAAUABRAB4CrQEdAroCfgISAm8AEwJyAHMAgQIcAhQBFQGiAoECTwJ0AOUBHQKuAfgCbAAQAqIBJAJRAFIAbQBuABACuwIhArEBwwFnAGgAyQFGAswCXgFfAb4BXgG+AV0BYgBjADECrQK6AbYBWwFcAb0BWwEvAloBhQEnAroBLAJcAV0BLAK9AVwBhAIhArABVwFYAS0CngOdA5wDHgIkAr0CJgJqAWsBxgFVAVYBVAFVAcYBKwJaAFsAxgFWAYkBVgBXALMBWQFaAS4ChwG/AcAB2QFCAUMBWAM2AcQBpQE1AX0B2QGPAUIBNAGlATMBpQE0ATUBdQB2AOYBkAFIAdoBxwEzAjkBfAB9AJQBOwHIAToBOgHHATkBDAANAJEBOwGKAcgBNAJTAVQBgwDqAYIA8wEcAR0BNwEzAsQBdgB3AJMBxQFSAVMBfgGgAKgBXgOgA0YDdAB1AOUBPwFAAdcBmQH3AeUCXwGGAb4BhQG5AScCrgK+AYYBlQHqAbQCuQEoAjYAwAKLAc0BiwE6As0BlQHsAe0BWALUAucBNwC5ATYAOQOVAbQCzAEwADEAMgA6AjEAWQK0AuoBlgHVAhIDjAI3AssBzAE7AjAAXAKOAI8AjQCUAowAOgLMATEAigCLAO8BNwA4ACcC7AGBAO0BbAFtAcoBPQIbAD4CNwItAC4A0AFAAqkCNwI7AsYCLQOMAfcCcAHOAW8BbgGMAdEBQQIVABYANwLGAssBjQHSAXIB0gFxAXIBewFOAZICbwHOAYwBGQA8AhgAewFFAnoBywOpAvUC0wF0AXUBSQJFAdwBdwFEAnYBNgOLAcACvwLCA7gBagEmArgBlwHzAZcCjAIrACwAKQCKAigAlgLyAZcBpgGrArUDKgA5AooCKgArADkCXwLzAR0BXwIfAVYCLQA3AowCGgFeAhkBpAIoAIoCiwImAKQCEwOYAbgCFwKbAJwAJwCkAiYAiwIlACYAmQJgAvUB+QLxAZYCjwJAAtABXgKWAvEBzgH3AowBmgCbAPQBjgIeAB8AjwIgACEAswBjArIAgAKrARsCHwAgAD8CPgLPAT0CqAGgABgCmQEYA/kB9wLOAbACYwL4AbEAsALOAdIBHAA+AhsAMwOTAbMCUwKzAuMBkQIRAEICGwA9AhoAPQIZABoA6QLyApICjQIYADwCBAAFAEcCGACNAhcAmQH5AfoBFAAVANQBgAGAAqgARALVAXYBaANpAxQDaABpAHwCxQE0Aq8CUgGIAlEBhAG8AoEDUAFRATYCRgI9AT4B5ABlAv4BRwCyAbEBOwC6AToATwE1Ak4BFABDAhMAWQBaALwBaQFqAbgB1gF5AXoBRQLWAXoBAgOCAboCIQK7ArABRQLLAtYBwgIIA4MBeAHWAY4BigE8AckBjQFzAdMBQQHYAUABAwEEAZ0BaQLwAPEAPgE/AUYCNgKJAlABvgB7Ag8CvQChAbwA2QFDAUQBdQLjAv8CjwHYAUEBRwFKAkYBcABxAKMBFALuAqQB3AFGAUoCSAGQAUcBgQGsAYICqwKnAX4B2gFIAUkBqgKlAX0BCwDeAQoABQO2AhECRgHcAUUBAwLcAN0A2gFJAUoBzgKPAdkB1AFDAhQAQwISABMAsQLTAdUBPgIcAB0AEQASAEICkQENAN0BNAA1AM0BEACQAg8AsALSAY0BrwLGAYkBDQAOAN0B3wEMAJEBNgE3AcQBvwFeAMABkgFHArICMQM3A7ICNAPDAr8BDADfAQsAiAHDAbYC3QEOAA8AigHHAcgBBwDbAQYASwIKAN4BBABHAuEBrQIGA4UBTAGSAUsBIAP2AvgBrwAbAq4A4AFMAU0BGQLDAMQATAHgAZIBWQCGAlgARwIFAJMCkwIFAAYAggGxAbIBZQFmAa8B4AECAOEBAAABAE0BYgEpArsBAgADAOEBtQFBACICfwIbAq8ArAK3AYQB4gFLAZIBYwEpAmIBqAEYArkCDwCQAt0BiAI2AlEBRAFFAUkCiQCKAO8BIgEjAVUCowFxABMCfwGqARoCeADjAXcAxgDHAJ8CxQCfAsQAeAB5AFMCwQB/ARoCdgCTAeYBfABUAnsAowAYAqIA9AGbABcCewBUAukBfgDnAX0AFQIwARYCpAEVAhYCfgB/AFgCFwKmAbgCkwF3AOMBuQIYAvkBewDpAXoA7QGBAIIA7gKqAgMD7gKlAaoC7QGCAOoBgwCEAOoBEwJPAtECdABPAnMAlAF9AOcBMwGlARQC7QHqAZUBWgKHAIgAowHRArIDfAK2AsMB7gGHAFoCIQHrAVcCEgIQAm4AEgJuAG8AWQKFAIYABQMRAqIB7gGGAIcAEAISArcC7AGAAIEAFQIDAyQDWgLvAZYB+QD7AfgAMQEyAaQBpAEWAjEBAwJuAtwA/AH+AP8ATAIvARUCTAItAS4B5QL3AYACLwEwARUCAwGdAQUCGwEcAZcB5AFOAiwBTgIrASwB7wFaAokAMAExARYCUAIpAU0CKAFQAicBMQOyAkcCKQEqAU0CJgFSAiUBLQHkASwBFwGVAl0CdwF4AY4B6AFSAiYBUQIkASUBbgFvAYwBIQEiAesBUQJVAiQBXwKXAvMBMwA0AM0BJgEnAegBPAE9AckBVgFXAYkBIQFXAiABHAHzAZcBZQBmAIgBXAArAlsAHQEeAV8CmQKSAJMAXwBgAIcBVgIfASABOwE8AYoBjABbAosAQQFCAY8BlAJbAowAOgC6ATkA5AIPAqoBFAIyATMBWwLvAYsAtQAOAnoC5AJ6Ag4CXALwAZQCmQJhApIAkwPEA3wDhgDuAVkCkQCSAGECawKnAgACkQCYApAAYAKUAJUA5QF1AOYBJwFQAugBlgD2AWACmABiApcA2wEHAEgCSQLOAtkB9gGWAJcA2gFKAeIBGwGXAfIBIgFVAusBmQKUAGACmQCaAPQBQAIiACMA1wFGAj8B9AGYAWICFwKdAKYBfAJpABECvAFaACsCFwKcAJ0AxAEzAsUCpwGdAJ4APAC3AbYBzQEoAsACQQBCACICpwGeAJ8A+QGjAKQAhQIpAmMBMANDAy4CpQCZAfoBMQJjAMIB+QEYAqMAsQKkA40BYgL2AZcAAgDgAQEAnwB+AacBGwHyARoBgQIUARUB8gFeAhoBswEjAlUAEwEUARwCxQLHAQkDjAI5AisAogAYAqEApQCmAJkBpwD3AaYAqQF/AcIAGQHxARgBlQIXARgBqACpAIABoAChABgCpwGrAqYBrAGBARIBwQDCAH8BFwFdAhYBrQGyAUoApwCoAPcBPwC1AT4AqQCqAIAB1QF1AXYBjwHXAdgBqwB8AaoArQB8AawAdwJ2AtEAdALKAMsAfAGrAKwA2gHiAbICqwF8Aa0ArgAbAqsBEAFxAgoC3gIRAYEBgAGrAYACsgBjArEA8gBpAvEABwIIAp4BIAMYA+UCCQJpAtoCsQD4AX8CcwLJAHQCmQGmAPcB0gFwAXEB7AJjAqEC0QDSAHcCXAKUAo4AewK+AL8ANQE2AX0B+gD7APwABQEGAgQBeAF5AdYBBwAIAEgC/AD9AJoB/ACaAfoA4AHhAZIB/gD8Af0AEwJxAHIALQFMAuQB+AD7AfcA/QH1APYAtAChArMAuAChAaABmgH5APoA+wH5AJoBDgEPAZ8B9wD9AfYA/AGaAf0A/wFpAvIAjwI/AiAAcgFzAY0BAgEFAgEBZAL7AZoBrwEfAmUBzQE6AjMAnAEDAuoCnQEEAQYCVwEtAokBaAFpASUCwwFmAGcAcwF0AdMBAAFvAv8AmwH0APUAXwFgAYYBYABhAMEBCAGbAgcBBgIFAQYBugEnAjkA4wD+AWcCmwJqAgcBAgEDAQUCKwFOAioBCgELAZwC7gDvAJ4BqAG5AiED4AIiAz0D8AAJAu8A9AEXArgCFAKkATIB8wD/AfIA6gAIAukAnQCnAaYBBwLoAOkA7ADtAOsAEwEcAqwBngEIAu4ASQN+AagBCALtAO4A6wAIAuoAHgKuAYMCTgCDAk0A6QAIAgcCSwBMAK0B8wD0AGgCoAGhAQ8C6AAHAnACBwKeAdoCKwLDArwBQABBALUB5wDoAHACaAL/AfMA5ADlAGUC3gELAN8BmgLfAKYCbQFuAdEB4wBnAuIA5AD+AeMAZAKaAfwBfwCAAFgC4QDiAGcCmgLeAN8AAQEEAgABBAJvAgABpgLhAGYC/QGbAfUA9wD7Af0BeQB6AFMCAwKcAW4CZgFnASACDAENAngCwwGIAWYAnwCgAH4BpAClAPoBDwEQAQoCeQINAg0BrQCuAKsBtwKiARACEwGsARIBnwEPAQoCfAGrAYABcQIQAREBCQFrAgACOgOCAu0CeQINAQ4BcgKfAscANwE4ATMCwgAZAqkBwgDDABkCMQLEAsEBwAAaAqoBNALFAVMBEQESAYEBrQG6AoIBGgLAAMEA9AJwAgcCCQLaAp4BDgK3AKABuAC5AKEBagIGAQcBAQEFAgQCoQG5ALoABgIGAWoCoAG3ALgAxwE6AcgBwACqAXsCvQC+AA8CKAI1ADYAuwC8AKEBoQG9AA8CswKTAeMBjgHWAcsCugC7AKEBcAHSAc4BtQIFAp0BDgK2ALcAtgAOArUASwHiAUoB1QBtAtQA1QDWAJ0CDALrAgADnAHqAhcDdwIMAnYCbQKeAtQA3QDeAAMCnQJsAgEC1QCdAm0C3AICAhcDAgLZANoA2wBuAtoABgJqAtsC/QHYApsB2ABsAtcA2QACAmwCCAEJAQACngHvAAkCnQLXAGwCJwObAdgCawIJAQoB2gBuAgICzADNAKACcQLeAt8CNwOQAbICkQEaA94ByQDKAHQCxgCfAsUAygFtAdEBQAKPAiIACgJxAt8CNgJEAzUCzwDQAHYCdgLQANEAhQBZAoQABAIFArUCdQKgAs4AdgLOAM8AsgLiAZIBkwHlAeYBdAILAnMCEgOqA6kDTQEBAOABcwLIAMkAyABzAscA4ACmAt8A/QH7AdgCDQENAgwBqgB8AYABbwLdAvwB7QAIAusA9AFiApkAfwKvALAA+QGkAPoBywHGAvECpAKKAjgCOgIyADMAiwHMAToCOwLMAcYCNwIvADsCyAILA88B1AEVAEECxwI9As8BGQA9AjwCHgCOAh0AHwA/Ao4CqQIMA9ABjgLIAj4CJAClAiMAJQCLAqUCjQIWABcAQQKNAskC0wPUAckCkAIOA+gCygJDAtQBEgBDAkICdwGOAUQCjgHVAUQCewGSAkUC3QGQAugCRgLXAcwCPQFGAskBsgKQAdoBkgHhAUcCCgBLAgkASAJLAs0CSQLcAc4C2QFEAUkCRwGQAUoCkAHcAUoCzQJLAt4BCABLAkgCLwFMAi4BzwJMAhUCSwPkAc8CTQLQAtIC0AJOAuQBKgFOAk0CTwLlAdECEwJzAE8CKQFQAigB0gJQAk0CjgPoAdIC0wJRAhAD6AFRAlICUQIlAVICswJTAukBeABTAuMBfACUAVQClAHpAVQCJAFVAiMB0wJVAlEC0wI4A+sB1QKWAe8B6wFWAlcCVgIgAVcCWALsAdQCfgBYAucBtAJZAu4BhABZAuoBWgKIAIkAlgHuAVoC8AFcAtcC7wFbAtUCkACYAo8AmAKRAGECZwOXAS8D7QJfA7YDlgJeAvIB8QEZAV4CHwFfAh4BlwJfAlYClgBgApUA1gJgAvYBFAP1AdYCmALXAlwCYgKYAJkAmAH2AWICegKhArQAtAC1AHoC+gLdAgQC+wFkAtgC5QDmAGUCcALmAOcAZwLZAmYCAwLeAJoC2QJnAv4B4QBnAmYC9ACbAWgCmwH/AWgCaQL/AdoC8ABpAgkCiAMAAqcCJwMoAxUDDAF4AgsBnAKnAmsC2QBsAtgA3AJsAgICHQMBAtwCdwKeAusCbgLbANwAnAECAm4CbwIEAt0C/AH/AG8C8AJlAvQCZQLmAHAC3gJxAhEBcgLhAv0CCgLfAp8BnwLgAhkC4QJzAgsCxwBzAnICywDMAHQCzQDOAKAC/wLjAgADoALiAnQC4wJ2AgwCzgB2AnUC0wCeAtIAngLTANQAeAINAqcCCgGcAmsCDgGfAXkCnwENAnkC5AIOAqABGAO5AvkBwAB7Ar8AqgEPAnsCtgJ8AhECwwFoAHwCawCiAX0CogERAn0CcACjAX4CowESAn4CsQB/ArAA9gJ/AvgBfwL2AhsCqACAAvcBogIVARYBowKCAqwBHAKjAqwBgQKjAhwCgwJOAE8ArgEdAoMChAJDAEQAsAEiAoQCZAEfAoUC5gKFAh8CWQC8AYYCvAEqAoYCWQEuAocCLgItAocCUgHFAYgCxQE2AogCNgI1AokCNQJPAYkCKgCKAikA5wKKAjkCOAL1AosCJQClAiQAjAIsAC0AywE5AowCyQKNAjwCFgCNAkECyAKOAj8CHQCOAj4CjwIhACIA0AE/Ao8CQgLKAg4D3QHoApEBQgKQApECkAIQAJECNQLpAk4BGgPNAt4BBgDbAZMC2wFHApMClAKNAI4A8AFbApQCGAHxAZUC8QFdApUCzAOXAZcC1gL1AWACVgLrATgD8AHXAhED1wKYAmECjwCYAlwCmQKTAJQA9QFhApkC2QIcA2YCAwKaAuoCCAEAApsCAAJqApsCCwF4ApwCpwKcAngCnQLWANcAAQJtAp0CngJtAusC0gCeAncC4AKfAnICxACfAhkC4gKgAnUCdALMAKACoQJ6AuwCYwKzAKECFgFdAqICgQKoAqMCqAKBAqICowKoAu0CpAInACgAOAKLAqQCqQKlAosCIwClAkAC4QCmAuAAZgKaAqYCnwFUAw0C3AIBAmwCogJdAqgCmAH0AbgCigLnAjgC9QKpAosCmQO3AgQDowETAtECqAEhA0kDggKjAu0ChAG1AbwCIAIlAr4CbAPzAj8DcwPAA78CuwHBAoYBhwHEAjQDiQFGA68CigHMAgkD0wGxAo0BxwI8Aj0CywLQA44BQwLKAkIC2wExA0cCSALNAtsB6QGUATIDzwLkAUwClgESA+4B0wLrAVUCBgLbAp0B/wEVA9oCBQOiAbcCQwMtAi4CBAMSAqMBnwNSA1gDtgNfA2ADXQJfA+0C5QIYA5kBxgM9A3gD+AKuAb0CuwKxAe8CggECA7EBuwLzArABIgKwAfMC8wK8AiICCAO0AYMBAgMjA+8CJgK/ArgBrQKAAwYDjQPKAR8DuQEGA8ACuQGFAQYDjQMfA3ID5gIpAoUCvAHDAgcDBwMqArwBKQLmAoIDNAO/AYcBggOEA8ECiAE1A8IBMAMuAr0BCQPHAYoBCQNuA8UCiwE2A8wBHwPKAdEBzwE+AsgCyQLUAUEC0AEMAz8CzwELA8cCxwILA20D1AMPA9ADDQMmA8kCjgEPA9UBRQKSAvICDwOxAtUB1wGPATwDNgLFATsDkQHoAhoDTgHpApICkAE3A9wBvAPOAtwBpAHuAgMD0AJNAk4CSwPPAiQDlAHUAs8D5QGTATMDBAO3AhICswLpATIDlAHnAdQCUQLoARADOAPTAqcDlQE5A+wBEAPoAY4DEQNbAvABqwPVAhED9gGYARMDYQIUA9cC9QEUA2ECEQPVAlsCZAL8Ad0C/gEeA9kCZQLwAv4BZQOdAdsCmwEVA/8BcAL0AmUCFgNqAgACLANBAxwDFwMCApwBFwOQA5UD+gIEArUCZALdAvsC/ALeAoEBqQEZAuACTgPHAyIDCwLiAv4CcgJzAuECkQPeAvwCCwJ0AuIC4AJyAv0CdQJ2AuMC4QL+Av0CDAJ3AusC4gL/Av4CDwLkAqABxgOqAX8BGwL2AoAC7AL4AWMCHwKvARkDtAEIA60D8QI5AssBOQLxAucCkAJCAg4D8gLLAkUCGwPpAjUCRwNvA70DmgJmAhwD2wJqAhYDAQIdA20CKgMAA+sC5AKwA3oCsAOqAUIDqAJdAu0C8QH5Al8DpQHuAhQCqgIBAwMDugIdAvgCKQMZA68B2AL7AicD/gHwAh4DzAE2A8YC9QI4AucCGwNHA+kC0gMOA6IDIwM/A+8CYQO5A74CBwLaAvQC2gLwAvQC9QLxAkgDLQMfA9EBIAP4AewC5QKAAvYCPAINA8kCPwIMA8gCtAGtA70CAgPvArEBEwPWAvYBXwP5AmADtwMWA4cDZAL7AtgC3QL6AvsCKAP6ArUCgQGCAqwDdwM6A0kD4QILAv4CewMiA0oD4gJ1Av8C/QJKAyID4wIMAgADkwMqA8QDKgPrAh0DAAMqA5MDWQN/A1IDMwPRAuUBugL4AgIDIwMCA/gCAwMBAyQDFQKkAQMDVgPRAjMDUgOqAn0BRQNZA1IDxAHFAgoDtgGAA60CcgM2A78DlgOXA5QDggPBAikChQMHA2IDYgOCA4MDUQNEAzsDrwJGA24DbgNGAwoDBQO3ApkDyAIMA8oDJQNmA0ADigNmA4kDyAIlAwsDbQMlA0ADsQKlA6QDowPTAyYD0QPyAnAD0QPSA6IDDgPKAqMD0AJLA3QD1ALsATkD1wIUA2kDtALuARIDEQNpA4sDVgI4A80DuAK1A2ADjANgA/kCagPWAhMDlgJnA/kCJwP6AigD2gIVAysDHQPrAm0C6gKaAhwDYwPqAhwDFwNjA2QDLgMYAyADPQOpAeACIAIpA68BIwP4Aj4DoQPoAg4D6QJHA/ICNgI7A0QDzALXATwD2QIeAywD6gJjAxcDkAMXA2QDDQJ2A6cCKwPwAtoC8AIrAx4DjAEtA9EB8QJxA0gDIAPsAi4D5QL2AiADGAN5A7kCLgNCA08D4AL9AiID/QL+AkoDvQKtA/gCrwM+A4YDTQMkAwEDVwNNAzMDSAOJA8sDQAP3ArACxwJtAw0DpAOwAo0B+gInA/sCmwEnAxUDZQO1Ap0BHAPZAiwDvgIpAyACPwPzAu8CTAPDA3UD3wJVA1QDKAOmAxUDQQMsA6YDKwOmAx4DLAMeA6YD9wJmAy0DygPLA4kDegKwA+wCLgPsArADaQMvA8wDLwNoA2cDMAOuApQDwgE1A8QC2wHNAjED3AE3A7wDjwM5A6gD0ALkAUsDJAN9A0sDMwNNA1YDsQM0A8QCrgKEA5QDnQO0AwUDNQNQA7EDBgNzA78DcgNIA3EDzQJrAzEDNwMxA2sDpwPTAhADiwOqA6sDEgOpA9UDjgOPAxADSQOrAn4BgQGsA/wCugPFAa8CCQPMAlEDzgI8A48BRANRAxsDewOSAyIDIQN5A3oDhgOFA4MDrgMZAykD1gMjAz4DbAM/A7gDpANAA7ACbQMmAw0DKANlA7cDFgNkA4cDPQPGA6kBLgNPAxgDMANQA0MDXANaA1MDCQNRAzsDGwM1AkQDfQFYA1IDRgNcA14DXAMtAloDLQJDA1oDuwNHAxsDcANHA70D8QLGAnEDigMfAy0DyAMhA3oDOgOrAkkDfAP+Av8CSgNVA3sDTQNXA30D0AJ0A9IC3wJUA58BKgMdA3UDVgNNAwEDMwOzAlcDdwPFA6wDTwN4A3oDTwNCA3gDeQNPA3oDMAOYA1ADWgNbA1MDzAI8A1EDGwNRAzwDfQE2AVgDRQObA1kDQwNbA1oDWwOzA1MDewNVA98CVANMA3YDVQNKA3wDVANVA8QDfwMBA6oCowGyAwQDswIyA1cDVwN+A30DxAEKA1gDRgOgAwoDsgNZAwQDVgMBA38DWwNDA1ADXgNcA1MDNQOzA1ADUwOzA10DRgOJAVwDLQJcA4kBXQOzA7QDmgMFA5kDngNdA50DoAOfA1gD8QFfA10CagOMA2gDEwO4AmADuAKmAbUDvAJsA4EDwQO+AsAD5gIZA4MDhAOuAoYBhwMcA0EDYwOHA2QDiAMWAwACdQOIA3YD2wIWA7cDKAO1AmUDQANmA/cCiQNmAyUDlwFnA5YCLwNpA2gDagNoAxQD+QJnA2gDaQPMA4sDaQMRA9cC1gJqAxQDjAMTA2ADGgPXA80CcAO9A9cDuQNsA7gDgAOBA2EDJQNtAwsDJgNtA0ADxQJuAwoDCQM7A7oDuwMbAzwDvgM3A2sDoQMaA+gC8gJHA3ADxgI2A3EDcgNxAzYDwAK/AzYDHwNIA3IDwANzAwYDvwLKAY0DfgN0A0sDjgN0A48DHQPcApUDiANkAxYDVAN2Aw0CdQN2A0wDIQN3A0kDdwPIA8UDxgN4A0IDxwN4Az0DuQJ5AyEDGANPA3kDxwN6A3gDyAN6A04DkQPfAt4CewORA5ID/gJ8A0oD/wIAA5MDTQN9AyQDfgNXAzIDfgMyA84DSwN9A34DUgN/A6oCVgN/A1kDgQOAA6wCgANhA8EDgQOsAoQBgQNsA7kDgwOCA+YChAOCA2IDgwOvA4YDhgMIA4UDBwOWA2IDlgMHA5cDCAPCAskDYgODA4UDrwODAxkDhgM+A60DHAOHA2MDhwNBA7cDdgOIA6cCkAOIA3UDygOJAyUDSAMfA4oDZgOKAy0DSAOKA4kDzQOLA8wDqQOqAzgDaAOMA/kCEwOMA2oDvwONA3IDvwKNA3MD0gJ0A44DdAPOA48DzwOPA84DjwPPAzkDiAOQA2QDlQN1Ax0DkgORA/wC3wKRA3sDxQOSA/wCIgOSA04DKgPDA8QD/wKTA3wDlAOEA5YDmAOUA5cDFwOVA9wCdQOVA5ADYgOWA4QDlwMHA8MCwwI0A5cDmAOXAzQDmAM0A7EDMAOUA5gDmwMEA1kDmQObA5oDnAOaA0UDnQNdA7QDmgObA0UDBAObA5kDnwOcA0UDXgNTA54DBQOaA50DnAOdA5oDXgOeA5wDUwNdA54DUgOfA0UDoANYAwoDXgOcA6ADnwOgA5wDowPUAw4DGgOhA9IDjgHQAw8D0QPQA8sC0wOjA8oCowMmA6UDpQOxAg8DQAOkAyYDpQMPA9QDJgOkA6UDFQOmAysDQQOmAygDEAOoA6cDOQO0AtUDjwOoAxADqAM5A9UDOAOnA6kDpwOoA9UDqwOqAxIDqgOLA80D1QKrAxIDiwOrAxEDggI6A6wDdwOsAzoDhgOtAwgD+AKtAz4DuAOuAykDPwMjA9YDGQOuA68DrwOuA9YDqgGwA+QCLgOwA0IDNQOxA8QCmAOxA1AD0QJWA7IDWQOyA1YDUAOzA1sDtAOzAzUDiAG0AzUDtAO2AgUDqwI6A7UDtgM6A+0CYAO1A7YDOgO2A7UDKAO3A0ED2wK3A2UDrgO4Az8DuQO4AykDvgK5AykDgQO5A2EDrwJuA7oDCQO6A24DzgK7AzwDRwO7A28DvgO8AzcDuwO8A28DbwO8A74DvQO+A9cD1wO+A2sDbwO+A70DBgO/A8ACvwNzA40DwQPAAwYDvgLCA8ADgAPBAwYDvgLBA2EDuAHCA74CvwLAA8IDwwNMA8QDKgN1A8MDVAPEA0wDfAPEA1UDkgPFA04DrAPFA/wCqgHGA0IDqQHGA38BIgPHAz0DegPHA04DxQPIA04DIQPIA3cDBwOFA8kDCAPJA4UDyALKAyUDywPKAwwDqQLLAwwDywP1AkgDlwHMAy8DzQPMA5cCVgLNA5cCqgPNAzgDfgPOA3QDzwPOAzIDlAHPAzIDOQPPA9QC0QPLAvIC1APQA6ID0gPRA3AD0APRA6IDGgPSA3ADDgPSA6ED1AHTA8oCJgPTA8kCDgPUA6IDpQPUA6MDEgPVA7QC1QOpA6cDrwPWAz4DPwPWA64DzQLXA2sDcAPXAxoD",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"},{p:"Mc+dDAAAn8+wDAAABNDgDAAAYdAfDQAAuNBlDQAAC9GwDQAAWNEBDgAAoNFYDgAA4NGzDgAAFdIWDwAANdKBDwAAMtLwDwAAE9JcEAAA4tHAEAAAotEcEQAAV9FwEQAAB9G+EQAAsdAGEgAAV9BIEgAA+M+EEgAAkc+uEgAAIs+9EgAAtM6pEgAATs58EgAA781AEgAAlc39EQAAQs2zEQAA9MxiEQAAr8wKEQAAbsyvEAAAOsxMEAAAHMzgDwAAH8xxDwAARMwIDwAAesymDgAAu8xKDgAAA831DQAAUc2lDQAApc1aDQAA/c0VDQAAXM7aDAAAw86uDAAASM3zDj0Bns6tDTkBEM/iESkBEtEADzwBec2yEEQB+MzdDy0Bx8wRD/IAPM1uDgABvc4vDegAus+wDToB9c0IDjIBBdB8EUABk88eEvgArc4tEuYAktEcD+0APNEvEDcBqtBaDjcB9MyUEPsA5M1PETEBicysD9oAUM8sDfIAQNCiDf8AFc6QDfAAjdCDEQQBpNG1D/kAYdGrEPgAJdF0DvQAas0/EfQABM7HEe8Als5gEVwB0c2jDmEBDNA6DmIBVdCPEIMBpc6DDo0BHM6+D6QBMdAZD5sBVM9KDoUBT86TEJIBU88oEYIBQc87D7QBbc8wELUB",t:"MQAwACMAGQBGABgAIgAwACEAAgA+AAEAHgA9AC8AIgAjADAAJAAxACMAPQAgACEAKAApADIALgAvAEwAJgBAADQALwAuADsAHgA7AB0ARAA6AAYAOwBFABwAMwACAD8AKgBIAEwAKAAyACcAKgAwADEAMAA9ACEAPQAfACAAHgAfAD0ANABIADEAAwAEAD8ALwA7AB4AJgAnAEAAGgAbAEUAGgBFADwASAA0AEsAPwBJADMAFQAWADcAFgAXADcARwA3AEYATQA5AEoAOwAcAB0AMgA+ACsAFQA3ACwAGQAaADwAMgArAEAAKwA+ADMAMgApAD4ADABDADkAOgAFAAYACgBCAAkARgAZADwAPwACAAMAQgAKAAsARAAGAAcAEgBBABEAEgA2ADUAOAAIAAkALQA4AEIANwBHACwAQQBKAEMAUAA2ACwANQBBABIAFwAYADcALQBEADgAJAAlADEAEgATADYAFQAsADYAFAAVADYAKgAvADAARQA7AC4AMAAvAD0ANgATABQAQgA4AAkADAANAEMASQBOADMAKgAxAEgAEAARAEEAQwANAA4APgAAAAEAAAA+ACkAPwAFADoAOAAHAAgAQgAMADkANAAlACYAMQAlADQAMwA+AAIAQwBKADkATAAvACoABQA/AAQASQA/ADoAMgBAACcAKwA0AEAAQQA1AEoADwAQAEEADABCAAsALQBCADkADgAPAEMAQQBDAA8AOABEAAcALQA6AEQARQAbABwALgA8AEUARgA8AEcANwAYAEYATwA8AC4ALABHAFAAKwBLADQASwBMAEgATQA6AC0AKwAzAE4ANQA2AFAATQBJADoATgBNAFEAUgBPAEwASwBOAFEAPABPAEcAOQBNAC0AUgBKAFAATQBOAEkAKwBOAEsALgBMAE8AUQBSAEwATwBQAEcASgA1AFAATQBKAFIATABLAFEATwBSAFAATQBSAFEA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},{p:"RsidDAAAtMiuDAAAG8naDAAAeskVDQAA0slbDQAAI8qoDQAAcMr5DQAAuMpPDgAA+cqqDgAAL8sMDwAAUct3DwAAUsvmDwAAM8tSEAAAAMu1EAAAwMoREQAAecpoEQAAKsq3EQAA1skAEgAAfMlEEgAAHsmAEgAAt8isEgAASci9EgAA2sesEgAAc8eAEgAAFMdFEgAAusYDEgAAZsa5EQAAGMZoEQAA0sUREQAAkcW2EAAAW8VUEAAAO8XpDwAAO8V5DwAAXsUPDwAAk8WtDgAA08VRDgAAG8b7DQAAacarDQAAvMZgDQAAFMcaDQAAcsfeDAAA2MewDAAAm8avDkIB/ceJDS0B+cfSETEBWcpCDzQBm8a3EEABD8axDyQBF8bEDvsAm8YoDgMBIsgTDd4A2sitDTUBUsfEDSgB2civETYBa8guEvMAgccAEvMAeMrCDvgA1MpkD+QAXMoiEDIBFsabEPsACMdUETIBssVmD98As8X/D94AusgvDekAW8mVDfkAfMdVDeQAhclMETcB1cr9D+UAf8qgEPUAjsZFEfMAr8ljDkYBZMnHEfIAAspBEfcAbsY+D1ABNsdrDmcBdcYjEFUBkMd1EU4BMckeDlYB7MnlDlQBscmKEG8Bf8eOEJkBTcgKEY4BSMh2DpgBBskCD54BncmxD4oBLscrD5cBa8jvD78B",t:"JAAxADAANwAZADwAIwAwACIAPQA+AB8APQAvAD4AIwAkADAAJQAxACQAPQAhACIAMgApAAAASAAQAEIAKAApADIAOwA+AEsAPgAdAB4AJwAoAEEAOwBFABwAPABQAEwAUAAuAEsANAAnAEEAMQAqADAAIgAwAD0APQAgACEAPQAfACAANABKADEAAwBAAD8AHwA+AB4ARwBCABEAHAAdADsAOwAdAD4ARAA6AEMANAArAFIAFgAXADcALAAWADcAPABMADcAUABRAEwARQA8ABoAUwBSAE0AFwAYADcAGwBFABoAQQAyACsAPgAvAEsABABAAAMACgALADkARgBAAAUARgBNAEAAPAAZABoAQAAzAD8ABgAHADgABwAIADgAPwArADIAEwA2ADUAOQAJAAoALQA5AEMALAA3AEwAOAAIADkALAA1ADYAOQAIAAkAGAAZADcAOAA5AC0AJQAmADEAFQA2ABQANgAWACwANgAVABYASQAwACoAOwAuAEUASQA9ADAANgATABQAQwANAEQADQAOAEQATQBSADMAKgAxAEoARwARABIAEQBCABAAAgADAD8AAAABADIABgA4AEYAEwA1AEcADABDAAsANAAmACcAMQAmADQAAQACAD8ADAANAEMALwA9AEkAKwA/ADMAMgABAD8ABAAFAEAABQAGAEYAMgBBACgAKwA0AEEASgA0AFIARABIAE8ALQBDADoAOQALAEMADwBIAA4ASAAPABAARQAbABwALgA8AEUALQBOADgATgBGADgAEwBHABIANQBCAEcASABCAE8ADgBIAEQAKgBKAFUAOwBLAC4AQABNADMAVgBRAFAALwBJAEsASQAqAFUAUAA8AC4ALABMAFEARgBOAFMAUgArADMATwBUADoAOgBEAE8AQgA1AFEAVAAtADoASwBJAFUAUQA1ACwAUgBWAFUAQgBRAE8ATQBGAFMAUwBWAFIALQBUAE4ATwBWAFQAVgBPAFEAUwBOAFQAUgBVAEoASwBVAFAAVQBWAFAAVABWAFMA",e:"AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"}]};var Sa=n=>Uint8Array.from(atob(n),A=>A.charCodeAt(0)).buffer,zn=matchMedia("(prefers-reduced-motion:reduce)").matches;function Sf(){let n=document.createElement("canvas");n.width=n.height=256;let A=n.getContext("2d");A.fillStyle="#fffaf2",A.fillRect(0,0,256,256),A.fillStyle="#e2102c";for(let e=0;e<4;e++)for(let i=0;i<4;i++){let s=i*64,r=e*64;(i+e)%2?A.fillRect(s+4,r+4,56,56):(A.fillRect(s+24,r-6,16,76),A.fillRect(s-6,r+24,76,16))}A.fillStyle="#fffaf2";for(let e=0;e<4;e++)for(let i=0;i<4;i++)if((i+e)%2)for(let[s,r]of[[16,16],[36,16],[16,36],[36,36]])A.fillRect(i*64+s,e*64+r,12,12);let t=new hi(n);return t.wrapS=t.wrapT=Fn,t.colorSpace=Ut,t.anisotropy=8,t}function eC(n,A,t){let e=document.createElement("canvas"),i=new Vr({canvas:e,antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!!window.SHOT});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.toneMapping=qt,e.style.cssText="display:block;width:100%;height:100%;touch-action:pan-y;cursor:pointer";let s=new nn,r=new yt(24,1,.1,50),o=new Gn(i);s.environment=o.fromScene(new Kr,.03).texture,s.environmentIntensity=A=="ca"?.55:.4;let a=new Fi(16777215,A=="sh"?2.1:1.9);a.position.set(-2,3,4),s.add(a);let c=new he;s.add(c);let l=A=="sh"&&Sf(),u=[],B=[],g=Ol[A].map((O,z)=>{let iA=new Int16Array(Sa(O.p)),Z=new Uint16Array(Sa(O.t)),RA=new Uint8Array(Sa(O.e)),W=RA.length,rA=0,pA=0;for(let PA=0;PA<W;PA++)rA+=iA[PA*3],pA+=iA[PA*3+1];rA/=W,pA/=W;let vA=A=="wa"?.09:0,uA=(A=="wa",1),wA=[],ut=[],SA=[];for(let PA of[1,-1])for(let YA=0;YA<W;YA++)wA.push((iA[YA*3]-rA)/16e3,(iA[YA*3+1]-pA)/16e3,PA*(iA[YA*3+2]/16e3*(PA>0?1:uA)+vA)),ut.push(iA[YA*3]/16e3*3.8,iA[YA*3+1]/16e3*3.8);for(let PA=0;PA<Z.length;PA+=3)SA.push(Z[PA],Z[PA+1],Z[PA+2]),SA.push(W+Z[PA],W+Z[PA+2],W+Z[PA+1]);let KA=new Map;for(let PA=0;PA<Z.length;PA+=3)for(let YA=0;YA<3;YA++){let ot=Z[PA+YA],it=Z[PA+(YA+1)%3],_=it+"_"+ot;KA.has(_)?KA.delete(_):KA.set(ot+"_"+it,[ot,it])}let $A=new Map([...KA.values()]),GA=[];for(;$A.size;){let PA=$A.keys().next().value,YA=PA,ot=[];for(;$A.has(YA);){ot.push(YA);let it=$A.get(YA);$A.delete(YA),YA=it}GA.push(ot)}let gt=new zt;gt.setAttribute("position",new Rt(new Float32Array(wA),3)),gt.setAttribute("uv",new Rt(new Float32Array(ut),2)),gt.setIndex(SA),gt.computeVertexNormals();let rt=new bA(t[A=="wa"?0:z%t.length]),Ot=A=="sh"?new He({map:l,roughness:.85,sheen:.6,sheenRoughness:.5,sheenColor:new bA("#ffd9d9")}):A=="ca"?new He({color:rt,roughness:.16,clearcoat:1,clearcoatRoughness:.06}):new He({color:rt,roughness:.35,clearcoat:.6,clearcoatRoughness:.2}),qA=new he,Tt=new ht(gt,Ot);if(Tt.userData.i=z,qA.add(Tt),u.push(Tt),A!="wa"){let PA=new He({color:A=="sh"?new bA("#17120f"):rt.clone().multiplyScalar(.82),roughness:A=="sh"?.7:.25});for(let YA of GA){if(YA.length<8)continue;let ot=new Un(YA.map(it=>new b(wA[it*3],wA[it*3+1],0)),!0);qA.add(new ht(new wi(ot,YA.length*2,A=="sh"?.0105:.0075,6,!0),PA))}}else{let PA=[],YA=[];for(let AA of GA)for(let ZA=0;ZA<AA.length;ZA++){let IA=AA[ZA],NA=AA[(ZA+1)%AA.length],m=PA.length/3;for(let p of[IA,NA])PA.push(wA[p*3],wA[p*3+1],vA,wA[p*3],wA[p*3+1],-vA);YA.push(m,m+1,m+2,m+2,m+1,m+3)}let ot=new zt;ot.setAttribute("position",new Rt(new Float32Array(PA),3)),ot.setIndex(YA),ot.computeVertexNormals(),qA.add(new ht(ot,new _e({color:new bA(t[t.length-1]),roughness:.5,side:2})));let it=[],_=0;for(let AA=0;AA<W;AA++)_=Math.max(_,wA[AA*3+2]-vA);let Lt=[...Array(W).keys()].filter(AA=>!RA[AA]).sort((AA,ZA)=>wA[ZA*3+2]-wA[AA*3+2]);for(let AA of Lt){if(wA[AA*3+2]<vA+(_<.045?_*.94:.037))break;it.every(ZA=>Math.hypot(wA[AA*3]-wA[ZA*3],wA[AA*3+1]-wA[ZA*3+1])>.082)&&it.push(AA)}let At=new sn(new pi(.02,14,10),new bn({toneMapped:!1}),it.length),nt=new Mt;it.forEach((AA,ZA)=>{nt.position.set(wA[AA*3],wA[AA*3+1],wA[AA*3+2]+.008),nt.updateMatrix(),At.setMatrixAt(ZA,nt.matrix),At.setColorAt(ZA,new bA("#fff3c4"))}),At.userData.x=it.map(AA=>wA[AA*3]+rA/16e3),B.push(At),qA.add(At)}return c.add(qA),{g:qA,x:rA/16e3,y:pA/16e3,s:0,v:0,h:0,hv:0,a:0,av:0,on:zn}}),E=0,C=0,f=0,d=0,M=0,S=-.12,x=.22,v=0,D=0,h=0,Q=0,U=new bA("#fff6cf"),I=new bA("#c98a2e");function R(O){let z=Math.min(.028,(O-f)/1e3);f=O,h||(h=O);let iA=!1;v+=((S-d)*60-v*9)*z,d+=v*z,D+=((x-M)*60-D*9)*z,M+=D*z,c.rotation.set(-d,M,0),g.forEach((Z,RA)=>{!Z.on&&O-h>120+RA*70&&(Z.on=!0,Z.v=5);let W=Z.on?1:0;Z.v+=((W-Z.s)*190-Z.v*(A=="ca"?8:13))*z,Z.s=Math.max(.001,Z.s+Z.v*z),Z.hv+=(-Z.h*150-Z.hv*9)*z,Z.h+=Z.hv*z,Z.av+=(-Z.a*110-Z.av*6)*z,Z.a+=Z.av*z;let rA=Z.h*1.6;Z.g.position.set(Z.x,Z.y+Math.max(Z.h,-.02)*.8,Math.abs(Z.a)*.05),Z.g.scale.set(Z.s*(1-rA*.5),Z.s*(1+rA),Z.s*(1-rA*.5)),Z.g.rotation.set(0,Z.a,-Z.a*.22),(!Z.on||Math.abs(Z.s-1)+Math.abs(Z.v)*.05+Math.abs(Z.h)+Math.abs(Z.hv)*.05+Math.abs(Z.a)*.3+Math.abs(Z.av)*.03>.004)&&(iA=!0)}),B.length&&Q>0&&(Q-=z,iA=!0,B.forEach(Z=>{Z.userData.x.forEach((RA,W)=>Z.setColorAt(W,Q<=0||Math.sin(RA*9+O*.011)>-.2?U:I)),Z.instanceColor.needsUpdate=!0})),i.render(s,r),iA||Math.abs(S-d)+Math.abs(x-M)+Math.abs(v)+Math.abs(D)>.004?C=requestAnimationFrame(R):C=0}let H=()=>{!C&&E&&T&&(f=performance.now(),C=requestAnimationFrame(R))},T=!1;zn&&g.forEach(O=>O.s=1);let G=O=>{let z=g[O];if(z){z.hv=zn?.3:1.15,zn||(z.av=(O%2?-1:1)*9),Q=1.6;for(let iA of[O-1,O+1])g[iA]&&!zn&&(g[iA].hv+=.45);H()}},V=new Si,j=new MA;e.addEventListener("pointermove",O=>{if(zn)return;let z=e.getBoundingClientRect();x=((O.clientX-z.left)/z.width-.5)*.9,S=-((O.clientY-z.top)/z.height-.5)*.7,H()}),e.addEventListener("pointerleave",()=>{x=.22,S=-.12,H()}),e.addEventListener("click",O=>{let z=e.getBoundingClientRect();j.set((O.clientX-z.left)/z.width*2-1,1-(O.clientY-z.top)/z.height*2),V.setFromCamera(j,r);let iA=V.intersectObjects(u)[0];iA?G(iA.object.userData.i):g.forEach((Z,RA)=>setTimeout(G,RA*60,RA))});let k=new ResizeObserver(()=>{let O=n.clientWidth,z=n.clientHeight;if(!O||!z)return;E=O,i.setSize(O,z,!1),r.aspect=O/z;let iA=Math.tan(12*Math.PI/180);r.position.set(0,0,Math.max(1.06/(iA*r.aspect),.4/iA)+.15),r.updateProjectionMatrix(),!C&&T&&i.render(s,r),H()});k.observe(n);let $=new IntersectionObserver(O=>{T=O[0].isIntersecting,T&&H()});return $.observe(e),n.replaceChildren(e),{poke:G,stop(){T=!1,cancelAnimationFrame(C),k.disconnect(),$.disconnect(),i.dispose(),i.forceContextLoss()}}}export{eC as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
