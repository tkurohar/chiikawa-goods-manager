// グローバル変数
let currentUser = null;
let goods = [];
let purchases = [];
let prefectures = [];
let categories = [];

// DOM要素
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const logoutBtn = document.getElementById('logoutBtn');
const userMenu = document.getElementById('userMenu');
const userName = document.getElementById('userName');
const authSection = document.getElementById('authSection');
const appSection = document.getElementById('appSection');
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const prefectureFilter = document.getElementById('prefectureFilter');
const categoryFilter = document.getElementById('categoryFilter');
const searchInput = document.getElementById('searchInput');
const goodsTab = document.getElementById('goodsTab');
const purchasesTab = document.getElementById('purchasesTab');
const goodsSection = document.getElementById('goodsSection');
const purchasesSection = document.getElementById('purchasesSection');
const goodsGrid = document.getElementById('goodsGrid');
const purchasesList = document.getElementById('purchasesList');
const addPurchaseBtn = document.getElementById('addPurchaseBtn');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const loading = document.getElementById('loading');
const notification = document.getElementById('notification');

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadInitialData();
});

// アプリ初期化
function initializeApp() {
    const token = localStorage.getItem('token');
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.exp * 1000 > Date.now()) {
                currentUser = { id: payload.id, username: payload.username };
                showApp();
            } else {
                localStorage.removeItem('token');
            }
        } catch (error) {
            localStorage.removeItem('token');
        }
    }
    
    if (!currentUser) {
        showAuth();
    }
}

// イベントリスナー設定
function setupEventListeners() {
    // 認証関連
    loginBtn.addEventListener('click', () => showAuth());
    registerBtn.addEventListener('click', () => showAuth());
    logoutBtn.addEventListener('click', logout);
    
    // タブ切り替え
    loginTab.addEventListener('click', () => switchAuthTab('login'));
    registerTab.addEventListener('click', () => switchAuthTab('register'));
    goodsTab.addEventListener('click', () => switchMainTab('goods'));
    purchasesTab.addEventListener('click', () => switchMainTab('purchases'));
    
    // フォーム送信
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    
    // フィルター
    prefectureFilter.addEventListener('change', filterGoods);
    categoryFilter.addEventListener('change', filterGoods);
    searchInput.addEventListener('input', filterGoods);
    
    // 購入管理
    addPurchaseBtn.addEventListener('click', showAddPurchaseModal);
    
    // モーダル
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('close')) {
            closeModal();
        }
    });
}

// 認証表示
function showAuth() {
    authSection.style.display = 'block';
    appSection.style.display = 'none';
    loginBtn.style.display = 'inline-flex';
    registerBtn.style.display = 'inline-flex';
    userMenu.style.display = 'none';
}

// アプリ表示
function showApp() {
    authSection.style.display = 'none';
    appSection.style.display = 'block';
    loginBtn.style.display = 'none';
    registerBtn.style.display = 'none';
    userMenu.style.display = 'flex';
    userName.textContent = currentUser.username;
    loadPurchases();
}

// 認証タブ切り替え
function switchAuthTab(tab) {
    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
}

// メインタブ切り替え
function switchMainTab(tab) {
    if (tab === 'goods') {
        goodsTab.classList.add('active');
        purchasesTab.classList.remove('active');
        goodsSection.style.display = 'block';
        purchasesSection.style.display = 'none';
    } else {
        purchasesTab.classList.add('active');
        goodsTab.classList.remove('active');
        goodsSection.style.display = 'none';
        purchasesSection.style.display = 'block';
        loadPurchases();
    }
}

// ログイン処理
async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        showLoading();
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            currentUser = data.user;
            showNotification('ログインに成功しました', 'success');
            showApp();
        } else {
            showNotification(data.error, 'error');
        }
    } catch (error) {
        showNotification('ログインに失敗しました', 'error');
    } finally {
        hideLoading();
    }
}

// 登録処理
async function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        showLoading();
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            currentUser = data.user;
            showNotification('登録が完了しました', 'success');
            showApp();
        } else {
            showNotification(data.error, 'error');
        }
    } catch (error) {
        showNotification('登録に失敗しました', 'error');
    } finally {
        hideLoading();
    }
}

// ログアウト処理
function logout() {
    localStorage.removeItem('token');
    currentUser = null;
    showAuth();
    showNotification('ログアウトしました', 'info');
}

// 初期データ読み込み
async function loadInitialData() {
    try {
        await Promise.all([
            loadGoods(),
            loadPrefectures(),
            loadCategories()
        ]);
    } catch (error) {
        console.error('初期データの読み込みに失敗しました:', error);
    }
}

// 商品データ読み込み
async function loadGoods() {
    try {
        const response = await fetch('/api/goods');
        goods = await response.json();
        renderGoods();
    } catch (error) {
        console.error('商品データの読み込みに失敗しました:', error);
    }
}

