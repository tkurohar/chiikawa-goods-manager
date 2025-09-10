const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'chiikawa_secret_key_2024';

// ミドルウェア
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// データベース初期化
const db = new sqlite3.Database(process.env.DATABASE_URL || './chiikawa_goods.db');

// テーブル作成
db.serialize(() => {
  // ユーザーテーブル
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 商品テーブル
  db.run(`CREATE TABLE IF NOT EXISTS goods (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    prefecture TEXT NOT NULL,
    category TEXT,
    description TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 購入管理テーブル
  db.run(`CREATE TABLE IF NOT EXISTS purchases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    goods_id INTEGER NOT NULL,
    quantity INTEGER DEFAULT 1,
    status TEXT DEFAULT 'wishlist',
    notes TEXT,
    purchased_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (goods_id) REFERENCES goods (id)
  )`);
});

// 認証ミドルウェア
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'アクセストークンが必要です' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: '無効なトークンです' });
    }
    req.user = user;
    next();
  });
};

// ルート
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ユーザー登録
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'すべてのフィールドが必要です' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    db.run(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword],
      function(err) {
        if (err) {
          if (err.code === 'SQLITE_CONSTRAINT') {
            return res.status(400).json({ error: 'ユーザー名またはメールアドレスが既に使用されています' });
          }
          return res.status(500).json({ error: 'サーバーエラーが発生しました' });
        }

        const token = jwt.sign(
          { id: this.lastID, username },
          JWT_SECRET,
          { expiresIn: '24h' }
        );

        res.json({
          message: 'ユーザー登録が完了しました',
          token,
          user: { id: this.lastID, username, email }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
});

// ログイン
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'ユーザー名とパスワードが必要です' });
  }

  db.get(
    'SELECT * FROM users WHERE username = ?',
    [username],
    async (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'サーバーエラーが発生しました' });
      }

      if (!user) {
        return res.status(401).json({ error: 'ユーザー名またはパスワードが間違っています' });
      }

      try {
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
          return res.status(401).json({ error: 'ユーザー名またはパスワードが間違っています' });
        }

        const token = jwt.sign(
          { id: user.id, username: user.username },
          JWT_SECRET,
          { expiresIn: '24h' }
        );

        res.json({
          message: 'ログインに成功しました',
          token,
          user: { id: user.id, username: user.username, email: user.email }
        });
      } catch (error) {
        res.status(500).json({ error: 'サーバーエラーが発生しました' });
      }
    }
  );
});

// 商品一覧取得
app.get('/api/goods', (req, res) => {
  const { prefecture, category } = req.query;
  let query = 'SELECT * FROM goods';
  let params = [];

  if (prefecture || category) {
    const conditions = [];
    if (prefecture) {
      conditions.push('prefecture = ?');
      params.push(prefecture);
    }
    if (category) {
      conditions.push('category = ?');
      params.push(category);
    }
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY prefecture, name';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
    res.json(rows);
  });
});

// 都道府県一覧取得
app.get('/api/prefectures', (req, res) => {
  db.all('SELECT DISTINCT prefecture FROM goods ORDER BY prefecture', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
    res.json(rows.map(row => row.prefecture));
  });
});

// カテゴリ一覧取得
app.get('/api/categories', (req, res) => {
  db.all('SELECT DISTINCT category FROM goods WHERE category IS NOT NULL ORDER BY category', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
    res.json(rows.map(row => row.category));
  });
});

// 購入管理関連のAPI
// 購入リスト取得
app.get('/api/purchases', authenticateToken, (req, res) => {
  const query = `
    SELECT p.*, g.name, g.price, g.prefecture, g.image_url
    FROM purchases p
    JOIN goods g ON p.goods_id = g.id
    WHERE p.user_id = ?
    ORDER BY p.created_at DESC
  `;

  db.all(query, [req.user.id], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
    res.json(rows);
  });
});

// 購入アイテム追加
app.post('/api/purchases', authenticateToken, (req, res) => {
  const { goods_id, quantity = 1, status = 'wishlist', notes = '' } = req.body;

  if (!goods_id) {
    return res.status(400).json({ error: '商品IDが必要です' });
  }

  db.run(
    'INSERT INTO purchases (user_id, goods_id, quantity, status, notes) VALUES (?, ?, ?, ?, ?)',
    [req.user.id, goods_id, quantity, status, notes],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'サーバーエラーが発生しました' });
      }
      res.json({ message: '購入リストに追加しました', id: this.lastID });
    }
  );
});

// 購入アイテム更新
app.put('/api/purchases/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { quantity, status, notes, purchased_at } = req.body;

  const updates = [];
  const params = [];

  if (quantity !== undefined) {
    updates.push('quantity = ?');
    params.push(quantity);
  }
  if (status !== undefined) {
    updates.push('status = ?');
    params.push(status);
  }
  if (notes !== undefined) {
    updates.push('notes = ?');
    params.push(notes);
  }
  if (purchased_at !== undefined) {
    updates.push('purchased_at = ?');
    params.push(purchased_at);
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: '更新するフィールドがありません' });
  }

  params.push(id, req.user.id);

  db.run(
    `UPDATE purchases SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
    params,
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'サーバーエラーが発生しました' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: '購入アイテムが見つかりません' });
      }
      res.json({ message: '購入アイテムを更新しました' });
    }
  );
});

// 購入アイテム削除
app.delete('/api/purchases/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.run(
    'DELETE FROM purchases WHERE id = ? AND user_id = ?',
    [id, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'サーバーエラーが発生しました' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: '購入アイテムが見つかりません' });
      }
      res.json({ message: '購入アイテムを削除しました' });
    }
  );
});

// サーバー起動
app.listen(PORT, () => {
  console.log(`サーバーが起動しました: http://localhost:${PORT}`);
});

// データベース接続終了時の処理
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('データベース接続を閉じました');
    process.exit(0);
  });
});
