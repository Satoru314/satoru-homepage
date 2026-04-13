# satoru-homepage

木村覚 `Kimura Satoru` のための、1ページ構成のシンプルなホームページです。

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS

## Page Concept

- 大学3年生、学生エンジニアとしてのプロフィールを短く伝える
- 1ページで読み切れる構成にする
- 外部APIや外部データ取得に依存しない
- 装飾は控えめにしつつ、単調には見せない

## Sections

- Hero
- Profile
- About
- Focus

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## CI

GitHub Actions で以下を自動実行します。

- `npm ci`
- `npm run lint`
- `npm run build`

## Screenshot

表示確認用のスクリーンショットは `screenshots/` に保存します。
