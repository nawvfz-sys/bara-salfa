#!/usr/bin/env python3
"""صور منتجات «خمّن السعر». تحتاج Pillow.

يشيّك إن كل منتج له صورة ومصدر:   python3 .github/saar-pics.py
يضيف صورة لمنتج موجود في QS:
  python3 .github/saar-pics.py "اسم المنتج مثل ما هو في QS" صورة.jpg "صاحب الصورة" "CC BY-SA 4.0" "رابط صفحة المصدر" [~]
~ في الآخر يعني الصورة لنفس النوع مو لنفس المنتج، ويطلع عليها «تقريبية».

الصورة: من مصدر رخصته تسمح (Wikimedia Commons، Open Food Facts...)، بدون سعر ظاهر وبدون وجه.
بعد الإضافة: node .github/stamp.js
"""
import hashlib,json,os,re,sys
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","saar")
P,C=os.path.join(D,"pics.js"),os.path.join(D,"credits.json")
def load():
    return (json.loads(re.search(r"\{.*\}",open(P,encoding="utf8").read(),re.S)[0]) if os.path.exists(P) else {},
            json.load(open(C,encoding="utf8")) if os.path.exists(C) else {})
def save(p,c):
    j=lambda o:"{\n"+",\n".join(json.dumps(k,ensure_ascii=False)+":"+json.dumps(o[k],ensure_ascii=False,separators=(",",":")) for k in sorted(o))+"\n}"
    open(P,"w",encoding="utf8").write("// اسم المنتج: ملف صورته في i/، و~ يعني صورة تقريبية. تنضاف بـ .github/saar-pics.py\nwindow.SAAR_PICS="+j(p)+";\n")
    open(C,"w",encoding="utf8").write(j(c)+"\n")
def names():
    h=open(os.path.join(D,"index.html"),encoding="utf8").read();b=h[h.index("const QS=["):h.index("const NS=")]
    return [json.loads('"'+x+'"') for x in re.findall(r'^\s*\["((?:[^"\\]|\\.)*)"',b,re.M)]
def add(p,c,name,img,who,lic,url,near=False):
    from PIL import Image,ImageOps
    f=hashlib.md5(name.encode()).hexdigest()[:8];im=ImageOps.exif_transpose(Image.open(img))
    if im.mode in("RGBA","LA","P"):im=im.convert("RGBA");b=Image.new("RGB",im.size,"white");b.paste(im,(0,0),im);im=b
    im=im.convert("RGB");im.thumbnail((560,480));os.makedirs(os.path.join(D,"i"),exist_ok=True)
    im.save(os.path.join(D,"i",f+".webp"),quality=76,method=6)
    p[name]=f+("~" if near else "");c[f]=[who,lic,url]
if __name__=="__main__":
    p,c=load();N=names();a=sys.argv[1:]
    if a:
        if a[0] not in N:sys.exit("ما لقيت المنتج في QS: "+a[0])
        add(p,c,*a[:5],near=len(a)>5);save(p,c)
    miss=[n for n in N if n not in p];bad=[n for n in p if n not in N or p[n][:8] not in c or not os.path.exists(os.path.join(D,"i",p[n][:8]+".webp"))]
    print(f"{len(N)} منتج، {len(N)-len(miss)} له صورة");[print("بدون صورة:",n) for n in miss];[print("زايد أو ناقص ملف:",n) for n in bad]
    sys.exit(1 if miss or bad else 0)
