// يحط بصمة ?v= على كل ملف js وcss تناديه الصفحات وعلى صور الرئيسية، عشان الجوال ما يخلط ملف قديم محفوظ مع صفحة جديدة.
//   node .github/stamp.js          يحدّث البصمات (شغّله بعد أي تعديل على ملف js أو css، وبعد حل أي تعارض دمج)
//   node .github/stamp.js --check  يفشل لو فيه بصمة قديمة أو ناقصة
// والاثنين يفشلون لو بطاقة في الرئيسية ما لها نسخة صغيرة للجوال
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),check=process.argv.includes('--check'),stale=[];
const hash=f=>crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
// سطر خط Google يوقف رسم الصفحة لين يوصل. قبله حارس: لو تأخر الخط أكثر من 3 ثواني تنرسم الصفحة بخط الجوال، ويتبدل أول ما يوصل
const guard='<script>setTimeout(function(){var l=document.querySelector(\'link[href*="googleapis.com/css"]\');if(l&&!l.sheet){l.onload=function(){l.media="all"};l.media="print"}},3000)</script>\n';
const font=/(?:<script>setTimeout\(function\(\)\{var l=document\.querySelector\('link\[href\*="googleapis.*<\/script>\n)?(<link\b[^>]*fonts\.googleapis\.com\/css[^>]*>)/g;
const stamp=(file,re)=>{
  const old=fs.readFileSync(file,'utf8');
  const now=old.replace(re,(all,a,ref,b)=>{const t=path.join(path.dirname(file),ref);
    if(!fs.existsSync(t))throw new Error(path.relative(root,file)+': الملف مو موجود '+ref);
    return a+ref+'?v='+hash(t)+b}).replace(font,(all,link)=>guard+link);
  if(now===old)return;
  stale.push(path.relative(root,file));if(!check)fs.writeFileSync(file,now);
};
// بنك الجرس jaras/bank.js ينزل بعد الصفحة، فنكتب فيها بصمته وأسماء فئاته وعدد أسئلتها، بنفس الدالة اللي تقراه في اللعبة
const stop=m=>{console.error('✗ '+m);process.exit(1)};
{const bf=path.join(root,'jaras/bank.js'),pf=path.join(root,'jaras/index.html'),old=fs.readFileSync(pf,'utf8'),w={};
  if(/^\s*[0-3]\|[^|\n]+\|/m.test(old))stop('فيه أسئلة مكتوبة داخل jaras/index.html. انقلها إلى jaras/bank.js، هو مكان أسئلة الجرس الحين');
  const src=fs.readFileSync(bf,'utf8');
  try{new Function('window',src)(w)}catch(e){stop('jaras/bank.js فيه غلط وما ينقرا: '+e.message)}
  if(!w.JR_BANK)stop('jaras/bank.js لازم يبدأ بـ window.JR_BANK=`');
  const ids=new Set();w.JR_BANK.trim().split('\n').map(l=>l.trim()).forEach((l,i)=>{if(!l)return;const c=/^#\s*([a-z0-9]+)\|[^|]+\|[^|]+$/.exec(l);
    if(c?ids.has(c[1]):!ids.size||!/^[0-3]\|[^|]+\|[^|]+$/.test(l))stop('jaras/bank.js، '+(c?'رمز الفئة مكرر':'سطر مو على الشكل «المستوى|السؤال|الجواب»')+': '+l);if(c)ids.add(c[1])});
  const fn=/function readBank\(t\)\{[^]*?\nreturn\{CATS,QB\}\}/.exec(old),box=/(<!-- <bank>[^\n]*\n)[^]*?(<!-- <\/bank> -->)/;
  if(!fn||!box.test(old))stop('jaras/index.html ناقصها دالة readBank أو سطور <bank>');
  const rows=new Function(fn[0]+';return readBank')()(w.JR_BANK).CATS.map(c=>[c.id,c.n,c.e,Object.values(c.q).flat().length,c.q[1].length,c.q[2].length].join('|'));
  const now=old.replace(box,(x,a,b)=>a+`<link id="bank" rel="bank" href="bank.js?v=${hash(bf)}">\n<script>const JR_CATS=${JSON.stringify(rows.join('\n')).replace(/\\n/g,'\\n\\\n')}</script>\n`+b);
  if(now!==old){stale.push('jaras/index.html (تغيّرت الأسئلة في jaras/bank.js)');if(!check)fs.writeFileSync(pf,now)}}
// الملفات اللي تنادي ملفات ثانية أول، لأن بصمتها هي تتغير معها
const inJs=/(")([\w./-]+\.js)(?:\?v=\w+)?(")/g;
stamp(path.join(root,'shared/fx.js'),inJs);
stamp(path.join(root,'rooms/client.js'),inJs);
// الصور والخطوط المكتوبة في css وفي صور الرئيسية: بصمتها تخلي sw.js يحفظها، والصورة الجديدة تظهر على طول
const dirs=['.',...fs.readdirSync(root).filter(d=>!d.startsWith('.')&&fs.statSync(path.join(root,d)).isDirectory())];
const inCss=/(url\(["']?)(?![a-z]+:)([\w./-]+\.(?:webp|woff2))(?:\?v=\w+)?(["']?\))/g;
for(const d of dirs)for(const f of fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith('.css')))stamp(path.join(root,d,f),inCss);
stamp(path.join(root,'index.html'),/(["\s,](?=[\w-]+\/))([\w./-]+\.(?:webp|jpg))(?:\?v=\w+)?("|\s+\d+[wx]\b)/g);
const inHtml=/(<(?:script|link)\b[^>]*?\b(?:src|href)=")(?![a-z]+:|\/\/)([^"?]+\.(?:js|css))(?:\?v=\w+)?(")/g;
for(const d of dirs)
  for(const f of fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith('.html')))stamp(path.join(root,d,f),inHtml);
// بنك سؤال وجواب sitmiya/bank.js ينزل بعد الصفحة، فنكتب فيها بصمته وأسماء فئاته وعدد أسئلتها، بنفس الدالة اللي تقراه في اللعبة
{const bad=m=>{console.error('✗ '+m);process.exit(1)},bf=path.join(root,'sitmiya/bank.js'),pf=path.join(root,'sitmiya/index.html'),old=fs.readFileSync(pf,'utf8'),w={};
  if(/^\s*[0-3]\|[^|\n]+\|/m.test(old))bad('فيه أسئلة مكتوبة داخل sitmiya/index.html. انقلها إلى sitmiya/bank.js، هو مكان أسئلة سؤال وجواب الحين');
  try{new Function('window',fs.readFileSync(bf,'utf8'))(w)}catch(e){bad('sitmiya/bank.js فيه غلط وما ينقرا: '+e.message)}
  if(!w.SM_BANK)bad('sitmiya/bank.js لازم يبدأ بـ window.SM_BANK=`');
  const ids=new Set();w.SM_BANK.trim().split('\n').map(l=>l.trim()).forEach(l=>{if(!l)return;const c=/^#\s*([a-z0-9]+)\|[^|]+\|[^|]+$/.exec(l);
    if(c?ids.has(c[1]):!ids.size||!/^[0-3]\|[^|]+\|[^|]+(\|[^|]*)?$/.test(l))bad('sitmiya/bank.js، '+(c?'رمز الفئة مكرر':'سطر مو على الشكل «المستوى|السؤال|الجواب|أجوبة ثانية»')+': '+l);if(c)ids.add(c[1])});
  const fn=/function readBank\(t\)\{[^]*?\nreturn\{CATS,QB\}\}/.exec(old),box=/(<!-- <bank>[^\n]*\n)[^]*?(<!-- <\/bank> -->)/;
  if(!fn||!box.test(old))bad('sitmiya/index.html ناقصها دالة readBank أو سطور <bank>');
  const rows=new Function(fn[0]+';return readBank')()(w.SM_BANK).CATS.map(c=>[c.id,c.n,c.e,Object.values(c.q).flat().length].join('|'));
  const now=old.replace(box,(x,a,b)=>a+`<link id="bank" rel="bank" href="bank.js?v=${hash(bf)}">\n<script>const SM_CATS=${JSON.stringify(rows.join('\n')).replace(/\\n/g,'\\n\\\n')}</script>\n`+b);
  if(now!==old){stale.push('sitmiya/index.html (تغيّرت الأسئلة في sitmiya/bank.js)');if(!check)fs.writeFileSync(pf,now)}}
// بطاقات الرئيسية: كل مشهد 1200×800 لازم معه نسخة صغيرة للجوال (-s.webp عرضها 672) مذكورة في srcset. نسخة ناقصة = صورة مكسورة
const small=new Set();
for(const [raw] of fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<img\b[^>]*>/g)){
  const tag=raw.replace(/\?v=\w+/g,'');
  if(!/class="sc"|\/card\.webp"|width="1200"/.test(tag))continue;
  const b=(tag.match(/ src="([^"?]+)\.webp"/)||[])[1];
  if(!b||!tag.includes(` srcset="${b}-s.webp 672w,${b}.webp 1200w" sizes="`))small.add('ناقصها srcset وsizes، انسخهم من أي بطاقة ثانية: '+tag.slice(0,90));
  else if(!fs.existsSync(path.join(root,b+'-s.webp')))small.add(`ffmpeg -i ${b}.webp -vf scale=672:-1:flags=lanczos -quality 76 ${b}-s.webp`);
}
if(small.size){console.error('بطاقات الرئيسية ناقصها النسخة الصغيرة للجوال. اللي يبدأ بـ ffmpeg شغّله زي ما هو:\n'+[...small].join('\n'));process.exit(1)}
// خريطة الموقع لـ Google: كل صفحة لعبة تدخلها لحالها، إلا اللي فيها noindex
const pages=['',...fs.readdirSync(root).filter(d=>fs.existsSync(path.join(root,d,'index.html'))).sort().map(d=>d+'/')]
  .filter(d=>!/<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(root,d,'index.html'),'utf8')));
const map='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  +pages.map(d=>`<url><loc>https://playestraha.com/${d}</loc></url>\n`).join('')+'</urlset>\n',mapFile=path.join(root,'sitemap.xml');
if(!fs.existsSync(mapFile)||fs.readFileSync(mapFile,'utf8')!==map){stale.push('sitemap.xml');if(!check)fs.writeFileSync(mapFile,map)}
if(check&&stale.length){console.error('ملفات قديمة، شغّل: node .github/stamp.js\n'+stale.join('\n'));process.exit(1)}
console.log(stale.length?'تحدثت:\n'+stale.join('\n'):'كل البصمات صحيحة');
