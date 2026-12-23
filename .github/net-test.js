// يجرب كل سيرفر في HOSTED: مضيف يسوي غرفة توب ١٠ وضيف يدخل بالكود، والاثنين لازم يشوفون بعض.
// الأسماء ما تكون جزء من كلام الصفحة نفسها: «مضيف» و«ضيف» كانوا يطلعون في رسالة الخطأ وينجح الاختبار بالغلط.
// BASE=https://playestraha.com يجرب الموقع نفسه بدل الملفات المحلية (العدّادات مقفولة عشان ما تتغير الأرقام).
// ONLY=ably,supabase يجرب هذي الأنواع بس.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const BASE=process.env.BASE||'http://localhost:8080';
const root=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(root,p);
  fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'});r.end(b)})}).listen(8080);
(async()=>{
  const block=fs.readFileSync(path.join(root,'rooms/client.js'),'utf8').split('const HOSTED=[')[1].split('\n  ];')[0];
  const lines=block.split('\n').filter(l=>/^\s*\{type:"/.test(l)),types=lines.map(l=>l.match(/type:"(\w+)"/)[1]);
  const only=process.env.ONLY;let bad=0;const b=await chromium.launch();
  for(let via=0;via<types.length;via++){
    if(/\boff:true/.test(lines[via])){console.log(`OFF  via=${via} ${types[via]}`);continue}
    if(only&&!only.split(',').includes(types[via]))continue;
    const c1=await b.newContext(),c2=await b.newContext(),quiet=await Promise.all([c1,c2].map(c=>c.route(/gc\.zgo\.at|goatcounter|posthog|googletagmanager|google-analytics/,r=>r.abort()))),h=await c1.newPage(),g=await c2.newPage();
    const why=new Set();for(const p of [h,g])p.on('console',m=>{if(m.text().includes('room server refused'))why.add(m.text())});
    const url=BASE+'/top10/?broker=route:hosted&via='+via;
    await h.goto(url);await h.click('#bCreate');await h.fill('#inName','سالم');await h.click('text=سوّ الغرفة');
    let code;for(let i=0;i<30&&!code;i++){await h.waitForTimeout(500);code=((await h.evaluate(()=>document.body.innerText)).match(/\b\d{5}\b/)||[])[0]}
    await g.goto(url);await g.click('#bJoin');const ins=await g.$$('#fJoin input');await ins[0].fill(code||'');await ins[1].fill('خالد');await g.click('#bGo');
    let ok=false;const t0=Date.now();
    while(!ok&&Date.now()-t0<20000){await g.waitForTimeout(500);ok=(await h.evaluate(()=>document.body.innerText)).includes('خالد')&&(await g.evaluate(()=>document.body.innerText)).includes('سالم')}
    console.log(`${ok?'PASS':'FAIL'} via=${via} ${types[via]} code=${code} ${ok?((Date.now()-t0)/1000).toFixed(1)+'s':[...why].join(' | ')}`);if(!ok)bad++;
    await c1.close();await c2.close();
  }
  await b.close();srv.close();process.exit(bad?1:0);
})();
