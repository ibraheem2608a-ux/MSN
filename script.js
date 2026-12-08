// Luxury Products Database
const products = [
    {
        id: 1,
        name: "Aurelia Sovereign Chronograph",
        category: "watches",
        price: 18500,
        rating: "4.9 (128 Reviews)",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
        description: "Scratch-resistant sapphire crystal glass aur surgical-grade 316L stainless steel case ke sath tayyar karda luxury automatic ghari.",
        specs: ["Japanese Miyota Automatic Movement", "50m Water Resistance", "2-Year International Warranty", "Signature Matte Gift Box Included"]
    },
    {
        id: 2,
        name: "Milanese Full-Grain Weekender",
        category: "leather",
        price: 14200,
        rating: "4.8 (94 Reviews)",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
        description: "Khaalis full-grain cowhide leather se haath se bana hua travel aur office bag, jis mein padded laptop compartment bhi mojood hai.",
        specs: ["100% Genuine Full-Grain Leather", "Solid Brass Hardware & YKK Zippers", "Fits up to 16-inch MacBook/Laptop", "Detachable Shoulder Strap"]
    },
    {
        id: 3,
        name: "Noir Oud & Amber Extrait",
        category: "fragrance",
        price: 7800,
        rating: "5.0 (210 Reviews)",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
        description: "Cambodian Oud, warm amber, aur saffron ke notes par mushtamil ek shandar perfume jo 12 ghante se zyada der tak mehakta rehta hai.",
        specs: ["100ml Extrait de Parfum (30% Oil Concentration)", "12+ Hours Longevity", "Notes: Aged Oud, Saffron, Smoked Amber", "Heavy Crystal Bottle"]
    },
    {
        id: 4,
        name: "Obsidian Classic Dress Watch",
        category: "watches",
        price: 12900,
        rating: "4.7 (76 Reviews)",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
        description: "Ultra-thin minimalist dial aur genuine Italian alligator-embossed leather strap ke sath formal meetings ke liye behtareen intekhab.",
        specs: ["7mm Ultra-Slim Gold-Plated Case", "Italian Calfskin Leather Strap", "Sapphire Coated Mineral Glass", "2-Year Warranty"]
    },
    {
        id: 5,
        name: "Artisan Bi-Fold Leather Wallet",
        category: "leather",
        price: 4500,
        rating: "4.9 (152 Reviews)",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
        description: "RFID protection ke sath sleek leather wallet jo aap ke cards aur cash ko mehfooz aur munazzam rakhta hai.",
        specs: ["RFID Blocking Security Layer", "8 Card Slots + 2 Cash Compartments", "Hand-Stitched Waxed Thread", "Gift Box Packaging"]
    },
    {
        id: 6,
        name: "Velvet Rose & Sandalwood",
        category: "fragrance",
        price: 6900,
        rating: "4.8 (88 Reviews)",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
        description: "Damask rose aur Mysore sandalwood ka dilkash imtizaj jo har khaas taqreeb mein aap ki shakhsiyat ko numayan karta hai.",
        specs: ["100ml Eau de Parfum Intense", "Unisex Luxury Scent", "Notes: Damask Rose, Sandalwood, Musk", "Complimentary 5ml Travel Atomizer"]
    }
];

let cart = [];
let activeCategory = 'all';
let detailQty = 1;
let previousPage = 'home';

let ordersDB = {
    "AUR-90421": {
        customer: "Hamza Tariq",
        items: "Aurelia Sovereign Chronograph (x1)",
        total: "Rs. 18,500",
        status: "Out for Delivery — Rider aap ke shehar mein parcel deliver karne ke liye nikal chuka hai."
    }
};

