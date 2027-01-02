// شاشة العرض لكل الألعاب: مضيف حقيقي ولعيبة وهميين يرسلون من نفس الشبكة، ونصوّر كل مرحلة ونفتش كل اللي راح للشاشة عن أي سر.
//   node .github/party-test/servers.js & python3 -m http.server 8765 &   ثم   node .github/party-test/tv-games.js <مجلد الصور أو -> [لعبة لعبة:إعداد …]
//   KICK=1 نفس اللعب، بس المضيف يطرد لاعب في كل مرحلة جديدة (صاحب الدور لو فيه) من زر «🚪 طرد»، واللعبة لازم تكمل لآخرها
const {chromium}=require('playwright'),http=require("http");
const PORT=8800+process.pid%900,base="http://localhost:"+PORT+"/",WS="ws://localhost:9991",Q="?broker="+encodeURIComponent(WS),OUT=process.argv[2]&&process.argv[2]!=="-"?process.argv[2]:"";
const w=ms=>new Promise(r=>setTimeout(r,ms)),any=a=>a[Math.floor(Math.random()*a.length)];let fails=0;
const KICK=!!process.env.KICK;
const NAMES=["نواف","سعد","ريم","فهد","عبدالرحمن","نورة"];
const sub=(H,p,v)=>v===undefined?null:{k:"sub",key:H.key,pid:p,v};
const i4=(H,p)=>sub(H,p,{i:p.charCodeAt(0)%2*(H.qq&&H.qq.tf?1:2),ms:2500});
const noG=v=>(v.opts||[]).concat(v.cards||[]).every(o=>o.g===undefined&&!o.p),has=(v,t)=>!!t&&JSON.stringify(v).includes(t);
const __ar=H=>H.cells.map((_,i)=>i);
const T=H=>H.set&&H.set.mode==="teams",tm=(H,p)=>H.players.find(x=>x.pid===p).team;
/* لكل لعبة: key مفتاح التخزين، n عدد اللعيبة، set إعدادات، bot وش يرسل اللاعب، host وش يسوي المضيف بعد التصوير، leak يرجع وصف السر لو تسرّب */
const tap=async(h,q)=>{const b=q&&await h.$(q);if(b){await b.click().catch(()=>{});}};
const G={
  sabbaq:{key:"sq",set:{n:2},bot:i4,leak:(s,S,v)=>s.phase!=="reveal"&&!noG(v)},
  talmih:{key:"tl",set:{n:2,dur:3},bot:(H,p,S,i)=>sub(H,p,{t:i%2?S.x[0]:"جوابي غلط "+i,ms:1000}),slow:3500,
    leak:(s,S,v)=>s.phase==="play"&&(S.x.some(x=>JSON.stringify({...v,ppl:0,teams:0,env:0}).includes(x))||s.qq.h.some((h,i)=>!v.env[i]&&has(v,h))||has(v,"جوابي غلط"))},
  jawib:{key:"jw",max:KICK?4:0,set:{n:2},bot:i4,leak:(s,S,v)=>["pick","play"].includes(s.phase)&&!noG(v)},
  qaddir:{key:"qd",set:{n:2},bot:(H,p,S,i)=>sub(H,p,Math.round(S.x*(1+(i-2)*.13))),late:3400,leak:(s,S,v)=>s.phase==="play"&&JSON.stringify(v.line)!=='{"idle":1}'},
  wazzi3:{key:"wz",set:{n:3},late:8500,time:120000,bot(H,p,S,i){const w=H.scores[p],a=[0,0,0,0];if(H.phase!=="play"||!w)return null;const x=S.x,y=(x+1)%4,h=Math.floor(w/2/5000)*5000;if(H.tb?!i:i%3===0)a[x]=w;else if(i%3===1){a[x]=h;a[y]=w-h}else a[(x+2)%4]=w;return sub(H,p,a)},
    leak:(s,S,v)=>s.phase==="play"&&(v.rows||v.box.wait||v.box.f||v.box.l.some(b=>Object.keys(b).join()!=="t"))||["cd","tie"].includes(s.phase)&&(v.box||has(v,s.qq.q))},
  daqqiq:{key:"dq",set:{n:2,mem:3},bot:(H,p,S,i)=>sub(H,p,i%2?S.q.map(x=>x.a):[0,1,2]),leak:(s,S,v)=>s.phase==="play"&&(!noG(v)||v.img||v.sq)},
  laffiq:{key:"lf",set:{total:2},bot(H,p,S,i){if(H.phase==="write")return i===3?[{k:"knew",key:H.key,pid:p},sub(H,p,"كذبة رابعة")]:sub(H,p,"كذبة "+(["أولى","ثانية","ثالثة","رابعة","خامسة","سادسة"][i]||i));const l=S.map.map((m,k)=>k).filter(k=>!S.map[k].by.includes(p));return sub(H,p,any(l))},
    leak:(s,S,v)=>s.phase==="write"&&has(v,"كذبة ")||s.phase==="vote"&&(!noG(v)||v.cards.some(c=>c.x))},
  darb:{key:"db",set:{win:1},prep(H){H.board.forEach((b,i)=>{b.o=i>=10&&i<14?0:i%5===2&&i!==12&&i<10?1:null})},
    bot(H,p,S,i){const t=tm(H,p),n=H.n;if(H.phase==="pick")return t===H.turn?{k:"pick",pid:p,n,i:14}:null;if(H.phase==="ask")return i===1?{k:"buzz",pid:p,n}:null;if(H.phase==="buzz")return p===H.cur.by?{k:"ans",pid:p,n,t:"غلطه"}:null;return t===H.cur.bt?{k:"ans",pid:p,n,t:"ثانيه"}:null},
    slow:2200,host:async(h,H)=>{if(H.phase==="res"){const b=await h.$$('[data-c=right]');for(const x of b){const t=await x.evaluate(e=>e.dataset.i);if(H.cur.tries[t].b===0)return x.click()}}},
    leak:(s,S,v)=>["ask","buzz","steal"].includes(s.phase)&&(v.ans||s.phase==="ask"&&s.end-s.dur*1000+1500>Date.now()&&v.ws.length>4&&v.ws.every(x=>typeof x==="string"))},
  mazad:{key:"mz",set:{n:2},bot(H,p,S,i){if(H.phase==="bid")return p===H.bd[H.bt]?sub(H,p,H.bid&&H.bid.n>=4?0:(H.bid?H.bid.n:1)+1):null;if(H.phase==="who")return tm(H,p)===H.bid.t?{k:"me",key:H.key,pid:p}:null;if(H.phase==="go")return sub(H,p,1);if(H.phase==="perf"&&p===H.jd)return Array(H.round===1?H.bid.n:2).fill({k:"cnt",key:H.key,pid:p,d:1}).concat(H.round===1?[]:[{k:"sub",key:H.key,pid:H.perf,v:0}]);if(H.phase==="pick")return sub(H,p,any(H.players.filter(x=>x.team===tm(H,p)&&x.pid!==p)).pid)},
    leak:(s,S,v)=>s.set.kind==="mate"&&["cd","bid","go","pick"].includes(s.phase)&&has(v,S.x)},
  kilma:{key:"kw",set:{loops:1},max:3,bot(H,p,S,i){if(H.phase==="clue")return sub(H,p,H.per>1?["تلميح","شبيه"]:[["زرافه","زرافه","طاوله","كرسي","مروحه","سجاده"][i]||"كلمه"+i]);if(H.phase==="check")return sub(H,p,1);return sub(H,p,H.round%2?"برتقال":0)},
    leak:(s,S,v)=>["clue","check"].includes(s.phase)&&["زرافه","طاوله","كرسي","مروحه","سجاده"].some(x=>has(v,x))||["clue","check","guess"].includes(s.phase)&&(v.ans||has(v,'"w"'))},
  ardi:{key:"ar",set:{dur:10,rounds:3,kind:"sq"},time:110000,bot(H,p,S,i){const D=H.du,r=H.round;if(H.phase==="own")return{k:"own",pid:p,g:H.gid,l:Array.from({length:H.need[p]||0},(_,j)=>(i+j)%18)};if(H.phase==="pick"&&p===H.at){const l=__ar(H).filter(c=>H.cells[c].o!==p);return l.map(c=>({k:"atk",pid:p,r,c}))}
      if(H.phase==="vs")return D.p.includes(p)?{k:"rdy",pid:p,r}:{k:"vt",pid:p,r,v:i%2};if(H.phase==="duel"&&p===D.p[D.w])return D.n<3?{k:"ans",pid:p,r,n:D.n,ms:900,g:S}:D.n<4?{k:"pass",pid:p,r,n:D.n,ms:900}:null;if(H.phase==="res"&&D.ask===p)return{k:"go",pid:p,r,v:1};return null},
    host:(h,H)=>H.phase==="own"?h.evaluate(()=>{for(let j=0;j<9;j++){const b=document.querySelector("[data-c=own]:not(.on)");if(b&&!document.querySelector(".ow0~.b"))b.click()}}):H.phase==="pick"&&H.at===H.host?h.evaluate(()=>{const c=document.querySelector('[data-c=cell]');c&&c.click();const b=document.querySelector('[data-c=atk]');b&&b.click()}):H.phase==="vs"?tap(h,"[data-c=rdy]"):H.phase==="duel"&&H.du.p.includes(H.host)?tap(h,"#kp"):H.phase==="res"?tap(h,"[data-h=next]"):0,
    leak:(s,S,v)=>s.phase==="duel"&&!s.du.pu&&!!v.ans,sec:"s=>s.du&&s.du.q.length?Ardi.TP[s.du.t].q[s.du.q[0]][1]:0"},
  bain:{key:"bn",set:{loops:1,goal:1},max:3,bot(H,p,S,i){if(H.phase==="clue")return sub(H,p,"بيت جدتي");if(H.phase==="side")return sub(H,p,i%2?"l":"r");if(!T(H))return sub(H,p,Math.max(0,Math.min(180,S.x+(i-2)*11)));if(p===H.g||tm(H,p)!==H.tt)return null;return H.pv?{k:"ok",key:H.key,pid:p,v:H.pos}:{k:"mv",key:H.key,pid:p,v:100}},k:H=>[H.phase,H.key,H.round,H.pv], // الموافقة بعد ما يوصل المؤشر، وإلا تضيع لو سبقته
    
    leak:(s,S,v)=>["clue","dial","side"].includes(s.phase)&&(v.dial.x!==undefined||!T(s)&&v.dial.nd.length)},
  // الأجوبة من بنك اللعبة نفسها: واحد من كل 3 غلط، عشان نمر على السرقة والغلطات
  feud:{key:"ln",set:{n:3},shots:3,time:150000,k:H=>[H.phase,H.key,H.n,H.round].join(),host:(h,H)=>["fintro","fmid","frev"].includes(H.phase)?tap(h,"[data-h=next]"):0,sec:"s=>{const B=FeudBank;return{b:s.q==null?[]:B.QQ[s.q].a.map((a,i)=>s.f[i]?0:a.t),f:s.fs&&s.fs.q.map(q=>[B.QQ[q].q,B.QQ[q].a[0].t,B.QQ[q].a[1].t])}}",
    bot(H,p,S,i){if(!(H.inr||[]).includes(p)||H.done[p])return null;if(H.phase==="pick")return sub(H,p,H.round%2?"play":"pass");if(H.phase==="fast")return sub(H,p,S.f.map(x=>x[1+H.fs.i]));if(!["face","play","steal"].includes(H.phase))return null;
      const l=S.b.filter(Boolean),bad=H.phase==="steal"?H.round===2:H.phase==="play"&&(H.round===1?H.n%2:H.round===2);return{k:"g",pid:p,key:H.key,n:H.n,t:bad?"سلحفاة":l[l.length-1]}},
    leak:(s,S,v)=>["face","pick","play","steal"].includes(s.phase)&&(v.fam.l.filter(x=>x).length!==s.f.filter(Boolean).length||v.fam.l.some(x=>x&&S.b.includes(x.t)))||["fintro","fast","fmid"].includes(s.phase)&&(v.clu||S.f.some(f=>has(v,f[0])))},
  // محد يعرف مين وقّف ولا وقته قبل الكشف
  ihsibha:{key:"ih",set:{n:2},slow:4600,bot:(H,p,S,i)=>H.phase==="play"&&Date.now()>H.goAt?sub(H,p,H.tg+[0,-13,42,-90,155,6][i%6]):null,k:H=>[H.phase,H.key,H.round,H.phase==="play"&&Date.now()>H.goAt],
    leak:(s,S,v)=>s.phase==="play"&&(v.line||v.rows||v.cnt||v.dur||v.ppl.some(p=>p.s!==undefined))},
  kaddab:{key:"kd",n:4,set:{cups:3,t:0},time:110000,shots:2,host:h=>h.evaluate(()=>{const H=__o.H();if(H.nextAt)H.nextAt=1}),k:H=>[H.phase,H.key,H.round],bot(H,p,S,i){if(p!==H.cur)return null;if(H.phase==="cup")return sub(H,p,{u:[0,1,2].find(u=>!H.cl[p].includes(u))});if(H.phase!=="turn")return null;return H.last&&(H.fc||H.pile>2)?sub(H,p,{l:1}):sub(H,p,{c:S.h[p].slice(0,2)})},
    leak:(s,S,v)=>v.kd&&(v.kd.c&&s.phase!=="reveal"||v.kd.b!=null&&s.phase!=="sipped")||["deal","turn"].includes(s.phase)&&/كذب ب|جوكر/.test(JSON.stringify(v))},
  // طور الكورة: كل 3 ألعاب في غرفة (k1 لين k4)، والإجابات من داخل صفحتها
  koora:{key:"kr",shots:3,whole:1,time:200000,max:0,k:H=>[H.phase,H.key,H.rd,H.qn,H.q&&H.q.st].join(),sec:"s=>{const m=s.pl&&s.pl[s.rd]&&s.pl[s.rd].m,q=s.q;if(!q||s.rv)return null;const K=Koora;return{m,x:m==='zoom'?[K.PL.find(p=>p.k===K.PIC(q.i)).n]:m==='career'?[K.PL.find(p=>p.k===q.k).n]:m==='whoami'?[K.PL.find(p=>p.k===K.WH[q.i][0]).n]:m==='lineup'?q.h.filter(i=>!q.g[i]).map(i=>K.LU[q.i].r.flat()[i][0]):m==='bid'?K.BD[q.i].a.filter((_,i)=>!q.g.includes(i)).map(a=>a[0]):[],a:m==='lineup'?q.h.map(i=>[i,K.LU[q.i].r.flat()[i][0]]):m==='bid'?K.BD[q.i].a.map((a,i)=>[i,a[0]]):0,h:m==='whoami'?K.WH[q.i].slice(1):0,xo:m==='xo'?q.b.map((v,i)=>v?0:(K.PL.find(p=>[q.r[i/3|0],q.c[i%3]].every(x=>p.b.includes(x)||p.c===x)&&!q.u.includes(p.k))||{}).n):0}}",
    bot(H,p,S,i){if(H.phase==="judge")return tm(H,p)!==H.q.pd.t?{k:"jd",pid:p,v:1,key:H.key}:null;if(H.phase!=="play"||!S)return null;const q=H.q,m=S.m,my=tm(H,p)===q.turn;
      if(["quiz","link","score","more"].includes(m))return sub(H,p,{i:i%(m==="more"?2:4),ms:3000});if(m==="rank")return sub(H,p,{o:[0,1,2,3],ms:3000});if(m==="fee")return sub(H,p,{v:20+i*17,ms:3000});
      if(m==="lineup")return i<4?{k:"ln",pid:p,i:S.a[i][0],t:S.a[i][1]}:null;
      if(m==="xo"){const c=S.xo.findIndex(x=>x);return my&&H.players.find(x=>x.team===q.turn).pid===p?{k:"xo",pid:p,key:H.key,c,t:q.mv===1?"لاعب مجهول":S.xo[c]}:null}
      if(m==="bid"){if(!my)return null;const one=H.players.find(x=>x.team===q.turn).pid===p;if(q.st==="bid")return one?q.cur>=3?{k:"no",pid:p,key:H.key}:{k:"up",pid:p,key:H.key,v:q.cur+1}:null;return one?S.a.slice(0,q.cur).map(([i,t])=>({k:"nm",pid:p,key:H.key,i,t})):null}
      return i===1?sub(H,p,{g:S.x[0],ms:9000}):null},slow:4500,
    leak:(s,S,v)=>S&&["play","judge"].includes(s.phase)&&(v.ans||!noG(v)&&S.m!=="bid"||v.line&&!v.line.idle||v.mt&&v.mt.s[0]!=="؟"||S.x.some(x=>x.length>3&&has({...v,big:0,kick:0,teams:0,cards:S.m==="career"?0:v.cards},x))||S.m==="more"&&v.cards.some(c=>c.n!=="؟")||S.m==="rank"&&v.clu||S.h&&S.h.some((h,i)=>!v.clu[i][1]&&has(v,h)))},
  // الألعاب اللي لها شبكتها: own. sec تنحسب داخل صفحة المضيف من نفس الحالة، وترجع السر وقتها. fin متى توقف
  jaras:{own:1,ns:"jaras",set:{q:3},k:H=>[H.phase,H.qi,H.cur&&H.cur.lock.length],bot:(H,p,S,i)=>H.phase==="play"&&i&&!H.cur.lock.includes(tm(H,p))?{k:"buzz",pid:p,ti:H.qi*100+(H.sw||0)}:null,
    host:(h,H)=>tap(h,H.phase==="buzz"?H.qi===1||H.qi===0&&!H.cur.lock.length?"#bNo":"#bOk":H.phase==="reveal"?"#bNext":""),sec:"s=>s.cur&&QB[s.cur.q].a",leak:(s,S,v)=>["play","buzz"].includes(s.phase)&&(v.ans||S.length>3&&!v.big.includes(S)&&!v.kick.includes(S)&&has(v,S))},
  sitmiya:{own:1,ns:"sitmiya",set:{cats:4},time:110000,shots:3,k:H=>[H.phase,H.cur&&H.cur.q,H.cur&&H.cur.stage],bot(H,p,S,i){if(H.phase!=="board")return null;const b=H.board.findIndex(x=>!x.s.some(y=>y));if(b<0)return null;const l=b;return{k:"pick",pid:p,b,l,n:H.board.reduce((a,r)=>a+r.q.filter((_,j)=>r.s[j]).length,0)}},
    async host(h,H){if(H.phase==="play")return tap(h,"#bReveal");if(H.phase==="judge"){if(H.cur.b===H.board.length-1)await h.evaluate(()=>{const H=__o.H();H.board.forEach((r,b)=>r.q.forEach((_,i)=>{if(b!==H.cur.b||i!==H.cur.l)r.s[i]=r.s[i]||"x"}))});await tap(h,H.cur.l%3===2?"#bNobody":`[data-win="${H.cur.l%2}"]`)}},
    sec:"s=>s.cur&&QB[s.cur.q].a",leak:(s,S,v)=>s.phase==="play"&&(v.ans||S.length>3&&!v.big.includes(S)&&!v.kick.includes(S)&&!has(v.bd||"",S)&&has(v,S))},
  top10:{own:1,ns:"top10sa",set:{rounds:1},shots:4,k:H=>[H.phase,H.log.length,H.cur],bot(H,p,S,i){const race=H.set.mode==="race",k=H.set.teams?"t"+tm(H,p):p,n=H.log.length;if(H.phase!=="play"||race&&i!==n%5+1||!race&&k!==H.order[H.cur])return null;return{k:"guess",pid:p,r:H.round,n:p+n,g:n%4===1&&n<12?"تخمين غلط "+n:S[(n*7)%S.length]}},
    sec:"s=>s.li==null?[]:LISTS[s.li].items.map((x,i)=>s.found[i]?0:x.label).filter(Boolean)",fin:H=>H.phase==="done",leak:(s,S,v)=>s.phase==="play"&&(v.top.filter(x=>x.t).length!==Object.keys(s.found).length||S.some(x=>x.length>3&&!v.big.includes(x)&&has(v.top,x)))},
  talmiha:{own:1,ns:"shifra",n:6,shots:4,time:110000,k:H=>[H.phase,H.stage,H.cap[H.turn],H.turn,H.clues.length,H.rev.filter(x=>x!=null).length],bot(H,p,S,i){if(H.phase!=="play"||tm(H,p)!==H.turn)return null;const c=H.cap[H.turn]===p;if(!H.cap[H.turn])return{k:"cap",pid:p};if(H.stage==="clue")return c?{k:"clue",pid:p,w:"زمهرير",n:4}:null;if(c)return null;const f=t=>S.findIndex((k,j)=>k===t&&H.rev[j]==null);const l=H.clues[H.clues.length-1].hit.length;return[{k:"pick",pid:p,i:f(H.turn)},{k:"reveal",pid:p,i:f(l===2?2:H.turn)>=0?f(l===2?2:H.turn):f(H.turn),t:H.turn,ci:H.clues.length}]},
    one:1,sec:"s=>dec(s)",leak:(s,S,v)=>s.phase==="play"&&(v.cells.some((c,i)=>s.rev[i]==null&&(c.s!==undefined||c.g||c.p))||has(v,s.kx))},
  tabiqhum:{own:1,pre:(h,v)=>v&&h.evaluate(()=>[...document.querySelectorAll(".seg button")].find(b=>b.textContent.trim()==="فرق").click()),ns:"mawja",init:H=>{H.total=2},half:1,k:H=>[H.phase,H.round],bot:(H,p,S,i)=>H.phase==="answer"?{k:"ans",pid:p,r:H.round,t:["كبسة سرية","كبسة سرية","مندي سري","كبسة سرية","برقر سري","مندي سري"][i%6]}:null,
    host:(h,H)=>tap(h,{judge:"#bScore",reveal:"#bNext"}[H.phase]),sec:"s=>0",leak:(s,S,v)=>s.phase==="answer"&&(v.cards||has(v,"سري"))},
  qool:{own:1,ns:"qoolbas",set:{target:2,t:30},shots:2,k:H=>[H.phase,H.turn,H.cn],bot(H,p,S,i){if(H.phase==="ready")return p===H.desc?{k:"go",pid:p}:null;if(H.phase!=="play"||H.res.length>=3)return null;const a=H.team?["ok","skip","flag"][H.res.length]:H.res.length===1?"skip":"ok";return p===H.desc?{k:a,pid:p,cn:H.cn}:null},
    host:(h,H)=>H.phase==="play"&&H.res.length>=3?tap(h,"#bStop"):H.phase==="done"?tap(h,"#bStart"):0,fin:H=>H.phase==="done"&&H.turn%2===0&&H.scores[0]!==H.scores[1],
    sec:"s=>s.card>=0&&CARDS[s.card]?[CARDS[s.card].w,...(CARDS[s.card].f||[]),...s.res.map(r=>CARDS[r.i].w)]:[]",leak:(s,S,v)=>["ready","play"].includes(s.phase)&&S.some(x=>x.length>2&&has({...v,teams:0,kick:0,who:{...v.who,t:0}},x))},
  // bara:2 وbara:3 دخيلين و3 دخلاء: كل واحد يصوّت على عددهم، وكل دخيل يخمّن بروحه
  bara:{own:1,n:7,ns:"barasalfa",start:'#bRound',pre:(h,v)=>v&&h.click(`[data-no="${v}"]`),half:1,k:H=>[H.phase,H.round,Object.keys(H.gu||{}).length],bot(H,p,S,i){if(H.phase==="roles")return{k:"ready",pid:p,r:H.round};
      if(H.phase==="vote"){const o=H.inRound.filter(x=>x!==p),n=H.ds.length;return{k:"vote",pid:p,r:H.round,t:[...o.filter(x=>H.ds.includes(x)===(i!==1)),...o.filter(x=>H.ds.includes(x)===(i===1))].slice(0,n)}}return null},
    host:async(h,H)=>{if(H.phase!=="reveal")return;await h.evaluate(([t,m])=>m.forEach(x=>__b.publish(t,JSON.stringify(x))),["barasalfa/v2/"+H.code+"/act",H.ds.map((p,j)=>({k:"guess",pid:p,r:H.round,i:j?H.options.find(x=>x!==H.word):H.word}))]);if(H.ds.includes(H.players[0].pid))await tap(h,`[data-guess="${H.word}"]`)},
    fin:H=>H.phase==="reveal"&&H.guess!=null,late:1500,sec:"s=>s.word==null?null:[CATS[s.cat].w[s.word],s.out]",leak:(s,S,v)=>(["roles","vote"].includes(s.phase)||s.phase==="reveal"&&s.guess==null)&&(has(v,S[0])||s.phase!=="reveal"&&(v.bars||v.ans||has(v,"كان")))},
  ghadr:{own:1,ns:"ghadr",n:6,half:1,shots:3,init:H=>{H.cfg.counts={traitor:1,chief:0,guard:1,seer:1,avenger:1}},k:H=>[H.phase,H.night,H.vk,H.rev&&H.rev.k],bot(H,p,S,i){const s=H._s,al=H.inGame.filter(x=>H.alive[x]&&x!==p),R=s&&s.roles,tr=R&&H.inGame.filter(x=>R[x]==="traitor");
      if(H.phase==="roles")return{k:"ready",pid:p,g:H.game};if(H.phase==="night"){const t=al.filter(x=>!tr.includes(x));return{k:"night",pid:p,g:H.game,n:H.night,a:{kill:t.find(x=>R[x]==="avenger")&&H.night===1?t.find(x=>R[x]!=="avenger"):t[0],save:H.night%2?p:al[0],check:al[0]}}}
      if(H.phase==="vote")return{k:"vote",pid:p,vk:H.vk,t:H.night===1?(R[p]==="avenger"?"-":al.find(x=>R[x]==="avenger")||"-"):tr[0]===p?"-":tr[0]};if(H.phase==="revenge")return p===H.rev.pid?{k:"rev",pid:p,rk:H.rev.k,t:al[0]}:null;return null},
    host:(h,H)=>tap(h,H.phase==="morning"?H.winner?"#bOver":"#bVote":H.phase==="verdict"?H.winner?"#bOver":"#bNightGo":""),sec:"s=>H._s&&H._s.roles",
    leak:(s,S,v)=>["roles","night"].includes(s.phase)&&(v.ppl.some(x=>x.r)||s.phase==="night"&&v.ppl.some(x=>x.s!==undefined&&x.s!=="x"))||s.phase==="vote"&&(v.bars||v.ppl.some(x=>x.r))||s.phase!=="over"&&/"(خاين|الخاين|الحارس|العرّاف|المنتقم)"/.test(JSON.stringify(v.ppl||""))&&s.phase!=="morning"}
};
// مثّلها: البطاقة تطلع والوقت واقف لين الممثل يقول جاهز
G.wala={...G.qool,ns:"walakalma",set:{target:2,t:30},k:H=>[H.phase,H.turn,H.cn,!!H.deadline],bot:(H,p,S,i)=>H.phase==="play"&&!H.deadline?(p===H.desc?{k:"rdy",pid:p,cn:H.cn}:null):G.qool.bot(H,p,S,i)};
const kset=l=>({m:l,n:{quiz:1,zoom:1,career:1,lineup:1,more:1,whoami:1,xo:1,link:1,fee:1,score:1,rank:1,bid:1}});
const VAR={show:{mode:"show"},k1:kset(["quiz","zoom","career"]),k2:kset(["lineup","more","whoami"]),k3:kset(["xo","link","fee"]),k4:kset(["score","rank","bid"]),t:{mode:"teams"},out:{kind:"out",dur:8},big:{per:4},s:{mode:"solo"},team:{kind:"team"},pick:{pm:"pick"},ph:{src:"ph"},sq:{src:"sq"},race:{mode:"race",teams:0}};
const ALL=["sabbaq","sabbaq:t","talmih","talmih:t","jawib","jawib:t","qaddir","qaddir:t","wazzi3","daqqiq:ph","daqqiq:t","laffiq","darb","mazad","mazad:team","kilma:s","kilma:t","ardi","ardi:big","ardi:out","bain:s","bain:t","kaddab","ihsibha","ihsibha:show","koora:k1","koora:k2","koora:k3","koora:k4","feud","jaras","sitmiya","top10","top10:race","talmiha","tabiqhum","tabiqhum:t","qool","wala","bara","bara:2","bara:3","ghadr"];

