// Menu Data
const menuItems = [
    { id: 1, name: "Classic Espresso", category: "espresso", price: 450, emoji: "☕", desc: "Strong, rich shot of freshly roasted Arabica beans." },
    { id: 2, name: "Caramel Macchiato", category: "espresso", price: 650, emoji: "🍮", desc: "Velvety steamed milk, espresso, and caramel drizzle." },
    { id: 3, name: "Cappuccino", category: "espresso", price: 550, emoji: "🥛", desc: "Equal parts espresso, steamed milk, and thick foam." },
    { id: 4, name: "Iced Latte", category: "cold", price: 600, emoji: "🧊", desc: "Chilled espresso poured over cold milk and ice." },
    { id: 5, name: "Cold Brew", category: "cold", price: 580, emoji: "🥤", desc: "Slow-steeped for 18 hours for a smooth, bold taste." },
    { id: 6, name: "Butter Croissant", category: "bakery", price: 420, emoji: "🥐", desc: "Flaky, golden, freshly baked French croissant." },
    { id: 7, name: "Chocolate Muffin", category: "bakery", price: 380, emoji: "🧁", desc: "Soft double chocolate chip muffin." },
    { id: 8, name: "Cinnamon Roll", category: "bakery", price: 480, emoji: "🍥", desc: "Warm swirled pastry topped with cream cheese glaze." }
];

let cart = [];

// Render Menu Items
function renderMenu(filter = 'all') {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';

    const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <div>
                <div class="menu-emoji">${item.emoji}</div>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </div>
            <div class="menu-bottom">
                <span class="price">Rs. ${item.price}</span>
                <button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter Menu Buttons
function filterMenu(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(category);
}

// Toast Helper
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 2500);
}

// Cart Functions
function addToCart(id) {
    const item = menuItems.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCart();
    showToast(`${item.name} added to cart!`);
}

function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    updateCart();
}

function updateCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartSubtotal = document.getElementById('cartSubtotal');

    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);

    cartCount.textContent = totalQty;
    cartSubtotal.textContent = `Rs. ${subtotal}`;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Aapka cart khali hai.</p>';
        return;
    }

    cartItemsDiv.innerHTML = '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                <small>Rs. ${item.price} x ${item.qty}</small>
            </div>
            <div class="qty-controls">
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        `;
        cartItemsDiv.appendChild(div);
    });
}

function checkout() {
    if (cart.length === 0) {
        showToast('Pehle kuch items cart mein add karein!');
        return;
    }
    cart = [];
    updateCart();
    toggleCart(false);
    showToast('Shukriya! Aapka order confirm ho gaya hai ☕');
}

// Cart Drawer Toggle
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');

function toggleCart(open) {
    cartDrawer.classList.toggle('open', open);
    cartOverlay.classList.toggle('hidden', !open);
}

document.getElementById('openCartBtn').addEventListener('click', () => toggleCart(true));
document.getElementById('closeCartBtn').addEventListener('click', () => toggleCart(false));
cartOverlay.addEventListener('click', () => toggleCart(false));

// Mobile Menu Toggle
document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('active');
});

// Table Reservation Form
document.getElementById('reserveForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const guests = document.getElementById('guests').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;

    const msgBox = document.getElementById('reserveMsg');
    msgBox.textContent = `Shukriya ${name}! Aapka table (${guests} logon ke liye) ${date} ko ${time} baje reserve ho gaya hai.`;
    msgBox.classList.remove('hidden');
    this.reset();
});

// Initial Load
renderMenu();