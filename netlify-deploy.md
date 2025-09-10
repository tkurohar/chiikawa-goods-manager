# Netlify デプロイ手順

## 1. GitHubにリポジトリを作成

1. GitHub.comにアクセス
2. 新しいリポジトリを作成（例：`chiikawa-goods-manager`）
3. リポジトリをクローンまたはファイルをアップロード

## 2. Netlifyでデプロイ

1. [Netlify.com](https://netlify.com)にアクセス
2. GitHubアカウントでログイン
3. "New site from Git"をクリック
4. 作成したリポジトリを選択
5. ビルド設定：
   - Build command: `npm install && node seed.js`
   - Publish directory: `public`
6. "Deploy site"をクリック

## 3. サーバーサイド機能の設定

Netlifyでは静的サイトとして動作するため、サーバーサイド機能（API）を使用するには：

1. Netlify Functionsを使用
2. または外部APIサービス（Supabase、Firebase等）を使用

## 4. アクセス

デプロイ完了後、Netlifyが提供するURLでアクセス可能になります。

例：`https://chiikawa-goods-manager.netlify.app`