async function play(br,name){
  const log=[],ok=(c,m)=>{if(!c){fails++;log.push("  ✗ "+m)}};
  const [id,vr]=name.split(":"),g=G[id];
  const mk=async(vp,who)=>{const c=await br.newContext({viewport:vp});await c.addInitScript(()=>{Object.defineProperty(window,'ROOMS_URL',{get:()=>'ws://localhost:99',set(){}});
      // نمسك كل اللي تطلعه view للشاشة ومعه الحالة وقتها
      let tv;window.__f=[];window.__x=c=>(0,eval)(c);Object.defineProperty(window,"TV",{configurable:true,get:()=>tv,set(x){tv=x;const a=x.attach;x.attach=o=>{window.__o=o;const v=o.view;o.view=s=>{const r=v(s);window.__f.push(JSON.stringify([s,r]));return r};a(o)}}})});
    const p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>ok(0,'خطأ '+who+': '+e.message));p.on('console',m=>{if(m.type()==="error"&&/TypeError|ReferenceError/.test(m.text()))ok(0,who+": "+m.text().slice(0,300))});return p};
  const h=await mk({width:390,height:844},"المضيف"),sock=[];
  try{
  await h.goto(base+id+"/"+Q);await h.click(g.own?"#bCreate":"[data-h=create]");await h.fill("#inName",NAMES[0]);await h.click(g.own?"#fCreate button[type=submit]":"form button.go");
  const code=(await h.textContent(".code")).trim(),n=(g.n||6)+(KICK?3:0),ns=id==="bara"?"barasalfa/v2/":(g.ns||id)+"/v1/";
  await h.evaluate(([u,t])=>new Promise(r=>{const c=mqtt.connect(u);window.__b=c;c.on("connect",()=>{c.subscribe(t+"zz");setTimeout(r,500)})}),[WS,ns+code+"/"]);
  const send=m=>h.evaluate(([t,m])=>m.forEach(x=>__b.publish(t,JSON.stringify(x))),[ns+code+"/act",[].concat(m).filter(Boolean)]);
  for(let i=1;i<n;i++){await send(Object.assign({k:"hello",t:"hello",name:NAMES[i]||"لاعب"+i,pid:"b"+i+"botbot"},{}));await w(60)}
  for(let t=0;t<10&&await h.evaluate(n=>__o.H().players.length<n,n);t++){await w(400);for(let i=1;i<n;i++)await send({k:"hello",name:NAMES[i]||"لاعب"+i,pid:"b"+i+"botbot"})}
  await h.waitForFunction(n=>__o.H().players.length===n,n);
  await h.evaluate(s=>{Object.assign(__o.H().set||(__o.H().set={}),s);__o.commit()},{...g.set,...VAR[vr]});
  if(g.init)await h.evaluate(f=>{(0,eval)(f)(__o.H());__o.commit()},g.init.toString());if(g.pre)await g.pre(h,vr);
  await h.click('[data-tv=on]');const c=(await h.textContent(".tvc .n")).trim(),t=await mk({width:1280,height:720},"الشاشة");
  t.on('websocket',s=>sock.push(decodeURIComponent(s.url())));
  await t.goto(base+"tv/"+Q+"#"+c);await t.waitForSelector(".mn");
  const cnt={},shot=async ph=>{cnt[ph]=(cnt[ph]||0)+1;
    if(OUT&&cnt[ph]<=(g.shots||2))await t.screenshot({path:`${OUT}/${id}${vr?"-"+vr:""}-${ph}${cnt[ph]}.jpg`,type:"jpeg",quality:78})
    const r=await t.evaluate(()=>{const o=[],st=document.createElement("style");st.textContent="*{animation:none!important;transition:none!important}";document.head.append(st);for(const s of[".mn",".sd"]){const e=document.querySelector(s);if(e&&(e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3))o.push("ما كفّى "+s+" "+[e.scrollHeight,e.clientHeight,e.scrollWidth,e.clientWidth])}
      const m=document.body.innerText.match(/.{0,15}(undefined|null|NaN|\[object|[٠-٩]).{0,15}/);if(m)o.push(m[0]);st.remove();return o});ok(!r.length,ph+": "+r);};
  const get=()=>h.evaluate(()=>{const H=__o.H();let S={};try{const s=atob(H.sx||""),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i)^H.sid.charCodeAt(i%H.sid.length);S=JSON.parse(new TextDecoder().decode(b))}catch(e){}return[H,S]}).then(async([H,S])=>[H,g.sec?await h.evaluate(([f,H])=>__x("("+f+")")(H),[g.sec,H]):S]);
  // يطرد من الزر نفسه، ويتأكد إن اللاعب طلع وما قدر يرجع لحاله
  const kicked={},kick=async()=>{const H=(await get())[0],ph=H.phase;if(kicked[ph]||["lobby","ended","wait"].includes(ph))return;
    const b=await h.$("[data-lv-kick]");if(!b)return ok(0,"ما فيه زر طرد في "+ph);
    const ps=H.players,on=[id==="feud"&&(H.phase==="play"?H.tn:H.phase==="steal"?H.sp:H.inr[1]||H.inr[0]),H.cur&&H.cur.buzz&&H.cur.buzz.p,H.cur&&H.cur.by,H.out,H.desc,H.rev&&H.rev.pid,H.perf,H.g,H.qq&&H.qq.p,H.cap&&H.cap[H.turn],H.order&&H.order[H.cur]].find(p=>ps.some((x,i)=>i&&x.pid===p)),
      big=x=>ps.filter(y=>y.team===x.team).length,q=on||ps.slice(1).sort((a,b)=>big(b)-big(a))[0].pid;
    if(ps.length<=(g.n||6)-1||ps[0].team!=null&&(T(H)||H.cap||id==="mazad")&&big(ps.find(x=>x.pid===q))<3)return;kicked[ph]=1; // نخلي عدد يكفي للعب
    const go=()=>h.evaluate(p=>{const b=document.querySelector(`[role=dialog] [data-p="${p}"]`);if(!b)return 0;b.click();return 1},q);
    await h.evaluate(()=>document.querySelector("[data-lv-kick]").click());if(OUT&&Object.keys(kicked).length===1)await h.screenshot({path:`${OUT}/kick-${id}-dialog.jpg`,type:"jpeg"});
    const a=await go(),c=await go();ok(a&&c,"نافذة الطرد ما اشتغلت في "+ph);await w(150);
    const inn=async()=>(await get())[0].players.some(x=>x.pid===q);ok(!await inn(),"ما انطرد في "+ph);
    await send({k:"hello",name:"راجع",pid:q});await w(400);ok(!await inn(),"المطرود رجع لحاله في "+ph)};
  await w(500);await shot("lobby");
  await h.click(g.start||(g.own?"#bStart":'[data-h=start]'));let last="",fin=0,end=Date.now()+(g.time||75000),done=0;
  while(Date.now()<end){
    let[H,S]=await get();const k=g.k?g.k(H):[H.phase,H.key,H.round,H.n,H.goAt].join();
    // القائد انطرد: زر المضيف يختار غيره
    if(k===last){if(KICK)await tap(h,"[data-lv]");await w(150);continue}last=k;
    if(g.prep&&!done){done=1;await h.evaluate(f=>{const H=__o.H();(0,eval)("("+f+")")(H);__o.commit()},"function "+g.prep.toString().replace(/^prep/,"p"))}
    if(KICK){await kick();[H,S]=await get();if(OUT)await h.screenshot({path:`${OUT}/host-${id}${vr?"-"+vr:""}-${H.phase}.jpg`,type:"jpeg"})}
    const ps=H.players.map(x=>x.pid),half=Math.ceil(ps.length/2),act=async l=>{for(const i of l){const m=g.bot&&g.bot(H,ps[i],S,i);if(m)await send(m)}};
    const timed=["cd","mem"].includes(H.phase);
    if(!timed&&(g.half||H.inr&&H.inr.length>2&&H.key&&!g.whole))await act(ps.map((_,i)=>i).slice(0,half));
    await w(H.phase==="reveal"&&g.late||(["ask","play"].includes(H.phase)&&g.slow)||1000);
    if((await get())[0].phase===H.phase)await shot(H.phase);
    if(g.fin?g.fin((await get())[0]):["done","over"].includes(H.phase)){fin=1;break}
    if(KICK)await kick();
    if(timed)continue;
    await act(ps.map((_,i)=>i));if(g.host)await g.host(h,H,S);await w(250);
    if(!g.own&&["reveal","tie","rend"].includes(H.phase)){if(g.max&&H.round>=g.max)await h.evaluate(()=>{const H=__o.H();if(H.total)H.total=H.round;if(H.set.goal)H.set.goal=1});const b=await h.$(g.next||"[data-h=next]");if(b)await b.click()}
  }
  ok(fin,"ما وصلت النهاية: "+last);
  // «وش تلعبون بعدها؟» عند المضيف: 3 ألعاب غير هذي، ومرة وحدة
  if(fin){const nx=await h.waitForFunction(()=>{const c=document.querySelectorAll(".pt-next");return c.length===1&&[...c[0].querySelectorAll(".ng [data-nx]")].map(b=>b.dataset.nx)},null,{timeout:4000}).then(r=>r.jsonValue(),()=>null);
    ok(nx&&new Set(nx).size===3&&!nx.includes(id),"وش بعدها: "+nx);if(OUT)await h.screenshot({path:`${OUT}/next-${id}${vr?"-"+vr:""}.jpg`,type:"jpeg",fullPage:true})}
  const f=(await h.evaluate(sec=>window.__f.map(x=>{x=JSON.parse(x);if(sec)try{x[2]=__x("("+sec+")")(x[0])}catch(e){}return x}),g.sec)),bad=new Set();
  for(const[s,v,X]of f){let S={};if(g.sec)S=X;else try{const b=Buffer.from(s.sx||"","base64").map((c,i)=>c^s.sid.charCodeAt(i%s.sid.length));S=JSON.parse(b.toString())}catch(e){}
    if(v&&g.leak&&!["lobby","wait","done"].includes(s.phase)){let r;try{r=g.leak(s,S,v)}catch(e){r="خطأ بالفحص "+e.message}if(r)bad.add(s.phase+" "+(typeof r==="string"?r:"")+JSON.stringify(v).slice(0,300))}
    // ولا معرّف لاعب ولا الحالة المشفّرة
    if(v&&JSON.stringify(v).match(/botbot|"sx"/))bad.add("معرّف داخلي "+s.phase)}
  ok(!bad.size,"سر وصل للشاشة: "+[...bad].slice(0,3).join("\n      "));
  ok(sock.every(u=>/estv\//.test(u)||/localhost:99/.test(u)),"الشاشة اتصلت بغير قناتها: "+sock.join(" "));
  console.log((log.length?"✗ ":"✓ ")+name+"  "+Object.entries(cnt).map(x=>x.join("×")).join(" ")+(KICK?"  طرد في: "+Object.keys(kicked).join(" "):"")+"  ("+f.length+" رسالة مفحوصة)"+(log.length?"\n"+log.join("\n"):""));
  }catch(e){fails++;console.log("✗ "+name+" توقف: "+e.message.slice(0,400)+"\n"+log.join("\n"));if(OUT)await h.screenshot({path:`${OUT}/${id}-stuck.jpg`,type:"jpeg"}).catch(()=>{})}
  await h.context().close()}
// نفس الموقع، بس نفتح للاختبار باب يقرا كلمات اللعبة من داخل صفحتها
const srv=http.createServer((q,r)=>http.get({port:8765,path:q.url,agent:false},x=>{const b=[];x.on("data",d=>b.push(d));x.on("end",()=>{let o=Buffer.concat(b);if(/html/.test(x.headers["content-type"]))o=Buffer.from(o.toString().replace("window.TV&&typeof mqtt","window.__x=c=>eval(c);window.TV&&typeof mqtt"));r.writeHead(x.statusCode,{"content-type":x.headers["content-type"]||"text/plain"});r.end(o)})}).on("error",()=>r.destroy())).listen(PORT);
(async()=>{const br=await chromium.launch(),l=process.argv.slice(3);const q=(l.length?l:ALL).slice();
  await Promise.all(Array.from({length:4},async()=>{while(q.length)await play(br,q.shift())}));
  await br.close();console.log(fails?`\n${fails} غلط`:"\nكله تمام");srv.close();process.exit(fails?1:0)})();
