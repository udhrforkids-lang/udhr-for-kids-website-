# UDHR for KIDS 公式サイト

Next.js + React + TypeScript + Tailwind CSS 製。日本語がメインで、右上のボタンで英語に切り替えられます。

## 1. 自分のパソコンで見る
1. [Node.js](https://nodejs.org)（LTS版）をインストール
2. このフォルダをターミナルで開き、`npm install`
3. `npm run dev` を実行し、ブラウザで http://localhost:3000 を開く

## 2. 文章・画像を変える
- **文章**：`lib/content.ts`（`ja` が日本語、`en` が英語。同じ順番で両方書き換える）
- **メールアドレス**：`lib/content.ts` の `CONTACT_EMAIL` に入力。空のあいだは「準備中」と表示
- **画像**：`public/images/` に入れ、`components/Site.tsx` の `/images/...` の名前を変える（サンプルイラスト枠・メンバー写真枠は `lib/content.ts` と `Site.tsx` の該当部分を `<Image>` に差し替え）
- **タイトル・説明文（SEO）**：`app/layout.tsx`
- **色**：`tailwind.config.ts`

## 3. GitHubにアップロード
**重要：** `package.json` が、リポジトリの一番上（ルート）に見える状態でアップロードしてください。`udhr-for-kids` というフォルダごと上げると、Vercelが見つけられず 404 になります。
1. [github.com](https://github.com) でアカウントを作り、右上「＋」→「New repository」。名前（例：udhr-for-kids）を入れて「Create repository」
2. 「uploading an existing file」をクリックし、このフォルダの**中身**をドラッグ＆ドロップ（`node_modules` フォルダは入れない）
3. 「Commit changes」を押す

## 4. Vercelで公開
1. [vercel.com](https://vercel.com) に「Continue with GitHub」で登録
2. 「Add New… → Project」→ 先ほどのリポジトリの「Import」
3. 設定はそのままで「Deploy」。数分でURLができます
4. 以降、GitHubのファイルを編集して保存（Commit）すると、サイトも自動で更新されます
