const sqlite3 = require('sqlite3').verbose();

// データベース接続
const db = new sqlite3.Database('./chiikawa_goods.db');

// ちいかわグッズデータ（都道府県別）
const goodsData = [
    // 北海道
    { name: 'ちいかわ ラベンダー ソックス', price: 528, prefecture: '北海道', category: 'ソックス', description: '北海道限定 ご当地ちいかわ' },
    { name: 'ちいかわ ハチワレ うさぎ くま ダイカットキーホルダー', price: 440, prefecture: '北海道', category: 'キーホルダー', description: '北海道限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ 北海道 ソックス', price: 528, prefecture: '北海道', category: 'ソックス', description: '北海道限定 ご当地ちいかわ' },
    { name: 'うさぎ メロン ぬいぐるみキーチェーン', price: 1540, prefecture: '北海道', category: 'ぬいぐるみ', description: '北海道限定うさぎのぬいぐるみキーチェーン' },
    { name: 'ちいかわ メロン ぬいぐるみキーチェーン', price: 1540, prefecture: '北海道', category: 'ぬいぐるみ', description: '北海道限定ちいかわのぬいぐるみキーチェーン' },
    { name: 'ハチワレ メロン ぬいぐるみキーチェーン', price: 1540, prefecture: '北海道', category: 'ぬいぐるみ', description: '北海道限定ハチワレのぬいぐるみキーチェーン' },
    { name: 'ちいかわ メロン キャラットソックス', price: 583, prefecture: '北海道', category: 'ソックス', description: '北海道限定 ちいかわ ハチワレ メロンキャラットソックス' },
    { name: 'ちいかわ シマエナガ ダイカットキーホルダー', price: 495, prefecture: '北海道', category: 'キーホルダー', description: '北海道限定ご当地キーホルダー' },
    { name: 'ちいかわ うさぎ 北海道 ぬいぐるみキーチェーン', price: 1320, prefecture: '北海道', category: 'ぬいぐるみ', description: '北海道限定 ご当地ちいかわ うさぎ' },
    { name: 'ちいかわ ハチワレ うさぎ ラベンダー ダイカットキーホルダー', price: 440, prefecture: '北海道', category: 'キーホルダー', description: '北海道限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ ハチワレ うさぎ 北海道 ダイカットキーホルダー', price: 400, prefecture: '北海道', category: 'キーホルダー', description: '北海道限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ ハチワレ うさぎ メロン ダイカットキーホルダー', price: 440, prefecture: '北海道', category: 'キーホルダー', description: '北海道限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ ハチワレ 北海道 ぬいぐるみ キーチェーン', price: 1320, prefecture: '北海道', category: 'ぬいぐるみ', description: '北海道限定 ご当地ちいかわ ハチワレ' },
    { name: 'ちいかわ 北海道 ぬいぐるみ キーチェーン', price: 1320, prefecture: '北海道', category: 'ぬいぐるみ', description: '北海道限定 ご当地ちいかわ' },

    // 岩手
    { name: 'ちいかわ ハチワレ わんこそば ソックス', price: 528, prefecture: '岩手', category: 'ソックス', description: '東北限定の柿の種 いか焼き醤油マヨネーズ味' },
    { name: 'ちいかわ ハチワレ うさぎ わんこそば ダイカットキーホルダー', price: 450, prefecture: '岩手', category: 'キーホルダー', description: '岩手限定 ご当地ちいかわ ハチワレ うさぎ' },

    // 宮城
    { name: 'ちいかわ こけし キーホルダー', price: 440, prefecture: '宮城', category: 'キーホルダー', description: '宮城限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ 伊達政宗 キーホルダー', price: 440, prefecture: '宮城', category: 'キーホルダー', description: '宮城限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ 笹かま キーホルダー', price: 440, prefecture: '宮城', category: 'キーホルダー', description: '宮城限定 ご当地ちいかわ ハチワレ うさぎ' },
    { name: 'ちいかわ ハチワレ 笹かま ソックス', price: 528, prefecture: '宮城', category: 'ソックス', description: '宮城限定 ご当地ちいかわ ハチワレ' },
    { name: 'ちいかわ ハチワレ こけし キャラット ソックス', price: 528, prefecture: '宮城', category: 'ソックス', description: '宮城限定 ご当地ちいかわ ハチワレ' },
    { name: 'ちいかわ 伊達正宗 キャラット ソックス', price: 528, prefecture: '宮城', category: 'ソックス', description: '宮城限定 ご当地ちいかわ' },

    // 東京
    { name: 'ちいかわ 東京タワー キーホルダー', price: 500, prefecture: '東京', category: 'キーホルダー', description: '東京限定 ちいかわグッズ' },
    { name: 'ちいかわ スカイツリー ぬいぐるみ', price: 1200, prefecture: '東京', category: 'ぬいぐるみ', description: '東京限定 ちいかわスカイツリーぬいぐるみ' },
    { name: 'ちいかわ 東京 ソックス', price: 550, prefecture: '東京', category: 'ソックス', description: '東京限定 ちいかわソックス' },

    // 神奈川
    { name: 'ちいかわ 横浜 キーホルダー', price: 450, prefecture: '神奈川', category: 'キーホルダー', description: '神奈川限定 ちいかわ横浜グッズ' },
    { name: 'ちいかわ 江ノ島 ぬいぐるみ', price: 1100, prefecture: '神奈川', category: 'ぬいぐるみ', description: '神奈川限定 ちいかわ江ノ島ぬいぐるみ' },

    // 愛知
    { name: 'ちいかわ 名古屋城 キーホルダー', price: 480, prefecture: '愛知', category: 'キーホルダー', description: '愛知限定 ちいかわ名古屋城グッズ' },
    { name: 'ちいかわ 味噌カツ ソックス', price: 520, prefecture: '愛知', category: 'ソックス', description: '愛知限定 ちいかわ味噌カツソックス' },

    // 大阪
    { name: 'ちいかわ 大阪城 キーホルダー', price: 460, prefecture: '大阪', category: 'キーホルダー', description: '大阪限定 ちいかわ大阪城グッズ' },
    { name: 'ちいかわ たこ焼き ぬいぐるみ', price: 1300, prefecture: '大阪', category: 'ぬいぐるみ', description: '大阪限定 ちいかわたこ焼きぬいぐるみ' },
    { name: 'ちいかわ 大阪 ソックス', price: 540, prefecture: '大阪', category: 'ソックス', description: '大阪限定 ちいかわソックス' },

    // 京都
    { name: 'ちいかわ 金閣寺 キーホルダー', price: 490, prefecture: '京都', category: 'キーホルダー', description: '京都限定 ちいかわ金閣寺グッズ' },
    { name: 'ちいかわ 京都 ぬいぐるみ', price: 1250, prefecture: '京都', category: 'ぬいぐるみ', description: '京都限定 ちいかわぬいぐるみ' },

    // 広島
    { name: 'ちいかわ 原爆ドーム キーホルダー', price: 470, prefecture: '広島', category: 'キーホルダー', description: '広島限定 ちいかわ原爆ドームグッズ' },
    { name: 'ちいかわ もみじ饅頭 ソックス', price: 510, prefecture: '広島', category: 'ソックス', description: '広島限定 ちいかわもみじ饅頭ソックス' },

    // 福岡
    { name: 'ちいかわ 博多 キーホルダー', price: 480, prefecture: '福岡', category: 'キーホルダー', description: '福岡限定 ちいかわ博多グッズ' },
    { name: 'ちいかわ 明太子 ぬいぐるみ', price: 1350, prefecture: '福岡', category: 'ぬいぐるみ', description: '福岡限定 ちいかわ明太子ぬいぐるみ' },

    // 沖縄
    { name: 'ちいかわ 首里城 キーホルダー', price: 500, prefecture: '沖縄', category: 'キーホルダー', description: '沖縄限定 ちいかわ首里城グッズ' },
    { name: 'ちいかわ シーサー ぬいぐるみ', price: 1400, prefecture: '沖縄', category: 'ぬいぐるみ', description: '沖縄限定 ちいかわシーサーぬいぐるみ' },
    { name: 'ちいかわ 沖縄 ソックス', price: 560, prefecture: '沖縄', category: 'ソックス', description: '沖縄限定 ちいかわソックス' },

    // 文房具・その他
    { name: 'セリフ付箋 ちいかわ コミックシーン 自信を持て', price: 440, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' },
    { name: 'セリフ付箋 ちいかわ コミックシーン ありがとうございました', price: 440, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' },
    { name: 'ピースシール ちいかわ コミックシーン カメラ', price: 495, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' },
    { name: 'ピースシール ちいかわ コミックシーン 下克上オンライン', price: 495, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' },
    { name: 'クリアペンスタンド ちいかわ コミックシーン カニ', price: 1100, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' },
    { name: 'クリアペンスタンド ちいかわ コミックシーン どんぐりDJ', price: 1100, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' },
    { name: 'ペンケース ちいかわ コミックシーン コミックB', price: 1408, prefecture: '全国', category: '文房具', description: '「ちいかわ」トータルステーショナリー第10弾。' }
];

// データベースに商品データを投入
function seedGoods() {
    console.log('商品データを投入中...');
    
    // 既存の商品データを削除
    db.run('DELETE FROM goods', (err) => {
        if (err) {
            console.error('既存データの削除に失敗:', err);
            return;
        }
        
        console.log('既存の商品データを削除しました');
        
        // 商品データを挿入
        const stmt = db.prepare('INSERT INTO goods (name, price, prefecture, category, description) VALUES (?, ?, ?, ?, ?)');
        
        goodsData.forEach((good, index) => {
            stmt.run([good.name, good.price, good.prefecture, good.category, good.description], (err) => {
                if (err) {
                    console.error(`商品 ${index + 1} の挿入に失敗:`, err);
                } else {
                    console.log(`商品 ${index + 1} を挿入しました: ${good.name}`);
                }
            });
        });
        
        stmt.finalize((err) => {
            if (err) {
                console.error('ステートメントの終了に失敗:', err);
            } else {
                console.log('すべての商品データの投入が完了しました');
                console.log(`合計 ${goodsData.length} 件の商品を投入しました`);
            }
        });
    });
}

// データベースの統計情報を表示
function showStats() {
    db.get('SELECT COUNT(*) as count FROM goods', (err, row) => {
        if (err) {
            console.error('統計情報の取得に失敗:', err);
        } else {
            console.log(`データベース内の商品数: ${row.count} 件`);
        }
    });
    
    db.all('SELECT prefecture, COUNT(*) as count FROM goods GROUP BY prefecture ORDER BY count DESC', (err, rows) => {
        if (err) {
            console.error('都道府県別統計の取得に失敗:', err);
        } else {
            console.log('\n都道府県別商品数:');
            rows.forEach(row => {
                console.log(`  ${row.prefecture}: ${row.count} 件`);
            });
        }
    });
    
    db.all('SELECT category, COUNT(*) as count FROM goods WHERE category IS NOT NULL GROUP BY category ORDER BY count DESC', (err, rows) => {
        if (err) {
            console.error('カテゴリ別統計の取得に失敗:', err);
        } else {
            console.log('\nカテゴリ別商品数:');
            rows.forEach(row => {
                console.log(`  ${row.category}: ${row.count} 件`);
            });
        }
    });
}

// メイン実行
console.log('ちいかわグッズデータベースの初期化を開始します...');

db.serialize(() => {
    // テーブル作成
    db.run(`CREATE TABLE IF NOT EXISTS goods (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price INTEGER NOT NULL,
        prefecture TEXT NOT NULL,
        category TEXT,
        description TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('テーブル作成に失敗:', err);
            return;
        }
        console.log('goodsテーブルを作成しました');
        
        // 商品データを投入
        seedGoods();
        
        // 少し待ってから統計情報を表示
        setTimeout(() => {
            showStats();
            console.log('\nデータベースの初期化が完了しました！');
            db.close();
        }, 2000);
    });
});
