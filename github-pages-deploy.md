# GitHub Pages デプロイ手順

## 1. GitHubにリポジトリを作成

1. GitHub.comにアクセス
2. 新しいリポジトリを作成（例：`chiikawa-goods-manager`）
3. リポジトリをクローンまたはファイルをアップロード

## 2. GitHub Pagesを有効化

1. リポジトリの「Settings」タブをクリック
2. 左サイドバーの「Pages」をクリック
3. Source を「Deploy from a branch」に設定
4. Branch を「main」に設定
5. 「Save」をクリック

## 3. 静的ファイルの準備

GitHub Pagesは静的サイトのみサポートするため、以下の手順で静的バージョンを作成：

1. `public`フォルダの内容をリポジトリのルートに移動
2. `index.html`をルートに配置
3. データベースの代わりにJSONファイルを使用

## 4. アクセス

デプロイ完了後、以下のURLでアクセス可能になります：

`https://your-username.github.io/chiikawa-goods-manager`

## 注意事項

- GitHub Pagesは静的サイトのみサポート
- サーバーサイド機能（ユーザー認証、データベース）は使用不可
- フロントエンドのみのデモ版として動作
