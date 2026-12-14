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
_seen=set();posts=[p for p in posts if not (p['k'] in _seen or _seen.add(p['k']))]  # 重複投稿を除外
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
# 共通アセット（全ページで共有・ブラウザにキャッシュされる）
import hashlib
CSS=''.join(open(P(f),encoding='utf-8').read()+'\n' for f in ('site.css','sections.css','pages.css','search.css'))
JS=open(P('site.js'),encoding='utf-8').read()+'\n'+open(P('sections.js'),encoding='utf-8').read()
_sch=json.load(open(P('schedule.json'),encoding='utf-8')) if os.path.exists(P('schedule.json')) else {}
POSTS='window.RS_DATA='+data+';window.RS_SCHED='+json.dumps({'months':_sch.get('months',{})},ensure_ascii=False,separators=(',',':'))+';'
ver=lambda t:hashlib.md5(t.encode()).hexdigest()[:8]
ASSET_CSS=f'<link rel="stylesheet" href="assets/site.css?v={ver(CSS)}">'
ASSET_JS=f'<script src="assets/posts.js?v={ver(POSTS)}"></script>\n<script src="assets/site.js?v={ver(JS)}"></script>'
# ページ一覧（出力ファイル, テンプレート, ページID）
PAGES=[('index.html','template.html','home'),('search.html','template_search.html','news'),('about.html','tpl_about.html','about'),
 ('school.html','tpl_school.html','school'),('custom.html','tpl_custom.html','custom'),('brands.html','tpl_brands.html','brands'),
 ('team.html','tpl_team.html','team'),('events.html','tpl_events.html','events'),('access.html','tpl_access.html','access')]
# ページ下部の「次に見るページ」（各ページから関連の深い2ページへ。全ページ一覧はフッターにある）
PG={'news':('search.html','News','投稿をさがす','story_cup2'),'about':('about.html','About','RAISE SURFについて','story_shop'),
 'school':('school.html','Surf School','サーフスクール','school_1'),'custom':('custom.html','Custom Order','カスタムオーダー','shaper'),
 'brands':('brands.html','Brands','取り扱いブランド','custom_line'),'team':('team.html','Team Raise','チームライダー','r_airi'),
 'events':('events.html','Events','イベント・大会','story_cup'),'access':('access.html','Access','営業時間・アクセス','about')}
NEXT={'school':['custom','access'],'custom':['brands','school'],'brands':['news','custom'],'team':['events','about'],
 'events':['team','news'],'about':['team','access'],'access':['school','about'],'news':['brands','events']}
ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>'
def nxt(pid):
    if pid not in NEXT: return ''
    a=''.join(f'<a class="nxa hov" href="{PG[n][0]}"><span class="frame"><picture><source type="image/webp" srcset="img/{PG[n][3]}.webp"><img src="img/{PG[n][3]}.jpg" alt="" loading="lazy"></picture></span><span class="t"><small>Next {i+1:02d}</small><b>{PG[n][1]}</b><span>{PG[n][2]}</span></span>{ARW}</a>' for i,n in enumerate(NEXT[pid]))
    return f'<nav class="nx" aria-label="次に見るページ"><div class="wrap"><div class="nxg">{a}</div></div></nav>'
LIGHT={'school','brands','about'}  # ファーストビューが明るいページ（ヘッダーを墨色で表示）
def page(tpl,pid):
    t=open(P(tpl),encoding='utf-8').read()
    hdr=parts['header'].replace('__HDATTR__',' data-solid="1"' if pid=='news' else (' data-light="1"' if pid in LIGHT else '')).replace(f'data-p="{pid}"',f'data-p="{pid}" aria-current="page"')
    t=t.replace('<!--HEAD-->',parts['head']).replace('<!--HEADER-->',hdr).replace('<!--RELATED-->',nxt(pid)).replace('<!--FOOTER-->',parts['footer'])
    t=t.replace('<!--CSS-->',ASSET_CSS).replace('<!--ASSETS-->',ASSET_JS).replace('__UPDATED__',upd)
    return t
OUTP={o:page(t,pid) for o,t,pid in PAGES}
top=OUTP['index.html']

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
for o,t in OUTP.items(): open(os.path.join(site,o),'w',encoding='utf-8').write(t)
os.makedirs(os.path.join(site,'assets'))
open(os.path.join(site,'assets','site.css'),'w',encoding='utf-8').write(CSS)
open(os.path.join(site,'assets','site.js'),'w',encoding='utf-8').write(JS)
open(os.path.join(site,'assets','posts.js'),'w',encoding='utf-8').write(POSTS)
# 動画（_kit/media/ → assets/。チームページの映像など）
if os.path.isdir(P('media')):
    for f in os.listdir(P('media')): shutil.copy(P('media',f),os.path.join(site,'assets',f))
open(os.path.join(site,'robots.txt'),'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n')
open(os.path.join(site,'sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{SITE}{"" if o=="index.html" else o}</loc><lastmod>{today}</lastmod></url>' for o,_,_ in PAGES)+'</urlset>\n')
open(os.path.join(site,'.nojekyll'),'w').write('')

# offline single file (top page, images embedded)
import io
def b64(rel,maxw=None):
    if maxw is None: maxw=1280 if os.path.basename(rel).startswith(('r_','hero_','shaper','about','story_','school_','custom_')) else 640
    if rel.endswith('png'):
        return 'data:image/png;base64,'+base64.b64encode(open(P(rel),'rb').read()).decode()
    im=Image.open(P(rel)).convert('RGB')  # 単体ファイルは軽さ優先で縮小して埋め込む
    if im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'JPEG',quality=78,optimize=True)
    return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
s=top.replace(ASSET_CSS,'<style>'+CSS+'</style>').replace(ASSET_JS,'<script>'+POSTS+'</script>\n<script>'+JS+'</script>')
s=re.sub(r'<div class="mpic" aria-hidden="true">.*?</div>','',s,flags=re.S)  # 単体ファイルではメニューの写真を省いて軽く
s=re.sub(r'<source type="image/webp" srcset="[^"]+">','',s)
s=re.sub(r'<link rel="preload"[^>]*>\n','',s)
s=re.sub(r'src="(img/[\w/.-]+\.(?:jpg|png))"',lambda m:'src="'+b64(m.group(1))+'"',s)
m={p['k']:b64(f"img/{p['k']}.jpg") for p in keep if os.path.exists(P('img',p['k']+'.jpg'))}
for n in ['r_mitsu','r_airi','r_rei','r_yugo','r_mitsu_2','r_mitsu_3','r_rei_2','r_rei_3','r_airi_2','r_yugo_2','r_yugo_3','r_yugo_4']: m['@'+n]=b64(f'img/{n}.jpg')
s=s.replace('<script>'+POSTS,'<script>window.__IMG='+json.dumps(m)+';'+POSTS,1)
s=re.sub(r'"(img/brand/[\w./-]+\.(?:png|jpg))"',lambda mm:'"'+b64(mm.group(1))+'"',s)
for o,_,_ in PAGES[1:]: s=s.replace(f'href="{o}',f'href="{SITE}{o}').replace(f"'{o}",f"'{SITE}{o}")
s=s.replace('href="search.html','href="'+SITE+'search.html').replace("'search.html'","'"+SITE+"search.html'").replace('href="index.html#','href="#').replace('href="index.html"','href="#top"')
open(P('out','RAISE_SURF_最新情報.html'),'w',encoding='utf-8').write(s)
print(f'posts={len(keep)} removed={len(removed)} updated={upd} leftover_refs={len(re.findall(chr(34)+"img/",s))}')
