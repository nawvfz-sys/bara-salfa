// يفحص أسئلة «فاميلي فيود»: كل جواب وكل كلمة ثانية له توصل لنفس المكان على اللوحة، والنقاط معقولة، والسؤال مو مكرر في «طابق أو اختلف»
//   node .github/party-test/feud-data.js
const fs=require("fs"),vm=require("vm"),path=require("path"),R=path.join(__dirname,"../.."),rd=f=>fs.readFileSync(path.join(R,f),"utf8");let bad=0;const no=m=>{bad++;console.log("✗ "+m)};
const room=rd("shared/room.js").match(/const words=[\s\S]*?filter\(Boolean\);/)[0],w={};
const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>"":stub,apply:()=>stub});
const c=vm.createContext({window:w,Rounds:stub,Stage:()=>stub,setInterval(){},Room:{start:()=>stub}});
vm.runInContext(room+";Room.words=words;",c);vm.runInContext(rd("feud/data.js").replace("window.FEUD","var FEUD=window.FEUD"),c);vm.runInContext(rd("feud/game.js"),c);
const {QQ,CN,hit}=w.FeudBank,seen=new Set();
QQ.forEach((q,n)=>{if(q.a.length<5||q.a.length>6)no(q.q+": عدد الأجوبة "+q.a.length);const s=q.a.reduce((a,x)=>a+x.v,0);if(!(s>=70&&s<=100))no(q.q+": مجموع النقاط "+s);if(seen.has(q.q))no("مكرر "+q.q);seen.add(q.q);
  q.a.forEach((a,i)=>{if(a.t.length>22)no(q.q+": جواب طويل "+a.t);a.k.forEach(k=>{const h=hit(n,k);if(h!==i)no(`${q.q}: «${k}» حق «${a.t}» راح لـ «${h<0?"ولا شي":q.a[h].t}»`)})});
  ["سلحفاة","مدري والله","زرافة"].forEach(t=>{if(hit(n,t)>=0&&!/اللعب|القلم|الورقة/.test(q.q))no(q.q+": «"+t+"» انحسبت «"+q.a[hit(n,t)].t+"»")})});
// كلام لاعبين انرفض أو انحسب غلط قبل: [السؤال، جواب اللاعب، المكان الصح]
[["وانت بعيد","ريحتي","عطرك"],["ما ينقبل في وظيفة","خبرته قليلة","ما عنده خبرة"],["الطبخة تخرب","حرقتها","احترقت"],["الطبخة تخرب","زاد الماي","موية كثيرة"],["الطبخة تخرب","نست الملح","نقص مقادير"],["الطبخة تخرب","كثر الملح","ملح زايد"]]
  .forEach(([s,t,g])=>{const n=QQ.findIndex(q=>q.q.includes(s)),h=n<0?-1:hit(n,t);if(h<0||QQ[n].a[h].t!==g)no(`${s}: «${t}» لازم تنحسب «${g}»`)});
const t=rd("tabiqhum/index.html"),i=t.indexOf("const QS=["),old=new Set(vm.runInNewContext(t.slice(i+9,t.indexOf("];",i)+1)));QQ.forEach(q=>{if(old.has(q.q))no("موجود في طابق أو اختلف: "+q.q)});
console.log(QQ.length+" سؤال: "+CN.map((n,k)=>n+" "+QQ.filter(q=>q.c===k).length).join("، ")+(bad?`\n${bad} غلط`:"\nكله تمام"));process.exit(bad?1:0);
