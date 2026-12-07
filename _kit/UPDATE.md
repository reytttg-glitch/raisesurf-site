# RAISE SURF サイト 更新手順（定期実行用）

公開先：GitHub Pages（リポジトリ reytttg-glitch/raisesurf-site の main 直下）
公開ファイル：index.html（トップ）、search.html（投稿検索）、img/、robots.txt、sitemap.xml、.nojekyll

## _kit/ の中身
- `posts.json`：掲載中の投稿（1件 = k, d, c, b, t, e, v, by, u, x）
  - k: 投稿のショートコード（URLの /p/ か /reel/ の後ろ）
  - d: 投稿日 YYYY-MM-DD
  - c: カテゴリ（ウエットスーツ／サーフボード／アパレル／ギア・雑貨／イベント・大会／スクール・ライダー／お知らせ のどれか）
  - b: ブランド名（既存の表記にそろえる。例 OBEY, POLER, O'NEILL, ROCKHOPPER, 4DIMENSIONS, SPE-X, CHANNEL ISLANDS, FCS, TLS, RAISE SURFBOARDS, RAISE WETSUITS, RAISE ORIGINAL, RAISE SURF。不明なら空文字）
  - t: 短い日本語タイトル（30字以内）
  - e: キャンペーン等の終了日 YYYY-MM-DD（本文に明記がある場合だけ。なければ空文字）
  - v: リールなら true
  - by: 投稿者が raisesurf 以外ならそのID、raisesurf なら空文字
  - u: 投稿URL
  - x: キャプション本文（ハッシュタグと「NEW ARRIVALS」の飾り行を除いたもの）
- `template.html`（トップ）、`template_search.html`（検索ページ）、`parts.html`（ヘッダー・メニュー・フッター・投稿詳細）、`site.css`、`site.js`（共通）
- `build.py`：1年より古い投稿と画像を消し、`out/site/` に公開一式、`out/RAISE_SURF_最新情報.html`（画像埋め込みの単体ファイル）を作る。WebPも自動生成。

画像（リポジトリ直下の img/）
- `img/<k>.jpg`：投稿の写真（幅960px・高さ1200pxに収まるJPEG、品質80程度。元画像が小さければそのまま）。`<k>.webp` と一覧用の `<k>-480.webp` はビルドで自動生成
  - 写真はプロフィールのグリッドの img の src（原寸に近い高解像度）から取る
- 固定の写真：r_*.jpg（ライダー）、about.jpg、andy.jpg、andy_2.jpg、logo.jpg、story_*.jpg、school_*.jpg、custom_*.jpg、brand/

## 手順
1. 作業フォルダに _kit/ の全ファイルと、リポジトリ直下の img/ 一式をコピーする。
2. 新しい投稿（posts.json にない k）を上の形式で posts.json に追加し、写真を img/<k>.jpg に保存する。
3. `python3 build.py` を実行する。
4. リポジトリ直下の index.html・search.html・robots.txt・sitemap.xml・img/ を out/site/ のもので置き換える（img/ は丸ごと入れ替え）。_kit/posts.json を作業フォルダのものに置き換える。
5. commit して push する。
6. out/RAISE_SURF_最新情報.html をデスクトップの RAISE フォルダに上書き保存する。
