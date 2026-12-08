"""RAISE SURF サイトのビルド。
使い方: python3 build.py   （このフォルダ内で実行）
- posts.json の1年より古い投稿と、その画像を削除
- out/site/ に公開用一式（index.html・search.html・img/・sitemap.xml・robots.txt）を作る
  - 画像は JPEG に加えて WebP も生成（対応ブラウザは WebP を使う）
- out/RAISE_SURF_最新情報.html（画像埋め込みの単体ファイル・トップページ）を作る
"""
import json,re,base64,os,shutil,datetime
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))
P=lambda *a:os.path.join(H,*a)
SITE='https://reytttg-glitch.github.io/raisesurf-site/'
today=datetime.date.today()
cut=today.replace(year=today.year-1)
posts=json.load(open(P('posts.json'),encoding='utf-8'))
keep=[p for p in posts if datetime.date.fromisoformat(p['d'])>=cut]
removed=[p for p in posts if p not in keep]
for p in removed:
    for ext in ('.jpg','.webp'):
        if os.path.exists(P('img',p['k']+ext)): os.remove(P('img',p['k']+ext))
keep.sort(key=lambda p:p['d'],reverse=True)
json.dump(keep,open(P('posts.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
# 画像の実寸幅（srcset の幅指定に使う。posts.json には保存しない）
def _w(k):
    try: return Image.open(P('img',k+'.jpg')).width
    except Exception: return 0
data=json.dumps([dict(p,iw=_w(p['k'])) for p in keep],ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('�','')
upd=f'{today.year}年{today.month}月{today.day}日'

parts={}
_s=re.split(r'<!--@(\w+)-->\n',open(P('parts.html'),encoding='utf-8').read())
for i in range(1,len(_s),2): parts[_s[i]]=_s[i+1]
css=open(P('site.css'),encoding='utf-8').read()
js=open(P('site.js'),encoding='utf-8').read()
def page(tpl,search=False):
    t=open(P(tpl),encoding='utf-8').read()
    hdr=parts['header'].replace('__HDATTR__',' data-solid="1"' if search else '').replace('__SEARCHCUR__',' aria-current="page"' if search else '')
    t=t.replace('<!--HEAD-->',parts['head']).replace('<!--HEADER-->',hdr).replace('<!--FOOTER-->',parts['footer'])
    t=t.replace('/*CSS*/',css).replace('/*JS*/',js).replace('__DATA__',data).replace('__UPDATED__',upd)
    return t
top=page('template.html');srch=page('template_search.html',True)

KEYS={p['k'] for p in keep}
site=P('out','site');shutil.rmtree(P('out'),ignore_errors=True);os.makedirs(site)
shutil.copytree(P('img'),os.path.join(site,'img'))
for root,_,fs in os.walk(os.path.join(site,'img')):
    for f in fs:
        if f.endswith('.jpg'):
            im=Image.open(os.path.join(root,f)).convert('RGB')
            im.save(os.path.join(root,f[:-4]+'.webp'),'WEBP',quality=74,method=6)
            if f[:-4] in KEYS and im.width>520:  # 一覧カード用の軽い版
                im.resize((480,round(im.height*480/im.width)),Image.LANCZOS).save(os.path.join(root,f[:-4]+'-480.webp'),'WEBP',quality=72,method=6)
open(os.path.join(site,'index.html'),'w',encoding='utf-8').write(top)
open(os.path.join(site,'search.html'),'w',encoding='utf-8').write(srch)
open(os.path.join(site,'robots.txt'),'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n')
open(os.path.join(site,'sitemap.xml'),'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{SITE}</loc><lastmod>{today}</lastmod></url><url><loc>{SITE}search.html</loc><lastmod>{today}</lastmod></url></urlset>\n')
open(os.path.join(site,'.nojekyll'),'w').write('')

# offline single file (top page, images embedded)
import io
def b64(rel,maxw=None):
    if maxw is None: maxw=1280 if os.path.basename(rel).startswith(('r_','shaper','about','story_','school_','custom_')) else 640
    if rel.endswith('png'):
        return 'data:image/png;base64,'+base64.b64encode(open(P(rel),'rb').read()).decode()
    im=Image.open(P(rel)).convert('RGB')  # 単体ファイルは軽さ優先で縮小して埋め込む
    if im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'JPEG',quality=78,optimize=True)
    return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
s=re.sub(r'<source type="image/webp" srcset="[^"]+">','',top)
s=re.sub(r'<link rel="preload"[^>]*>\n','',s)
s=re.sub(r'src="(img/[\w/.-]+\.(?:jpg|png))"',lambda m:'src="'+b64(m.group(1))+'"',s)
m={p['k']:b64(f"img/{p['k']}.jpg") for p in keep if os.path.exists(P('img',p['k']+'.jpg'))}
for n in ['r_mitsu','r_airi','r_rei','r_yugo']: m['@'+n]=b64(f'img/{n}.jpg')
s=s.replace('<script id="data"','<script>window.__IMG='+json.dumps(m)+'</script>\n<script id="data"',1)
s=re.sub(r'"(img/brand/[\w./-]+\.(?:png|jpg))"',lambda mm:'"'+b64(mm.group(1))+'"',s)
s=s.replace('href="search.html','href="'+SITE+'search.html').replace("'search.html'","'"+SITE+"search.html'").replace('href="index.html#','href="#').replace('href="index.html"','href="#top"')
open(P('out','RAISE_SURF_最新情報.html'),'w',encoding='utf-8').write(s)
print(f'posts={len(keep)} removed={len(removed)} updated={upd} leftover_refs={len(re.findall(chr(34)+"img/",s))}')
