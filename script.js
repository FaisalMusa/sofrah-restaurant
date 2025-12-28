// 1. DATA: The "Backend" simulator
const menuItems = [
    { id: 1, name: "Wagyu Sliders", category: "Appetizers", price: 45, tags: "🌶️" },
    { id: 2, name: "Truffle Pasta", category: "Mains", price: 65, tags: "🌱" },
    { id: 3, name: "Gold Leaf Cake", category: "Desserts", price: 30, tags: "🥜" },
    { id: 4, name: "Smoked Old Fashioned", category: "Drinks", price: 22, tags: "" }
];

let cart = [];

// 2. CUSTOM CURSOR LOGIC
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// 3. RENDER MENU
function filterMenu(category) {
    const container = document.getElementById('menu-container');
    const filtered = category === 'all' ? menuItems : menuItems.filter(i => i.category === category);
    
    container.innerHTML = filtered.map(item => `
        <div class="menu-card" data-aos="fade-up">
            <span>${item.tags}</span>
            <h3>${item.name}</h3>
            <p>$${item.price}</p>
            <button onclick="addToCart(${item.id})" style="margin-top:10px; padding:5px 15px; background:var(--accent); border:none; border-radius:5px;">Add to Cart</button>
        </div>
    `).join('');
}

// 4. CART LOGIC
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    cart.push(item);
    document.getElementById('cart-count').innerText = cart.length;
    renderCart();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = cart.map(item => `<div class="cart-item">${item.name} - $${item.price}</div>`).join('');
}

// Initialize
window.onload = () => {
    filterMenu('all');
    AOS.init();
};