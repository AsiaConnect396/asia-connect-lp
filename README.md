# AsiaConnect LP

「社長の意思決定を支援する外部右腕」をコンセプトにした、合同会社 Asia Connect の1ページLPです。
Next.js 14（App Router）+ Tailwind CSS で構築しており、そのまま Vercel にデプロイできます。

## ローカルで確認する

```bash
npm install
npm run dev
```

`http://localhost:3000` を開いて確認してください。

## ビルド確認

```bash
npm run build
npm run start
```

## Vercel へのデプロイ

1. このフォルダを GitHub リポジトリにアップロード
2. https://vercel.com で「Add New Project」からそのリポジトリをインポート
3. Framework Preset は自動的に `Next.js` が検出されます（設定変更不要）
4. 「Deploy」を押すだけで公開完了

## 構成

- `app/layout.js` … 全体のメタ情報（title / description / OGP / 構造化データ）
- `app/page.js` … LP本体（ヘッダー〜フッターまで全セクション）
- `components/Icons.js` … 名刺デザインに合わせた線画風アイコン（SVG・自前実装）
- `app/globals.css` … Tailwind 読み込み＋共通スタイル
- `tailwind.config.js` … 名刺のブランドカラー（ネイビー／クリーム／ゴールド）を定義
- `public/reference/` … デザイン参考にした名刺画像（表・裏）

## お問い合わせフォームについて

現在は見た目のみのデモ動作です（送信ボタンを押すと完了画面が表示されます）。
本番運用時は、`app/page.js` 内の `Contact` コンポーネントの `handleSubmit` を、
APIルートや外部フォームサービス（Formspree、Resendなど）に接続してください。
