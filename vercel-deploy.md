# Vercel デプロイ手順

## 1. GitHubにリポジトリを作成

1. GitHub.comにアクセス
2. 新しいリポジトリを作成（例：`chiikawa-goods-manager`）
3. リポジトリをクローンまたはファイルをアップロード

## 2. Vercelでデプロイ

1. [Vercel.com](https://vercel.com)にアクセス
2. GitHubアカウントでログイン
3. "New Project"をクリック
4. 作成したリポジトリを選択
5. 設定を確認して"Deploy"をクリック

## 3. 環境変数の設定

Vercelのダッシュボードで以下の環境変数を設定：

```
NODE_ENV=production
```

## 4. データベースの設定

現在はSQLiteを使用していますが、Vercelでは一時的なファイルシステムのため、本格運用には以下のいずれかが必要です：

- **PlanetScale** (MySQL) - 無料
- **Supabase** (PostgreSQL) - 無料
- **MongoDB Atlas** - 無料

## 5. アクセス

デプロイ完了後、Vercelが提供するURLでアクセス可能になります。

例：`https://chiikawa-goods-manager.vercel.app`
