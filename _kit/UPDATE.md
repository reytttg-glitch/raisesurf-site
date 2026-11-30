# RAISE SURF 情報ページ 更新手順（定期実行用）

このフォルダ（raise_kit.zip の中身）だけでページを作り直せます。

- `posts.json`：掲載中の投稿（1件 = k, d, c, b, t, e, v, by, u, x）
  - k: 投稿のショートコード（URLの /p/ か /reel/ の後ろ）
  - d: 投稿日 YYYY-MM-DD
  - c: カテゴリ（ウエットスーツ／サーフボード／アパレル／ギア・雑貨／イベント・大会／スクール・ライダー／お知らせ のどれか）
  - b: ブランド名（既存の表記にそろえる。例 OBEY, POLER, O'NEILL, ROCKHOPPER, 4DIMENSIONS, SPE-X, CHANNEL ISLANDS, FCS, TLS, RAISE SURFBOARDS, RAISE WETSUITS, RAISE ORIGINAL, RAISE SURF。不明なら空文字）
  - t: 短い日本語タイトル（30字以内）
  - e: キャンペーン等の終了日 YYYY-MM-DD（本文に明記がある場合だけ。なければ空文字）
  - v: リールなら true
  - by: 投稿者が raisesurf 以外ならそのID、raisesurf なら空文字
  - u: 投稿URL（https://www.instagram.com/raisesurf/p/XXXX/ の形）
  - x: キャプション本文（ハッシュタグと「NEW ARRIVALS」の飾り行を除いたもの）
- `img/<k>.jpg`：投稿の写真（長辺600px程度のJPEG）
- `img/brand/`：ブランドロゴ、`img/r_*.jpg`：ライダー、`img/andy.jpg`、`img/logo.jpg`
- `template.html`：ページの型
- `build.py`：1年より古い投稿と画像を消して、`out/` にページを作る

## 手順
1. 新しい投稿を集める（Instagram @raisesurf のプロフィール上部のグリッドから、posts.json にない k の投稿だけ）。
   画像はグリッドの img の src（再生マークの入っていない元画像）を使う。キャプションと日付は投稿ページの og:description から取る。
2. 新しい投稿を上の形式で posts.json に追加し、写真を img/<k>.jpg に保存する。
3. `python3 build.py` を実行する。
4. `out/RAISE_SURF_最新情報.html` をデスクトップの RAISE フォルダに上書き保存する。
5. 公開ページ（artifact slug 2b7ff428-84ee-4ef9-93c6-801d7223e5d0）を `out/site` の中身（index.html と img/ 以下すべて）で mode "replace" で再公開する。
6. このフォルダを raise_kit.zip にまとめ直して、デスクトップの RAISE\_kit に上書き保存する（out/ は含めない）。
