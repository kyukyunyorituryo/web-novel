# Astro 青空文庫リーダーテーマ

Astroで青空文庫形式やWeb小説を快適に閲覧するためのテーマです。

縦書き・横書きの切り替えや文字サイズ変更など、小説向けのビュワー機能を備えています。

## 特徴

* 📖 青空文庫形式に対応
* 🈶 縦書き・横書き表示
* 🔍 文字サイズ変更
* 🎨 ライト・ダーク・セピアテーマ
* ✒️ ゴシック・明朝フォント切り替え
* 📱 PC・スマートフォン対応
* 🖱 縦書き時のマウスホイール横スクロール
* 📚 目次ページ対応
* 📑 前話・次話ナビゲーション
* 📝 YAML Front Matter対応
* ⚡ Astroによる高速な静的サイト生成

---
# サンプルページ

https://web-novel-evp.pages.dev/


# Quick Start

```
# リポジトリノクローン
git clone git@github.com:kyukyunyorituryo/web-novel.git
cd capsule-x

# dependenciesのインストール
npm install

# Start dev server
npm run dev
```
Open http://localhost:4321 in your browser.


# ディレクトリ構成

```text
src/
├── components/
│   ├── Reader.astro
│   ├── ReaderControls.astro
│   └── ReaderClient.js
│
├── content/
│   └── novels/
│       ├── wagahai.txt
│       └── urashima/
│            ├── novel.json
│            └── 0001.txt
│
├── lib/
│   └── aozora.js
│
│── pages/
│  └── books/
└── config/site.ts
```

---

# 小説ファイル

小説は YAML Front Matter を付けたテキストファイルをnovelsフォルダーに配置します。

src/content/novels/wagahai.txt

```text
---
title: 吾輩は猫である
author: 夏目漱石
updated: 2026-07-08
---

吾輩は猫である。
名前はまだ無い。
```

---
## 連載小説形式
連載小説形式ではフォルダー名が公開時のアドレスになる。jsonで小説の情報を記述して本文ファイルは0001.txtから開始する。
src/content/novels/urashima/novel.json
```json
{
  "title": "星の竜宮",
  "author": "急急如律令",
  "description": "現代風の浦島太郎",
  "status": "completed"
}
```


# 使い方

Reader と ReaderControls を読み込みます。

```astro
---
import Reader from "../components/Reader.astro";
import ReaderControls from "../components/ReaderControls.astro";
---

<ReaderControls />

<Reader
  title={title}
  author={author}
  updated={updated}
  html={html}
/>
```

クライアント側で Reader を初期化します。

```javascript
import { initReader } from "./ReaderClient.js";

initReader();
```

---

# ビュワー機能

標準で以下の機能を搭載しています。

* 文字サイズ変更
* ライト・ダーク・セピアテーマ
* フォント切り替え
* 縦書き・横書き切り替え
* マウスホイールスクロール最適化
* 設定メニュー

---

# テーマ

利用できるテーマ

| テーマ | 説明      |
| --- | ------- |
| ライト | 白背景     |
| ダーク | 黒背景     |
| セピア | 紙のような背景 |

---

# フォント

切り替え可能なフォント

* ゴシック体
* 明朝体

---

# 表示方向

対応する表示モード

* 縦書き（vertical-rl）
* 横書き（horizontal-tb）

---
# サイトの設定

SEO関連のmetaデータを纏めているファイル

src/config/site.ts
```js
export const siteConfig = {
  title: "Ｗｅｂ小説サイトAstro Theme",
  description: "青空文庫対応 Astro Theme",
  author: "急急如律令",
  site: "https://example.com",
  locale: "ja-JP",
  image: "/ogp.png"
  }
```

* 縦書き（vertical-rl）
* 横書き（horizontal-tb）

---
# 連載作品

連載形式の小説では Reader コンポーネント内にナビゲーションを追加できます。

```astro
<Reader
  title={title}
  author={author}
  updated={updated}
  html={html}
>
  <nav class="episode-nav">
    <a href="/books/sample/0001">← 前話</a>
    <a href="/books/sample">目次</a>
    <a href="/books/sample/0003">次話 →</a>
  </nav>
</Reader>
```

---

# 対応ブラウザ

* Google Chrome
* Microsoft Edge
* Firefox
* Safari

CSS Writing Mode に対応したブラウザを推奨します。

---

# 今後の予定

* EPUB出力
* しおり機能
* 読書位置保存
* 全文検索
* ルビ表示設定
* キーボード操作
* タッチによるページ送り
* PWA対応

---

# ライセンス

MIT License
