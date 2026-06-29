# kakeibo
## 開発とテスト (Development & Testing)

本書では、コードの品質維持および動作保証のための静的解析ツールとテストコードの実行方法について説明します。

---

### 1. コード品質の管理 (Linter & Formatter)

コードの品質向上とスタイルの統一のため、**ESLint** と **Prettier** を導入しています。

#### VSCode の推奨設定
快適に開発するために、VSCode の拡張機能「ESLint」および「Prettier - Code formatter」のインストールを推奨します。
プロジェクトルートの `.vscode/settings.json` に以下の設定を含めておくと、保存時に自動整形が走ります。

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}

# 全てのテストを一斉実行
npm run test

# 開発中のウォッチモード（コード変更を検知して自動再実行）
npm run test:watch

# カバレッジレポートの生成
npm run test:coverage

# Playwrightのブラウザを初回インストール（未実行の場合のみ）
npx playwright install

# E2Eテストの実行（ヘッドレスモード）
npm run test:e2e

# テスト結果のレポートをブラウザで確認
npx playwright show-report

---

## package.json の `scripts` への反映

上記の `README.md` に記載したコマンドを正しく動作させるために、`package.json` の `scripts` 欄が以下のように整備されているかも併せて確認（または追記）しておくと確実です。

```json
"scripts": {
  "dev": "...", 
  "lint": "eslint . --ext .ts,.tsx",
  "format": "prettier --write \"src/**/*.{ts,tsx,md,json}\"",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage",
  "test:e2e": "playwright test"
}
##
npm run lint （Next.js 標準の ESLint チェック）
##
npm run format （Prettier によるコード自動整形）
##
npm run test （Vitest によるテストの一斉実行）
##
npm run test:coverage （カバレッジの算出）