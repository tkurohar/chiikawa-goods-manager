# ちいかわグッズ購入管理システム

ちいかわのご当地グッズを都道府県別に整理し、複数ユーザーで購入管理ができるWebアプリケーションです。

## 機能

### ユーザー機能
- ユーザー登録・ログイン
- パスワード暗号化による安全な認証
- JWTトークンによるセッション管理

### 商品管理
- 都道府県別のちいかわグッズ一覧表示
- カテゴリ別フィルタリング（ソックス、キーホルダー、ぬいぐるみ、文房具など）
- 商品名での検索機能
- 価格表示

### 購入管理
- ほしい物リスト機能
- 購入済み・キャンセル状態管理
- 数量・メモ管理
- 購入日記録

### UI/UX
- レスポンシブデザイン
- モダンで可愛いちいかわテーマのデザイン
- 直感的な操作
- リアルタイム通知

## 技術スタック

### フロントエンド
- HTML5
- CSS3 (Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Font Awesome アイコン

### バックエンド
- Node.js
- Express.js
- SQLite3 データベース
- JWT認証
- bcryptjs パスワード暗号化

## セットアップ

### 1. 依存関係のインストール
```bash
npm install
```

### 2. データベースの初期化
```bash
node seed.js
```

### 3. サーバーの起動
```bash
npm start
```

開発モードで起動する場合：
```bash
npm run dev
```

### 4. アクセス
ブラウザで `http://localhost:3000` にアクセス

## データベース構造

### users テーブル
- id: 主キー
- username: ユーザー名（一意）
- email: メールアドレス（一意）
- password: 暗号化されたパスワード
- created_at: 作成日時

### goods テーブル
- id: 主キー
- name: 商品名
- price: 価格
- prefecture: 都道府県
- category: カテゴリ
- description: 説明
- image_url: 画像URL（将来の拡張用）
- created_at: 作成日時

### purchases テーブル
- id: 主キー
- user_id: ユーザーID（外部キー）
- goods_id: 商品ID（外部キー）
- quantity: 数量
- status: ステータス（wishlist, purchased, cancelled）
- notes: メモ
- purchased_at: 購入日時
- created_at: 作成日時

## API エンドポイント

### 認証
- `POST /api/register` - ユーザー登録
- `POST /api/login` - ログイン

### 商品
- `GET /api/goods` - 商品一覧取得
- `GET /api/prefectures` - 都道府県一覧取得
- `GET /api/categories` - カテゴリ一覧取得

### 購入管理
- `GET /api/purchases` - 購入リスト取得（認証必要）
- `POST /api/purchases` - 購入アイテム追加（認証必要）
- `PUT /api/purchases/:id` - 購入アイテム更新（認証必要）
- `DELETE /api/purchases/:id` - 購入アイテム削除（認証必要）

## 都道府県別商品データ

現在以下の都道府県のちいかわグッズが登録されています：

- 北海道（14商品）
- 岩手（2商品）
- 宮城（6商品）
- 東京（3商品）
- 神奈川（2商品）
- 愛知（2商品）
- 大阪（3商品）
- 京都（2商品）
- 広島（2商品）
- 福岡（2商品）
- 沖縄（3商品）
- 全国（7商品）

## 今後の拡張予定

- 商品画像のアップロード機能
- 購入履歴の詳細分析
- お気に入り機能
- 商品レビュー機能
- 管理者機能
- モバイルアプリ対応

## ライセンス

MIT License

## 作成者

ちいかわグッズ管理システム開発チーム
