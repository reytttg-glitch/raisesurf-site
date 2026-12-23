# RAISE SURF サイト 更新手順（定期実行用）

公開先：GitHub Pages（リポジトリ reytttg-glitch/raisesurf-site の main 直下）
独自ドメイン：https://www.raisesurf.com/（お名前.com の DNS で www を reytttg-glitch.github.io に CNAME。リポジトリ直下の CNAME ファイルは消さないこと）
公開ファイル：index.html（トップ）、search.html（投稿検索）、about/school/custom/brands/team/events/access.html、assets/（共通CSS・JS・投稿データ）、img/、robots.txt、sitemap.xml、.nojekyll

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
  - pe:（リールのみ）サイト内で再生できるリールなら true。ログイン済みのInstagramのタブで fetch('/reel/<k>/embed/') した HTML に `.mp4` が含まれていれば再生できる（オリジナル音源）。含まれない（市販の曲を使っている）場合は pe を付けない＝今までどおり写真と「Instagramで見る」リンク
  - bs:（任意）1投稿に複数ブランドが写っている場合の追加ブランド名の配列。例 ["O'NEILL","FCS"]。ブランド一覧・検索の件数に含まれる
- `template.html`（トップ）、`template_search.html`（検索ページ）、`tpl_*.html`（各ページ）、`parts.html`（ヘッダー・メニュー・フッター・投稿詳細・写真の拡大表示）
  - ページ下部の「次に見るページ」（2件）は build.py の NEXT で指定。全ページの一覧はフッターにある
  - 写真に `data-zoom="img/xxx.jpg"` を付けるとクリックで拡大表示できる、`site.css`・`sections.css`・`pages.css`・`search.css`、`site.js`・`sections.js`（共通）
- `build.py`：1年より古い投稿と画像を消し、`out/site/` に公開一式、`out/RAISE_SURF_最新情報.html`（画像埋め込みの単体ファイル）を作る。WebPも自動生成。

画像（リポジトリ直下の img/）
- `img/<k>.jpg`：投稿の写真（幅960px・高さ1200pxに収まるJPEG、品質80程度。元画像が小さければそのまま）。`<k>.webp` と一覧用の `<k>-480.webp` はビルドで自動生成
  - 写真はプロフィールのグリッドの img の src（原寸に近い高解像度）から取る
