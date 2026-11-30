"""RAISE SURF 情報ページのビルド。
使い方: python3 build.py   （このフォルダ内で実行）
- posts.json の1年より古い投稿と、その画像を削除
- out/site/index.html（公開ページ用・画像は相対パス）と
  out/RAISE_SURF_最新情報.html（画像埋め込みの単体ファイル）を作る
"""
import json,re,base64,os,shutil,datetime
H=os.path.dirname(os.path.abspath(__file__))
P=lambda *a:os.path.join(H,*a)
today=datetime.date.today()
cut=today.replace(year=today.year-1)
posts=json.load(open(P('posts.json'),encoding='utf-8'))
keep=[p for p in posts if datetime.date.fromisoformat(p['d'])>=cut]
for p in posts:
    if p not in keep and os.path.exists(P('img',p['k']+'.jpg')): os.remove(P('img',p['k']+'.jpg'))
keep.sort(key=lambda p:p['d'],reverse=True)
json.dump(keep,open(P('posts.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
data=json.dumps(keep,ensure_ascii=False,separators=(',',':')).replace('</','<\\/').replace('\ufffd','')
upd=f'{today.year}年{today.month}月{today.day}日'
t=open(P('template.html'),encoding='utf-8').read().replace('__DATA__',data).replace('__UPDATED__',upd)
site=P('out','site');shutil.rmtree(P('out'),ignore_errors=True);os.makedirs(site)
shutil.copytree(P('img'),os.path.join(site,'img'))
open(os.path.join(site,'index.html'),'w',encoding='utf-8').write(t)
def b64(rel):
    ext='png' if rel.endswith('png') else 'jpeg'
    return f'data:image/{ext};base64,'+base64.b64encode(open(P(rel),'rb').read()).decode()
s=re.sub(r'src="(img/[\w/.-]+\.(?:jpg|png))"',lambda m:'src="'+b64(m.group(1))+'"',t)
m={p['k']:b64(f"img/{p['k']}.jpg") for p in keep if os.path.exists(P('img',p['k']+'.jpg'))}
s=s.replace('const img=p=>`img/${p.k}.jpg`;','const IMG='+json.dumps(m)+';const img=p=>IMG[p.k]||"";')
s=re.sub(r'"(img/brand/[\w.-]+\.(?:png|jpg))"',lambda m:'"'+b64(m.group(1))+'"',s)
open(P('out','RAISE_SURF_最新情報.html'),'w',encoding='utf-8').write(s)
print(f'posts={len(keep)} updated={upd} leftover_refs={len(re.findall(chr(34)+"img/",s))}')