// 1. Navigation Pages Switch Karne ka Function
function navigate(pageId, btnElement = null) {
    if (pageId !== 'product-detail') {
        previousPage = pageId;
    }

    document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${pageId}`).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    if (btnElement) {
        btnElement.classList.add('active');
    } else {
        const match = Array.from(document.querySelectorAll('.nav-item')).find(b => b.getAttribute('onclick').includes(`'${pageId}'`));
        if (match) match.classList.add('active');
    }

    document.getElementById('navMenu').classList.remove('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
    navigate(previousPage);
}

function toggleMobileMenu() {
    document.getElementById('navMenu').classList.toggle('show');
}

// 2. Product Card Template
function createProductCard(product) {
    return `
        <div class="product-card" onclick="openProductPage(${product.id})">
            <div class="card-img-wrap">
                <img src="${product.image}" alt="${product.name}">
                <span class="quick-view-badge"><i class="fas fa-arrow-up-right-from-square"></i> View Product</span>
            </div>
            <div class="card-body">
                <div>
                    <span class="card-cat">${product.category}</span>
                    <h3 class="card-title">${product.name}</h3>
                </div>
                <div class="card-footer-row">
                    <span class="card-price">Rs. ${product.price.toLocaleString()}</span>
                    <button class="mini-add-btn" onclick="event.stopPropagation(); addToCart(${product.id}, 1)">
                        + Add
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Home aur Shop Grids Load Karein
document.getElementById('homeGrid').innerHTML = products.slice(0, 4).map(createProductCard).join('');

function renderShop() {
    const query = document.getElementById('shopSearch').value.toLowerCase();
    const filtered = products.filter(p => {
        const matchCat = activeCategory === 'all' || p.category === activeCategory;
        const matchText = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
        return matchCat && matchText;
    });

    document.getElementById('shopGrid').innerHTML = filtered.length
        ? filtered.map(createProductCard).join('')
        : "<p>Koi product nahi mili.</p>";
}
renderShop();

function setCategory(cat, pillBtn) {
    activeCategory = cat;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pillBtn.classList.add('active');
    renderShop();
}

function openCollection(cat) {
    navigate('shop');
    const targetPill = Array.from(document.querySelectorAll('.pill')).find(p => p.getAttribute('onclick').includes(`'${cat}'`));
    if (targetPill) setCategory(cat, targetPill);
}

// 3. Product Card Click -> FULL PRODUCT DETAIL PAGE OPEN HOGA
function openProductPage(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    detailQty = 1;

    // Breadcrumb text update karein
    document.getElementById('breadcrumbText').innerText = `Shop / ${p.category} / ${p.name}`;

    // Full Product Detail Layout Render Karein
    document.getElementById('fullProductContainer').innerHTML = `
        <div class="full-product-layout">
            <div class="full-product-img-box">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="full-product-info">
                <span class="sub-label">${p.category.toUpperCase()} COLLECTION</span>
                <h1>${p.name}</h1>
                <div class="detail-rating"><i class="fas fa-star"></i> ${p.rating}</div>
                <div class="detail-price">Rs. ${p.price.toLocaleString()}</div>
                <p class="detail-desc">${p.description}</p>
                
                <ul class="specs-list">
                    ${p.specs.map(s => `<li><i class="fas fa-check"></i> ${s}</li>`).join('')}
                </ul>

                <div class="detail-actions">
                    <div class="qty-box">
                        <button onclick="updateDetailQty(-1)">-</button>
                        <span id="detailQtyVal">1</span>
                        <button onclick="updateDetailQty(1)">+</button>
                    </div>
                    <button class="btn-gold" style="flex-grow:1;" onclick="addToCart(${p.id}, detailQty)">
                        <i class="fas fa-shopping-bag"></i> Add to Shopping Bag
                    </button>
                </div>
            </div>
        </div>
    `;

    // Related Products load karein
    const related = products.filter(item => item.id !== id).slice(0, 3);
    document.getElementById('relatedProductsGrid').innerHTML = related.map(createProductCard).join('');

    // Full Page par switch karein
    navigate('product-detail');
}

function updateDetailQty(change) {
    detailQty = Math.max(1, detailQty + change);
    document.getElementById('detailQtyVal').innerText = detailQty;
}

// 4. Shopping Cart Logic
function addToCart(id, quantity = 1) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += quantity;
    else cart.push({ ...product, qty: quantity });

    updateCartUI();
    openCart();
}

