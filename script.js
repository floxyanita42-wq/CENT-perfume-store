// ===== PRODUCT DATA =====
// Add new products here — just one line each, no HTML needed.
// Every new entry must go between the [ and the ] below, each ending with a comma.
const products = [
    { name: "Royal Oud", price: 35000, image: "images/perfume1.jpg", category: "mens" },
    { name: "Black Amber", price: 30000, image: "images/perfume2.jpg", category: "mens" },
    { name: "Midnight Steel", price: 32000, image: "images/perfume3.jpg", category: "mens" },
    { name: "Leather & Spice", price: 28000, image: "images/perfume4.jpg", category: "mens" },
    { name: "Tobacco Vanille", price: 45000, image: "images/perfume5.jpg", category: "mens" },
    { name: "Sandalwood Noir", price: 33000, image: "images/perfume6.jpg", category: "mens" },
    { name: "Gentleman's Choice", price: 29000, image: "images/perfume7.jpg", category: "mens" },
    { name: "Iron Cedar", price: 31000, image: "images/perfume8.jpg", category: "mens" },
    { name: "Storm Chaser", price: 27000, image: "images/perfume9.jpg", category: "mens" },
    { name: "Whiskey Wood", price: 36000, image: "images/perfume10.jpg", category: "mens" },
    { name: "Urban Musk", price: 26000, image: "images/perfume11.jpg", category: "mens" },
    { name: "Executive Reserve", price: 40000, image: "images/perfume12.jpg", category: "mens" },
    { name: "Dark Horizon", price: 34000, image: "images/perfume13.jpg", category: "mens" },
    { name: "Rebel Spirit", price: 25000, image: "images/perfume14.jpg", category: "mens" },
    { name: "Titan", price: 38000, image: "images/perfume15.jpg", category: "mens" },
    { name: "Copper & Rye", price: 30000, image: "images/perfume16.jpg", category: "mens" },
    { name: "Northbound", price: 29500, image: "images/perfume17.jpg", category: "mens" },
    { name: "Charcoal Bloom", price: 32500, image: "images/perfume18.jpg", category: "mens" },
    { name: "Midnight Voyage", price: 37000, image: "images/perfume19.jpg", category: "mens" },
    { name: "Steel Grey", price: 28500, image: "images/perfume20.jpg", category: "mens" },
    { name: "Vintage Oak", price: 33500, image: "images/perfume21.jpg", category: "mens" },
    { name: "Onyx", price: 31500, image: "images/perfume22.jpg", category: "mens" },
    { name: "The Captain", price: 26500, image: "images/perfume23.jpg", category: "mens" },
    { name: "Renegade", price: 29800, image: "images/perfume24.jpg", category: "mens" },
    { name: "Frontier", price: 27500, image: "images/perfume25.jpg", category: "mens" },

    { name: "Golden Essence", price: 28000, image: "images/perfume26.jpg", category: "womens" },
    { name: "Rose Whisper", price: 27000, image: "images/perfume27.jpg", category: "womens" },
    { name: "Blush Petal", price: 25000, image: "images/perfume28.jpg", category: "womens" },
    { name: "Jasmine Veil", price: 30000, image: "images/perfume29.jpg", category: "womens" },
    { name: "Peach Silk", price: 26000, image: "images/perfume30.jpg", category: "womens" },
    { name: "Vanilla Bloom", price: 29000, image: "images/perfume31.jpg", category: "womens" },
    { name: "Sweet Orchid", price: 31000, image: "images/perfume32.jpg", category: "womens" },
    { name: "Cherry Blossom Dream", price: 27500, image: "images/perfume33.jpg", category: "womens" },
    { name: "Lily Grace", price: 28500, image: "images/perfume34.jpg", category: "womens" },
    { name: "Honey Amber", price: 32000, image: "images/perfume35.jpg", category: "womens" },
    { name: "Pink Freesia", price: 26500, image: "images/perfume36.jpg", category: "womens" },
    { name: "Coconut Mist", price: 24000, image: "images/perfume37.jpg", category: "womens" },
    { name: "Velvet Rose", price: 33000, image: "images/perfume38.jpg", category: "womens" },
    { name: "Sugar Blossom", price: 25500, image: "images/perfume39.jpg", category: "womens" },
    { name: "Whispering Iris", price: 29500, image: "images/perfume40.jpg", category: "womens" },
    { name: "Tropical Mango", price: 24500, image: "images/perfume41.jpg", category: "womens" },
    { name: "Enchanted Garden", price: 31500, image: "images/perfume42.jpg", category: "womens" },
    { name: "Ivory Petal", price: 27800, image: "images/perfume43.jpg", category: "womens" },
    { name: "Berry Charm", price: 26800, image: "images/perfume44.jpg", category: "womens" },
    { name: "Moonlit Lotus", price: 34000, image: "images/perfume45.jpg", category: "womens" },
    { name: "Sunset Bloom", price: 28800, image: "images/perfume46.jpg", category: "womens" },
    { name: "Wildflower Dew", price: 25800, image: "images/perfume47.jpg", category: "womens" },
    { name: "Angel Whisper", price: 30500, image: "images/perfume48.jpg", category: "womens" },
    { name: "Pearl Musk", price: 29200, image: "images/perfume49.jpg", category: "womens" },
    { name: "Rosewater Dream", price: 27200, image: "images/perfume50.jpg", category: "womens" },

    { name: "Midnight Bloom", price: 42000, image: "images/perfume51.jpg", category: "luxury" },
    { name: "Royal Gold", price: 55000, image: "images/perfume52.jpg", category: "luxury" },
    { name: "Diamond Mist", price: 60000, image: "images/perfume53.jpg", category: "luxury" },
    { name: "Imperial Oud", price: 65000, image: "images/perfume54.jpg", category: "luxury" },
    { name: "Platinum Reserve", price: 58000, image: "images/perfume55.jpg", category: "luxury" },
    { name: "Velvet Crown", price: 52000, image: "images/perfume56.jpg", category: "luxury" },
    { name: "Noble Amber", price: 50000, image: "images/perfume57.jpg", category: "luxury" },
    { name: "Emperor's Choice", price: 70000, image: "images/perfume58.jpg", category: "luxury" },
    { name: "Silk Aristocrat", price: 48000, image: "images/perfume59.jpg", category: "luxury" },
    { name: "Grand Reserve", price: 62000, image: "images/perfume60.jpg", category: "luxury" },
    { name: "Opulence", price: 57000, image: "images/perfume61.jpg", category: "luxury" },
    { name: "Majestic Oud", price: 68000, image: "images/perfume62.jpg", category: "luxury" },
    { name: "Regal Musk", price: 54000, image: "images/perfume63.jpg", category: "luxury" },
    { name: "Golden Throne", price: 66000, image: "images/perfume64.jpg", category: "luxury" },
    { name: "Sovereign", price: 63000, image: "images/perfume65.jpg", category: "luxury" },
    { name: "Crystal Elegance", price: 51000, image: "images/perfume66.jpg", category: "luxury" },
    { name: "Prestige Noir", price: 59000, image: "images/perfume67.jpg", category: "luxury" },
    { name: "Ivory Palace", price: 53000, image: "images/perfume68.jpg", category: "luxury" },
    { name: "Diamond Veil", price: 61000, image: "images/perfume69.jpg", category: "luxury" },
    { name: "Elite Reserve", price: 64000, image: "images/perfume70.jpg", category: "luxury" },
    { name: "Ambassador", price: 56000, image: "images/perfume71.jpg", category: "luxury" },
    { name: "Heritage Gold", price: 49000, image: "images/perfume72.jpg", category: "luxury" },
    { name: "The Sovereign Rose", price: 67000, image: "images/perfume73.jpg", category: "luxury" },
    { name: "Empire Oud", price: 69000, image: "images/perfume74.jpg", category: "luxury" },
    { name: "Crown Jewel", price: 72000, image: "images/perfume75.jpg", category: "luxury" },

    { name: "Customer Favorite No.1", price: 35000, image: "images/perfume76.jpg", category: "bestsellers" },
    { name: "Bestseller Rose", price: 28000, image: "images/perfume77.jpg", category: "bestsellers" },
    { name: "Top Pick Luxury", price: 42000, image: "images/perfume78.jpg", category: "bestsellers" },
    { name: "Classic Amber", price: 30000, image: "images/perfume79.jpg", category: "bestsellers" },
    { name: "Fan Favorite Bloom", price: 27000, image: "images/perfume80.jpg", category: "bestsellers" },
    { name: "Signature Oud", price: 45000, image: "images/perfume81.jpg", category: "bestsellers" },
    { name: "Popular Petal", price: 26000, image: "images/perfume82.jpg", category: "bestsellers" },
    { name: "Best Value Musk", price: 24000, image: "images/perfume83.jpg", category: "bestsellers" },
    { name: "Editor's Pick", price: 39000, image: "images/perfume84.jpg", category: "bestsellers" },
    { name: "Community Choice", price: 31000, image: "images/perfume85.jpg", category: "bestsellers" },
    { name: "Loyal Favorite", price: 29000, image: "images/perfume86.jpg", category: "bestsellers" },
    { name: "Trending Now", price: 33000, image: "images/perfume87.jpg", category: "bestsellers" },
    { name: "Highly Rated Oud", price: 48000, image: "images/perfume88.jpg", category: "bestsellers" },
    { name: "Repeat Buyer's Pick", price: 27500, image: "images/perfume89.jpg", category: "bestsellers" },
    { name: "Always Sold Out", price: 36000, image: "images/perfume90.jpg", category: "bestsellers" },
    { name: "Five Star Musk", price: 32000, image: "images/perfume91.jpg", category: "bestsellers" },
    { name: "Top Rated Luxury", price: 52000, image: "images/perfume92.jpg", category: "bestsellers" },
    { name: "Everyday Favorite", price: 25000, image: "images/perfume93.jpg", category: "bestsellers" },
    { name: "Most Wished For", price: 34000, image: "images/perfume94.jpg", category: "bestsellers" },
    { name: "Return Customer Pick", price: 30500, image: "images/perfume95.jpg", category: "bestsellers" },
    { name: "Award Winner", price: 55000, image: "images/perfume96.jpg", category: "bestsellers" },
    { name: "Number One Choice", price: 37000, image: "images/perfume97.jpg", category: "bestsellers" },
    { name: "Certified Bestseller", price: 29500, image: "images/perfume98.jpg", category: "bestsellers" },
    { name: "People's Champion", price: 41000, image: "images/perfume99.jpg", category: "bestsellers" },
    { name: "Hall of Fame Musk", price: 33500, image: "images/perfume100.jpg", category: "bestsellers" }
];