- 動画：_kit/media/*.mp4（ビルドで assets/ にコピー）。チームページの映像は media/team_riders.mp4、ポスター画像は img/team_movie.jpg
- 固定の写真：r_*.jpg（ライダー。r_mitsu_2 のような追加写真は site.js の RIDERS の5番目に [ファイル名, 位置] で並べるとチームページで切り替え表示）、hero_1.jpg（トップの最初のスライド。スライドの並びは site.js の HERO と template.html の .shot）、about.jpg、andy.jpg、andy_2.jpg、logo.jpg、story_*.jpg、school_*.jpg、custom_*.jpg、brand/

## 営業時間（毎月の営業スケジュール）
- `_kit/schedule.json` の months に、月ごとの休業日（closed）と通常と違う営業時間の日（hours: {"YYYY-MM-DD":[開店,閉店]}）を書く。post はその月の営業スケジュール投稿の k
- 中身は Instagram の「◯月の営業スケジュール」投稿のカレンダー画像を見て書く（CLOSED の日＝closed、OPEN 15:00 など通常と違う時間の日＝hours。通常どおりの日は書かない）。カレンダーに載っている前後の月の日（例：12月の画像の 1/1 CLOSED）も書いてよい
- サイトはこれを見て「今日は営業中か」「次の営業日」「今月の休業日（Access）」を表示する。その月の分がないとき（当月になっても投稿がないとき）は、今までどおり 月〜土 12:00–21:00／日・祝 15:00–20:00 で表示する
- 架空の休業日は書かない。画像が読み取れないときは書かずに報告する

## 手順
1. 作業フォルダに _kit/ の全ファイルと、リポジトリ直下の img/ 一式をコピーする。
2. 新しい投稿（posts.json にない k）を上の形式で posts.json に追加し、写真を img/<k>.jpg に保存する。リールは埋め込みの HTML を調べて、サイト内で再生できるものだけ pe: true を付ける。
2b. 新しい「◯月の営業スケジュール」投稿があれば、カレンダー画像（img/<k>.jpg）を見て schedule.json にその月を追加する。
3. `python3 build.py` を実行する。
4. リポジトリ直下の *.html（9ページ）・assets/・robots.txt・sitemap.xml・img/ を out/site/ のもので置き換える（assets/ と img/ は丸ごと入れ替え）。_kit/posts.json を作業フォルダのものに置き換える。
5. commit して push する。
6. out/RAISE_SURF_最新情報.html をデスクトップの RAISE フォルダに上書き保存する。

## 2026年12月のリニューアルで加えたもの
- トップ：写真の下に4つの入口（最新の入荷・スクール・オーダー・営業時間）。スクールとカスタムオーダーは大きな写真の2枚（.duo）、チームとイベントは小さなリンク（.duo-sub）。開催中のキャンペーンがないときはキャンペーン欄ごと非表示
- メニュー（parts.html の .menu）：左にページ名、PCでは右にホバー中のページの写真と営業時間。写真は parts.html の mp-i で指定
- フッター：全ページへのリンクは「Pages」1か所にまとめた（下層ページ下部の「Next」は関連2ページだけ）
- カスタムオーダーのギャラリー（tpl_custom.html の #gal）：1点＝ figure.gi。data-zoom に写真（"a.jpg|b.jpg" で複数枚）、data-cap に説明。ボードはノーズからテールまで見えるよう contain で表示
  - 投稿の写真を使うときは img/custom_*.jpg として固定の写真にコピーする（投稿の写真は1年で自動削除されるため）
- 写真の拡大：data-zoom の写真は、同じ [data-gal] の中で ← → ・スワイプで切り替え
- リール（pe: true のもの）：投稿の詳細を開くと、写真の代わりに Instagram の埋め込み（https://www.instagram.com/reel/<k>/embed/）を表示してその場で再生（site.js の vid()）。閉じると埋め込みを外して再生を止める。pe のないリール（市販の曲を使ったもの。外部サイトでは再生できない）は今までどおり写真とInstagramへのリンク
- 見出しのマスク表示・写真のスクロール連動（data-sc）は初回の表示だけ。動きを減らす設定では出さない
- About／Events／Access のファーストビューはページごとに別デザイン（ph-about／ph-events／ph-access）。Access は今の営業状況を表示（臨時休業は営業スケジュール投稿を案内）
- ブランドロゴの大きさ：`python3 tools/logos.py --sizes` で画像はそのまま表示サイズだけ計算し直せる。式と個別スケールは tools/logos.py

## アニメーションの基準（site.css 冒頭）
- タイトル .8s／スクロール表示 .55〜.65s／写真のマスク .8s／ホバー .2〜.3s／メニュー .32〜.36s／ページ遷移 .3s
- 一度見たページ（ブラウザの戻る・同じタブでの再訪問）は html.seen が付き、導入アニメーションとスクロール表示を省略

## ブランドロゴ
- 元画像：img/brand/*.png|jpg（Instagramのアイコン画像）。表示用：img/brand/n/*.png（余白除去・背景透過・単色化済み）、img/brand/c/*.png（ホバー時に見せるカラー版。HOVER_COLOR のブランドのみ）
- スマホのブランド一覧は3列（2列と比較し、ロゴの判別しやすさと縦の長さのバランスで3列を採用）
- 新しいブランドのロゴを追加するとき：元画像を img/brand/ に置き、_kit/tools/logos.py の BR に「ブランド名: (ファイル名, mode, 個別スケール)」を1行追加して `python3 tools/logos.py` を実行する（site.js の LOGO と LOGOW が自動更新される）
  - mode：ink＝単色（基本）、color＝色を残す、dark＝グラデーション背景上の暗い文字
  - 個別スケール：1.0が自動計算どおり。大きく見えるロゴは 0.9、小さく見えるロゴは 1.1 のように調整
- ロゴ画像がないブランドは、ブランド名の文字で表示される