function updateCartUI() {
    const body = document.getElementById('cartBody');
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartBadge').innerText = totalCount;

    if (cart.length === 0) {
        body.innerHTML = "<p style='text-align:center; color:#71717a; margin-top:40px;'>Aapka shopping bag khali hai.</p>";
        document.getElementById('shippingVal').innerText = "Rs. 0";
        document.getElementById('totalVal').innerText = "Rs. 0";
        return;
    }

    body.innerHTML = cart.map(item => `
        <div class="cart-row">
            <img src="${item.image}">
            <div style="flex-grow:1;">
                <h4 style="font-size:14px;">${item.name}</h4>
                <p style="font-size:13px; color:#71717a;">Rs. ${item.price.toLocaleString()} &times; ${item.qty}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:#ef4444; cursor:pointer;">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipping = subtotal >= 10000 ? 0 : 300;
    document.getElementById('shippingVal').innerText = shipping === 0 ? "FREE" : `Rs. ${shipping}`;
    document.getElementById('totalVal').innerText = `Rs. ${(subtotal + shipping).toLocaleString()}`;
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function openCart() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartBackdrop').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartBackdrop').style.display = 'none';
}

// 5. Checkout & Order Tracking
function openCheckout() {
    if (!cart.length) return alert("Pehle shopping bag mein koi product shamil karein!");
    closeCart();
    document.getElementById('checkoutModal').style.display = 'flex';
}

function closeCheckout(e = null) {
    if (!e || e.target.id === 'checkoutModal') {
        document.getElementById('checkoutModal').style.display = 'none';
    }
}

function confirmOrder(e) {
    e.preventDefault();
    const name = document.getElementById('custName').value;
    const total = document.getElementById('totalVal').innerText;
    const itemsSummary = cart.map(i => `${i.name} (x${i.qty})`).join(', ');
    const trackingId = "AUR-" + Math.floor(10000 + Math.random() * 90000);

    ordersDB[trackingId] = {
        customer: name,
        items: itemsSummary,
        total: total,
        status: "Order Confirmed — Luxury gift box packing jari hai."
    };

    alert(`Shukriya ${name}! Aapka order confirm ho gaya hai.\nAapki Tracking ID: ${trackingId}\nAap 'Track Order' page par ja kar status check kar sakte hain.`);

    cart = [];
    updateCartUI();
    closeCheckout();
    e.target.reset();
}

function checkOrderStatus() {
    const id = document.getElementById('trackInput').value.trim().toUpperCase();
    const box = document.getElementById('trackOutput');
    box.style.display = 'block';

    if (ordersDB[id]) {
        const o = ordersDB[id];
        box.innerHTML = `
            <h4>Tracking ID: ${id}</h4>
            <p style="margin-top:6px;"><strong>Customer:</strong> ${o.customer}</p>
            <p><strong>Items:</strong> ${o.items}</p>
            <p><strong>Total Bill:</strong> ${o.total}</p>
            <p style="margin-top:10px; color:#15803d;"><strong>Status:</strong> ${o.status}</p>
        `;
    } else {
        box.innerHTML = `<p style="color:#dc2626;">Is Tracking ID (${id || 'Empty'}) ka koi record nahi mila.</p>`;
    }
}

// 6. Help Accordion & Support Form
function toggleAcc(btn) {
    btn.parentElement.classList.toggle('open');
}

function sendSupportMsg(e) {
    e.preventDefault();
    alert("Aapka paigham hamari Concierge team ko mil gaya hai. Hum jald rabta karenge!");
    e.target.reset();
}