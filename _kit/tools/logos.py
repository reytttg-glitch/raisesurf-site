"""ブランドロゴの正規化（元画像 img/brand/*.png|jpg → img/brand/n/*.png）
- 背景色を自動判定して透過にし、ロゴの実寸部分だけを切り出す（画像内の余白を除去）
- mode=ink: 単色（墨）に統一 / mode=color: 元の色を残す（自社ブランドのみ）
- HOVER_COLOR のブランドは単色版に加えてカラー版（img/brand/c/）も作り、ホバー時にブランド本来の色で表示する
- 面積と濃さから「見た目の大きさ」が揃う表示幅（%）を計算し、logos.json に出力
- 個別の微調整は SCALE（1.0=自動計算どおり）で行う
使い方: python3 tools/logos.py           （_kit フォルダで実行・ロゴ画像も作り直す）
      python3 tools/logos.py --sizes   （画像はそのまま、表示サイズだけ計算し直す）
"""
import os,json
import numpy as np
from PIL import Image
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(H,'..','img','brand') if not os.path.isdir(os.path.join(H,'img','brand')) else os.path.join(H,'img','brand')
OUT=os.path.join(SRC,'n');os.makedirs(OUT,exist_ok=True)
OUTC=os.path.join(SRC,'c');os.makedirs(OUTC,exist_ok=True)
HOVER_COLOR={"FREEWATERS","RAINBOW SANDALS"}  # 白地のカラーロゴ（ホバーで本来の色に）
BR={ # ブランド名: (元ファイル, mode, 個別スケール)
 "ROCKHOPPER":("rockhopper.png","ink",1.22),"OBEY":("obey.png","ink",0.92),"POLER":("poler.png","ink",1.08),
 "O'NEILL":("oneill.png","ink",1.0),"4DIMENSIONS":("4dimensions.png","ink",0.92),"SPE-X":("spex.png","ink",1.0),
 "CHANNEL ISLANDS":("channelislands.png","ink",1.0),"FCS":("fcs.png","ink",0.92),"Db":("db.png","ink",0.94),
 "POST GENERAL":("postgeneral.png","ink",1.0),"FREEWATERS":("freewaters.png","ink",1.0),"SEXWAX":("sexwax.png","ink",1.0),
 "AGILITY":("agility.png","ink",1.0),"DECANT":("decant.png","dark",1.06),"STANCE":("stance.png","ink",0.95),
 "OPTIMISTIC":("optimistic.png","ink",1.0),"RAINBOW SANDALS":("rainbowsandals.png","ink",1.0),"CREATURES":("creatures.png","ink",1.0),
 "MEVIUS":("mevius.png","ink",1.0),"VIRTURE":("virture.png","ink",0.9),"RAISE SURFBOARDS":("raiseboard.png","ink",1.0),
 "RAISE WETSUITS":("raiseboard.png","ink",1.0),"RAISE ORIGINAL":("raise.jpg","color",1.0),
}
BOX_W,BOX_H,AREA=100,56,100*56*0.34   # 表示枠（幅100・高さ56）と目標面積
def norm(fn,mode):
    im=Image.open(os.path.join(SRC,fn)).convert('RGB');a=np.asarray(im).astype(float)
    if max(im.size)<600:  # 小さい元画像は拡大してから処理（縁を滑らかに）
        s=600/max(im.size);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);a=np.asarray(im).astype(float)
    h,w,_=a.shape
    if mode=='dark':  # グラデーション背景上の暗い文字
        from PIL import ImageFilter
        lum=a@[.299,.587,.114];bgl=np.asarray(Image.fromarray(lum.astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6))).astype(float)
        al=np.clip((bgl-lum-28)/55,0,1)**0.8
    else:
        border=np.concatenate([a[0],a[-1],a[:,0],a[:,-1]]);bg=np.median(border,axis=0)
        dist=np.sqrt(((a-bg)**2).sum(-1));hi=np.percentile(dist[dist>40],85) if (dist>40).any() else 255
        al=np.clip((dist-30)/max(hi-30,1),0,1)
    ys,xs=np.where(al>0.08);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    al=al[y0:y1,x0:x1];rgb=a[y0:y1,x0:x1]
    if mode in('ink','dark'): rgb=np.zeros_like(rgb)+[17,17,17];al=np.clip(al*1.5,0,1)  # 淡い色の部分が灰色にならないよう濃く
    out=np.dstack([rgb,al*255]).astype(np.uint8);img=Image.fromarray(out,'RGBA')
    if img.width>360: img=img.resize((360,round(img.height*360/img.width)),Image.LANCZOS)
    if img.height>200: img=img.resize((round(img.width*200/img.height),200),Image.LANCZOS)
    cov=float(al.mean());return img,cov
# 見た目の大きさ：枠（幅100×高さ56）の中で、ロゴの縦横比 r と塗りの濃さ cov から高さを決める
#   h = H0 × r^-0.42 × 濃さ補正 … 横長ロゴほど低く、ただし面積を完全にそろえる（r^-0.5）より少し大きく
#   幅は最大90、高さは最大40（枠の71%）。最後にブランドごとの SCALE を掛ける
H0,EXP,WMAX,HMAX=35,0.42,86,38
def size(r,cov,sc):
    dens=min(1.15,max(.88,(0.45/max(cov,.05))**0.18))
    h=H0*r**-EXP*dens;w=h*r
    k=min(1,WMAX/w,HMAX/h);return round(min(w*k*sc,92),1)
import sys
SIZES_ONLY='--sizes' in sys.argv
res={}
for b,(fn,mode,sc) in BR.items():
    name=os.path.splitext(fn)[0]+'.png'
    if SIZES_ONLY:
        img=Image.open(os.path.join(OUT,name)).convert('RGBA');cov=float((np.asarray(img)[...,3]/255).mean())
    else:
        img,cov=norm(fn,mode);(img.quantize(colors=48 if mode!='color' else 128,method=Image.FASTOCTREE)).save(os.path.join(OUT,name),optimize=True)
    r=img.width/img.height
    res[b]={"src":"img/brand/n/"+name,"w":size(r,cov,sc),"r":round(r,3),"cov":round(cov,3)}
    if b in HOVER_COLOR:
        if not SIZES_ONLY: ci,_=norm(fn,'color');ci.quantize(colors=128,method=Image.FASTOCTREE).save(os.path.join(OUTC,name),optimize=True)
        res[b]["c"]="img/brand/c/"+name
json.dump(res,open(os.path.join(H,'tools','logos.json'),'w'),ensure_ascii=False,indent=1)
for b,v in res.items(): print(f"{b:18s} w={v['w']:5.1f}% ratio={v['r']:.2f} cov={v['cov']:.2f}")
# site.js の LOGO / LOGOW を更新
import re
sj=os.path.join(H,'site.js');t=open(sj,encoding='utf-8').read()
t=re.sub(r'const LOGO=\{.*?\};',lambda m:'const LOGO='+json.dumps({k:v['src'] for k,v in res.items()},ensure_ascii=False)+';',t,count=1,flags=re.S)
t=re.sub(r'const LOGOW=\{.*?\};',lambda m:'const LOGOW='+json.dumps({k:v['w'] for k,v in res.items()},ensure_ascii=False)+';',t,count=1,flags=re.S)
t=re.sub(r'const LOGOC=\{.*?\};',lambda m:'const LOGOC='+json.dumps({k:v['c'] for k,v in res.items() if 'c' in v},ensure_ascii=False)+';',t,count=1,flags=re.S)
open(sj,'w',encoding='utf-8').write(t)