// 都道府県データ読み込み
async function loadPrefectures() {
    try {
        const response = await fetch('/api/prefectures');
        prefectures = await response.json();
        populatePrefectureFilter();
    } catch (error) {
        console.error('都道府県データの読み込みに失敗しました:', error);
    }
}

// カテゴリデータ読み込み
async function loadCategories() {
    try {
        const response = await fetch('/api/categories');
        categories = await response.json();
        populateCategoryFilter();
    } catch (error) {
        console.error('カテゴリデータの読み込みに失敗しました:', error);
    }
}

// 購入データ読み込み
async function loadPurchases() {
    if (!currentUser) return;
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/purchases', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        purchases = await response.json();
        renderPurchases();
    } catch (error) {
        console.error('購入データの読み込みに失敗しました:', error);
    }
}

// 都道府県フィルター設定
function populatePrefectureFilter() {
    prefectureFilter.innerHTML = '<option value="">すべて</option>';
    prefectures.forEach(prefecture => {
        const option = document.createElement('option');
        option.value = prefecture;
        option.textContent = prefecture;
        prefectureFilter.appendChild(option);
    });
}

// カテゴリフィルター設定
function populateCategoryFilter() {
    categoryFilter.innerHTML = '<option value="">すべて</option>';
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// 商品フィルタリング
function filterGoods() {
    const prefecture = prefectureFilter.value;
    const category = categoryFilter.value;
    const search = searchInput.value.toLowerCase();
    
    let filteredGoods = goods;
    
    if (prefecture) {
        filteredGoods = filteredGoods.filter(good => good.prefecture === prefecture);
    }
    
    if (category) {
        filteredGoods = filteredGoods.filter(good => good.category === category);
    }
    
    if (search) {
        filteredGoods = filteredGoods.filter(good => 
            good.name.toLowerCase().includes(search) ||
            good.description.toLowerCase().includes(search)
        );
    }
    
    renderGoods(filteredGoods);
}

// 商品レンダリング
function renderGoods(goodsToRender = goods) {
    goodsGrid.innerHTML = '';
    
    goodsToRender.forEach(good => {
        const card = document.createElement('div');
        card.className = 'goods-card';
        card.innerHTML = `
            <div class="goods-image">
                <i class="fas fa-heart"></i>
            </div>
            <div class="goods-info">
                <h3 class="goods-name">${good.name}</h3>
                <div class="goods-price">¥${good.price.toLocaleString()}</div>
                <div class="goods-prefecture">${good.prefecture}</div>
                <p class="goods-description">${good.description || ''}</p>
                <div class="goods-actions">
                    <button class="btn btn-primary" onclick="addToPurchases(${good.id})">
                        <i class="fas fa-plus"></i> 追加
                    </button>
                </div>
            </div>
        `;
        goodsGrid.appendChild(card);
    });
}

// 購入アイテム追加
async function addToPurchases(goodsId) {
    if (!currentUser) {
        showNotification('ログインが必要です', 'error');
        return;
    }
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/purchases', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ goods_id: goodsId })
        });
        
        if (response.ok) {
            showNotification('購入リストに追加しました', 'success');
            loadPurchases();
        } else {
            const data = await response.json();
            showNotification(data.error, 'error');
        }
    } catch (error) {
        showNotification('追加に失敗しました', 'error');
    }
}