// ===== CART LOGIC =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) {
        cartCountEl.textContent = cart.length;
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(name, price) {
    cart.push({ name, price });
    saveCart();
    alert(name + " added to cart!");
}

// ===== AUTO-GENERATE A SHORT DESCRIPTION =====
function generateDescription(product) {
    const categoryText = {
        mens: "a bold, masculine fragrance",
        womens: "an elegant, feminine fragrance",
        luxury: "a premium, exclusive fragrance",
        bestsellers: "one of our most loved fragrances"
    };

    const intro = categoryText[product.category] || "a signature fragrance";

    return `${product.name} is ${intro} crafted to leave a lasting impression. With its refined blend of notes, it's perfect for everyday wear or special occasions. A great addition to any fragrance collection.`;
}

// ===== RENDER PRODUCTS INTO A PAGE =====
function renderProducts() {
    const container = document.getElementById('product-list');
    if (!container) return; // not a product page, skip

    const category = container.dataset.category; // e.g. "mens"
    const filtered = category
        ? products.filter(p => p.category === category)
        : products; // no category set = show all (used on products.html)

    container.innerHTML = filtered.map(p => `
        <div class="product" data-name="${p.name}" style="cursor:pointer;">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>NGN ${p.price.toLocaleString()}</p>
            <button data-name="${p.name}" data-price="${p.price}">Add to Cart</button>
        </div>
    `).join('');
}

