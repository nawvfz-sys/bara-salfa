// يحط بصمة ?v= على كل ملف js وcss تناديه الصفحات، عشان الجوال ما يخلط ملف قديم محفوظ مع صفحة جديدة.
//   node .github/stamp.js          يحدّث البصمات (شغّله بعد أي تعديل على ملف js أو css، وبعد حل أي تعارض دمج)
//   node .github/stamp.js --check  يفشل لو فيه بصمة قديمة أو ناقصة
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
// الملفات اللي تنادي ملفات ثانية أول، لأن بصمتها هي تتغير معها
const inJs=/(")([\w./-]+\.js)(?:\?v=\w+)?(")/g;
stamp(path.join(root,'shared/fx.js'),inJs);
stamp(path.join(root,'rooms/client.js'),inJs);
const inHtml=/(<(?:script|link)\b[^>]*?\b(?:src|href)=")(?![a-z]+:|\/\/)([^"?]+\.(?:js|css))(?:\?v=\w+)?(")/g;
for(const d of ['.',...fs.readdirSync(root).filter(d=>!d.startsWith('.')&&fs.statSync(path.join(root,d)).isDirectory())])
  for(const f of fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith('.html')))stamp(path.join(root,d,f),inHtml);
// خريطة الموقع لـ Google: كل صفحة لعبة تدخلها لحالها، إلا اللي فيها noindex
const pages=['',...fs.readdirSync(root).filter(d=>fs.existsSync(path.join(root,d,'index.html'))).sort().map(d=>d+'/')]
  .filter(d=>!/<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(root,d,'index.html'),'utf8')));
const map='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  +pages.map(d=>`<url><loc>https://playestraha.com/${d}</loc></url>\n`).join('')+'</urlset>\n',mapFile=path.join(root,'sitemap.xml');
if(!fs.existsSync(mapFile)||fs.readFileSync(mapFile,'utf8')!==map){stale.push('sitemap.xml');if(!check)fs.writeFileSync(mapFile,map)}
if(check&&stale.length){console.error('ملفات قديمة، شغّل: node .github/stamp.js\n'+stale.join('\n'));process.exit(1)}
console.log(stale.length?'تحدثت:\n'+stale.join('\n'):'كل البصمات صحيحة');