// 購入管理レンダリング
function renderPurchases() {
    purchasesList.innerHTML = '';
    
    if (purchases.length === 0) {
        purchasesList.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">購入アイテムがありません</p>';
        return;
    }
    
    purchases.forEach(purchase => {
        const item = document.createElement('div');
        item.className = 'purchase-item';
        item.innerHTML = `
            <div class="purchase-info">
                <h3 class="purchase-name">${purchase.name}</h3>
                <div class="purchase-details">
                    <span class="purchase-prefecture">${purchase.prefecture}</span>
                    <span>¥${purchase.price.toLocaleString()}</span>
                    <span>数量: ${purchase.quantity}</span>
                    <span class="purchase-status status-${purchase.status}">${getStatusText(purchase.status)}</span>
                </div>
                ${purchase.notes ? `<p style="color: #666; font-size: 0.9rem; margin-top: 0.5rem;">${purchase.notes}</p>` : ''}
            </div>
            <div class="purchase-actions">
                <button class="btn btn-warning" onclick="editPurchase(${purchase.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger" onclick="deletePurchase(${purchase.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        purchasesList.appendChild(item);
    });
}

// ステータステキスト取得
function getStatusText(status) {
    const statusMap = {
        'wishlist': 'ほしい物リスト',
        'purchased': '購入済み',
        'cancelled': 'キャンセル'
    };
    return statusMap[status] || status;
}

// 購入アイテム編集
function editPurchase(purchaseId) {
    const purchase = purchases.find(p => p.id === purchaseId);
    if (!purchase) return;
    
    modalBody.innerHTML = `
        <h2>購入アイテム編集</h2>
        <form id="editPurchaseForm">
            <div class="form-group">
                <label>商品名</label>
                <input type="text" value="${purchase.name}" readonly>
            </div>
            <div class="form-group">
                <label for="editQuantity">数量</label>
                <input type="number" id="editQuantity" value="${purchase.quantity}" min="1">
            </div>
            <div class="form-group">
                <label for="editStatus">ステータス</label>
                <select id="editStatus">
                    <option value="wishlist" ${purchase.status === 'wishlist' ? 'selected' : ''}>ほしい物リスト</option>
                    <option value="purchased" ${purchase.status === 'purchased' ? 'selected' : ''}>購入済み</option>
                    <option value="cancelled" ${purchase.status === 'cancelled' ? 'selected' : ''}>キャンセル</option>
                </select>
            </div>
            <div class="form-group">
                <label for="editNotes">メモ</label>
                <textarea id="editNotes" rows="3">${purchase.notes || ''}</textarea>
            </div>
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button type="submit" class="btn btn-primary">更新</button>
                <button type="button" class="btn btn-outline" onclick="closeModal()">キャンセル</button>
            </div>
        </form>
    `;
    
    document.getElementById('editPurchaseForm').addEventListener('submit', (e) => {
        e.preventDefault();
        updatePurchase(purchaseId);
    });
    
    showModal();
}

// 購入アイテム更新
async function updatePurchase(purchaseId) {
    const quantity = parseInt(document.getElementById('editQuantity').value);
    const status = document.getElementById('editStatus').value;
    const notes = document.getElementById('editNotes').value;
    const purchased_at = status === 'purchased' ? new Date().toISOString() : null;
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/api/purchases/${purchaseId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ quantity, status, notes, purchased_at })
        });
        
        if (response.ok) {
            showNotification('購入アイテムを更新しました', 'success');
            closeModal();
            loadPurchases();
        } else {
            const data = await response.json();
            showNotification(data.error, 'error');
        }
    } catch (error) {
        showNotification('更新に失敗しました', 'error');
    }
}

// 購入アイテム削除
async function deletePurchase(purchaseId) {
    if (!confirm('このアイテムを削除しますか？')) return;
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/api/purchases/${purchaseId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (response.ok) {
            showNotification('購入アイテムを削除しました', 'success');
            loadPurchases();
        } else {
            const data = await response.json();
            showNotification(data.error, 'error');
        }
    } catch (error) {
        showNotification('削除に失敗しました', 'error');
    }
}

// 購入追加モーダル表示
function showAddPurchaseModal() {
    modalBody.innerHTML = `
        <h2>商品を追加</h2>
        <div class="form-group">
            <label for="addGoodsSelect">商品を選択</label>
            <select id="addGoodsSelect">
                <option value="">商品を選択してください</option>
                ${goods.map(good => 
                    `<option value="${good.id}">${good.name} (${good.prefecture}) - ¥${good.price.toLocaleString()}</option>`
                ).join('')}
            </select>
        </div>
        <div class="form-group">
            <label for="addQuantity">数量</label>
            <input type="number" id="addQuantity" value="1" min="1">
        </div>
        <div class="form-group">
            <label for="addNotes">メモ</label>
            <textarea id="addNotes" rows="3" placeholder="メモを入力（任意）"></textarea>
        </div>
        <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
            <button type="button" class="btn btn-primary" onclick="addSelectedPurchase()">追加</button>
            <button type="button" class="btn btn-outline" onclick="closeModal()">キャンセル</button>
        </div>
    `;
    showModal();
}

// 選択した商品を購入リストに追加
async function addSelectedPurchase() {
    const goodsId = document.getElementById('addGoodsSelect').value;
    const quantity = parseInt(document.getElementById('addQuantity').value);
    const notes = document.getElementById('addNotes').value;
    
    if (!goodsId) {
        showNotification('商品を選択してください', 'error');
        return;
    }
    
    try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/purchases', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ goods_id: goodsId, quantity, notes })
        });
        
        if (response.ok) {
            showNotification('購入リストに追加しました', 'success');
            closeModal();
            loadPurchases();
        } else {
            const data = await response.json();
            showNotification(data.error, 'error');
        }
    } catch (error) {
        showNotification('追加に失敗しました', 'error');
    }
}

// モーダル表示
function showModal() {
    modal.style.display = 'block';
}

// モーダル非表示
function closeModal() {
    modal.style.display = 'none';
}

// ローディング表示
function showLoading() {
    loading.style.display = 'flex';
}

// ローディング非表示
function hideLoading() {
    loading.style.display = 'none';
}

// 通知表示
function showNotification(message, type = 'info') {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}
