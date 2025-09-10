# 🚀 デプロイ方法

ちいかわグッズ購入管理システムをみんながアクセスできるようにする方法を説明します。

## 📋 前提条件

- GitHubアカウント（無料）
- インターネット接続

## 🎯 推奨デプロイ方法

### 1. **Vercel（最も簡単・推奨）**

#### 手順：
1. [Vercel.com](https://vercel.com)にアクセス
2. GitHubアカウントでログイン
3. 「New Project」をクリック
4. このリポジトリを選択
5. 設定を確認して「Deploy」をクリック

#### メリット：
- ✅ 無料
- ✅ 自動デプロイ
- ✅ 高速
- ✅ カスタムドメイン対応

#### アクセスURL例：
`https://chiikawa-goods-manager.vercel.app`

---

### 2. **Netlify（簡単）**

#### 手順：
1. [Netlify.com](https://netlify.com)にアクセス
2. GitHubアカウントでログイン
3. 「New site from Git」をクリック
4. このリポジトリを選択
5. ビルド設定を入力して「Deploy site」をクリック

#### ビルド設定：
- Build command: `npm install && node seed.js`
- Publish directory: `public`

#### アクセスURL例：
`https://chiikawa-goods-manager.netlify.app`

---

### 3. **Heroku（本格運用向け）**

#### 手順：
1. [Heroku.com](https://heroku.com)にアクセス
2. アカウント作成
3. Heroku CLIをインストール
4. 以下のコマンドを実行：

```bash
heroku create chiikawa-goods-manager
git add .
git commit -m "Initial commit"
git push heroku main
```

#### アクセスURL例：
`https://chiikawa-goods-manager.herokuapp.com`

---

## ⚠️ 重要な注意事項

### データベースについて
現在のアプリケーションはSQLiteを使用していますが、クラウド環境では以下の制限があります：

- **Vercel/Netlify**: 一時的なファイルシステムのため、データが永続化されません
- **Heroku**: ファイルシステムが読み取り専用のため、SQLiteは使用できません

### 本格運用のための推奨データベース

1. **Supabase** (PostgreSQL) - 無料枠あり
2. **PlanetScale** (MySQL) - 無料枠あり
3. **MongoDB Atlas** - 無料枠あり

## 🔧 デプロイ後の設定

### 環境変数
以下の環境変数を設定してください：

```
NODE_ENV=production
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
```

### カスタムドメイン
- Vercel/Netlifyでカスタムドメインを設定可能
- 独自ドメインでアクセス可能

## 📱 アクセス方法

デプロイ完了後、提供されるURLを以下の方法で共有：

1. **QRコード生成**: URLをQRコードに変換
2. **短縮URL**: bit.ly等で短縮URLを作成
3. **SNS共有**: Twitter、Facebook等で共有

## 🆘 トラブルシューティング

### よくある問題

1. **ビルドエラー**
   - `package.json`の依存関係を確認
   - Node.jsのバージョンを確認

2. **データベースエラー**
   - 環境変数の設定を確認
   - データベース接続を確認

3. **アクセスできない**
   - URLの確認
   - デプロイ状況の確認

## 📞 サポート

問題が発生した場合は、以下の情報を含めてお問い合わせください：

- 使用したデプロイ方法
- エラーメッセージ
- ブラウザの種類とバージョン

---

**🎉 デプロイ完了後は、みんなでちいかわグッズの購入管理を楽しんでください！**
