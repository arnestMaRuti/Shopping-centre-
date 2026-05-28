// 📱 Kenya ICT HUB PRODUCT DATABASE (Pocket-Friendly Pricing)
const PRODUCTS = [
    // --- SMARTPHONES ---
    {
        id: "xiaomi-15c",
        name: "Xiaomi Redmi 15C 4G",
        specs: "4GB RAM / 128GB Storage, 5000mAh Battery",
        price: 16500,
        category: "phone",
        img: "PASTE_YOUR_XIAOMI_IMAGE_LINK_HERE" // e.g., "https://images.unsplash.com..."
    },
    {
        id: "samsung-a14",
        name: "Samsung Galaxy A14",
        specs: "4GB RAM / 64GB Storage, Sleek 6.6\" Display",
        price: 18999,
        category: "phone",
        img: "PASTE_YOUR_SAMSUNG_IMAGE_LINK_HERE"
    },
    {
        id: "apple-iphone11",
        name: "Apple iPhone 11 (Refurbished)",
        specs: "64GB ROM, Liquid Retina HD, Face ID enabled",
        price: 34500,
        category: "phone",
        img: "PASTE_YOUR_IPHONE_IMAGE_LINK_HERE"
    },
    {
        id: "poco-m6",
        name: "Poco M6 Pro 5G",
        specs: "8GB RAM / 256GB Storage, 120Hz AMOLED Screen",
        price: 24800,
        category: "phone",
        img: "PASTE_YOUR_POCO_IMAGE_LINK_HERE"
    },
    {
        id: "realme-c55",
        name: "Realme C55",
        specs: "6GB RAM / 128GB, 64MP AI Camera Setup",
        price: 19400,
        category: "phone",
        img: "PASTE_YOUR_REALME_IMAGE_LINK_HERE"
    },
    {
        id: "google-pixel6a",
        name: "Google Pixel 6a (Refurbished)",
        specs: "6GB RAM / 128GB ROM, Elite Tensor Camera Tech",
        price: 29999,
        category: "phone",
        img: "PASTE_YOUR_PIXEL_IMAGE_LINK_HERE"
    },

    // --- LAPTOPS ---
    {
        id: "hp-840g5",
        name: "HP EliteBook 840 G5 (Ex-UK)",
        specs: "Intel Core i5 8th Gen, 8GB RAM, 256GB SSD",
        price: 26899,
        category: "laptop",
        img: "PASTE_YOUR_HP_IMAGE_LINK_HERE"
    },
    {
        id: "lenovo-t470s",
        name: "Lenovo ThinkPad T470s (Ex-UK)",
        specs: "Intel Core i5, 8GB RAM, 256GB SSD, Slim Build",
        price: 19999,
        category: "laptop",
        img: "PASTE_YOUR_LENOVO_IMAGE_LINK_HERE"
    },
    {
        id: "samsung-chromebook",
        name: "Samsung Chromebook 4+",
        specs: "4GB RAM / 32GB eMMC, 15.6\" Screen (Student Friendly)",
        price: 13500,
        category: "laptop",
        img: "PASTE_YOUR_SAMSUNG_LAPTOP_IMAGE_LINK_HERE"
    },
    {
        id: "apple-macbook13",
        name: "Apple MacBook Pro 13\" (Refurbished)",
        specs: "Intel Core i5, 8GB RAM, 256GB SSD, Retina Display",
        price: 24999,
        category: "laptop",
        img: "PASTE_YOUR_MACBOOK_IMAGE_LINK_HERE"
    }
];

// Shopping Cart Storage Context
let cart = [];
const WHATSAPP_NUMBER = "254780547049"; // ⚠️ CHANGE TO YOUR REAL PHONE NUMBER

// Automated catalog rendering system execution
document.addEventListener("DOMContentLoaded", () => {
    const gridContainer = document.getElementById("product-grid");
    if (!gridContainer) return;

    let gridHtml = "";
    PRODUCTS.forEach(product => {
        // Fallback placeholder image if no URL string link is specified yet
        let imageSrc = product.img.startsWith("PASTE") 
            ? "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=500&q=80" 
            : product.img;

        gridHtml += `
            <div class="bg-white rounded-xl shadow overflow-hidden flex flex-col justify-between hover:shadow-lg transition">
                <div>
                    <div class="w-full h-52 bg-gray-100 overflow-hidden relative group">
                        <img src="${imageSrc}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                    </div>
                    <div class="p-4">
                        <span class="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-blue-50 text-blue-600">${product.category}</span>
                        <h3 class="font-bold text-base text-gray-900 mt-2">${product.name}</h3>
                        <p class="text-xs text-gray-500 my-1">${product.specs}</p>
                    </div>
                </div>
                <div class="p-4 pt-0">
                    <div class="text-lg font-extrabold text-blue-600 mb-2">Ksh ${product.price.toLocaleString()}</div>
                    <button onclick="addToCart('${product.name.replace(/'/g, "\\'")}', ${product.price})" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition flex items-center justify-center gap-2 text-sm">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
    gridContainer.innerHTML = gridHtml;
});

// Cart Engine Mechanics
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartUI();
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.name !== name);
    }
    updateCartUI();
}

function updateCartUI() {
    const cartCountElement = document.getElementById('cart-count');
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.innerText = totalItems;
    
    if (cart.length === 0) {
        cartItemsElement.innerHTML = `<p class="text-gray-500 text-center py-8">Your shopping cart is completely empty.</p>`;
        cartTotalElement.innerText = "0";
        return;
    }
    
    let htmlContent = "";
    let grandTotal = 0;
    cart.forEach(item => {
        grandTotal += (item.price * item.quantity);
        htmlContent += `
            <div class="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                <div>
                    <h4 class="font-bold text-gray-800 text-xs">${item.name}</h4>
                    <p class="text-xs text-blue-600 font-semibold">Ksh ${item.price.toLocaleString()}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateQuantity('${item.name.replace(/'/g, "\\'")}', -1)" class="w-5 h-5 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold text-xs flex items-center justify-center">-</button>
                    <span class="font-bold text-xs">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.name.replace(/'/g, "\\'")}', 1)" class="w-5 h-5 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold text-xs flex items-center justify-center">+</button>
                </div>
            </div>
        `;
    });
    cartItemsElement.innerHTML = htmlContent;
    cartTotalElement.innerText = grandTotal.toLocaleString();
}

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('translate-x-full');
}

function sendWhatsAppOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    let message = `Hello Moggo ICT Hub! 👋\nI would like to place an order for:\n\n-----------------------------\n`;
    let total = 0;
    cart.forEach((item, index) => {
        let cost = item.price * item.quantity;
        total += cost;
        message += `${index + 1}. *${item.name}* (Qty: ${item.quantity}) - Ksh ${cost.toLocaleString()}\n`;
    });
    message += `-----------------------------\n💰 *Grand Total:* Ksh ${total.toLocaleString()}\n\nPlease confirm delivery details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
            }