// ===== RENDER PRODUCT DETAIL PAGE =====
function renderProductDetail() {
    const container = document.getElementById('product-detail');
    if (!container) return; // not on product.html, skip

    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    const product = products.find(p => p.name === name);

    if (!product) {
        container.innerHTML = `<p style="text-align:center; color:#ccc;">Product not found.</p>`;
        return;
    }

    container.innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="width:100%; border-radius:15px; margin-bottom:20px;">
        <h2 style="color:#e8b923; margin-bottom:10px;">${product.name}</h2>
        <p style="font-size:1.3em; color:#e8b923; font-weight:bold; margin-bottom:15px;">NGN ${product.price.toLocaleString()}</p>
        <p style="color:#333; line-height:1.6; margin-bottom:20px;">${generateDescription(product)}</p>
        <button data-name="${product.name}" data-price="${product.price}" style="width:100%; padding:15px; background:#e8b923; border:none; border-radius:30px; font-weight:bold; font-size:1.1em; cursor:pointer;">Add to Cart</button>
    `;
}

// ===== SCROLL TO ANCHOR (if any) =====
window.addEventListener('load', () => {
    if (location.hash) {
        setTimeout(() => {
            const target = document.querySelector(location.hash);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }
});

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderProducts();
    renderProductDetail();

    // Event delegation so dynamically-created buttons still work
    document.body.addEventListener('click', (e) => {
        // Add to Cart button takes priority and stops the click from bubbling to the card
        if (e.target.tagName === 'BUTTON' && e.target.dataset.name) {
            e.stopPropagation();
            const name = e.target.dataset.name;
            const price = Number(e.target.dataset.price);
            addToCart(name, price);
            return;
        }

        // Tapping anywhere else on a product card opens its detail page
        const card = e.target.closest('.product');
        if (card && card.dataset.name) {
            window.location.href = `product.html?name=${encodeURIComponent(card.dataset.name)}`;
        }
    });
});

// ===== CART PAGE: REMOVE ITEM =====
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
}

// ===== CART PAGE: RENDER CART ITEMS =====
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const emptyMessage = document.getElementById('cart-empty-message');
    const totalContainer = document.getElementById('cart-total');

    if (!cartContainer) return; // not on cart.html, skip

    if (cart.length === 0) {
        cartContainer.innerHTML = '';
        emptyMessage.style.display = 'block';
        totalContainer.textContent = '';
        return;
    }

    emptyMessage.style.display = 'none';

    cartContainer.innerHTML = cart.map((item, index) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:#1a1a1a; padding:12px 15px; margin-bottom:10px; border-radius:8px;">
            <span style="color:#fff;">${item.name}</span>
            <span style="color:#e8b923;">NGN ${item.price.toLocaleString()}</span>
            <button data-index="${index}" class="remove-btn" style="background:#c0392b; color:#fff; border:none; padding:6px 12px; border-radius:6px;">Remove</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalContainer.textContent = `Total: NGN ${total.toLocaleString()}`;
}

// ===== CHECKOUT VIA WHATSAPP =====
function checkoutViaWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty. Add a product before checking out.");
        return;
    }

    const businessNumber = "2349030969958"; // WhatsApp number, international format, no + or spaces

    let message = "Hello CENT perfume store, I'd like to place an order:%0A%0A";

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - NGN ${item.price.toLocaleString()}%0A`;
    });

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    message += `%0ATotal: NGN ${total.toLocaleString()}%0A%0AMy name:%0AMy delivery address:%0A`;

    const whatsappUrl = `https://wa.me/${businessNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// ===== INITIALIZE CART PAGE ON LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    document.body.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')) {
            const index = Number(e.target.dataset.index);
            removeFromCart(index);
        }
        if (e.target.id === 'checkout-btn') {
            checkoutViaWhatsApp();
        }
    });
});
