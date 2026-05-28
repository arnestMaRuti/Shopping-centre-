// Global App Memory
let cart = [];
const WHATSAPP_NUMBER = "254780547049"; // ⚠️ REPLACE THIS WITH YOUR REAL PHONE NUMBER (Keep 254 format)

// 1. Add item handler module
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    
    updateCartUI();
    // Open the drawer instantly so the user sees the confirmation feedback
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
}

// 2. Clear out or scale down items
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.name !== name);
    }
    updateCartUI();
}

// 3. UI Synchronization Component
function updateCartUI() {
    const cartCountElement = document.getElementById('cart-count');
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    // Count total unique quantity items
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
        let itemCost = item.price * item.quantity;
        grandTotal += itemCost;
        
        htmlContent += `
            <div class="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                <div>
                    <h4 class="font-bold text-gray-800 text-sm">${item.name}</h4>
                    <p class="text-xs text-blue-600 font-semibold">Ksh ${item.price.toLocaleString()} each</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="updateQuantity('${item.name}', -1)" class="w-6 h-6 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold text-sm flex items-center justify-center">-</button>
                    <span class="font-bold text-sm px-1">${item.quantity}</span>
                    <button onclick="updateQuantity('${item.name}', 1)" class="w-6 h-6 rounded bg-gray-200 text-gray-800 hover:bg-gray-300 font-bold text-sm flex items-center justify-center">+</button>
                </div>
            </div>
        `;
    });
    
    cartItemsElement.innerHTML = htmlContent;
    cartTotalElement.innerText = grandTotal.toLocaleString();
}

// 4. Slide Cart Visibility Panel Layout Toggle
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.toggle('translate-x-full');
}

// 5. Dynamic Link String Builder and WhatsApp Launch Routing
function sendWhatsAppOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please select an ICT product first.");
        return;
    }

    // Build standard message header text format
    let message = `Hello Moggo ICT Hub! 👋\n`;
    message += `I would like to place an order for the following items:\n\n`;
    message += `-----------------------------\n`;

    let total = 0;
    cart.forEach((item, index) => {
        let cost = item.price * item.quantity;
        total += cost;
        message += `${index + 1}. *${item.name}* (Qty: ${item.quantity}) - Ksh ${cost.toLocaleString()}\n`;
    });

    message += `-----------------------------\n`;
    message += `💰 *Grand Total Amount:* Ksh ${total.toLocaleString()}\n\n`;
    message += `Please confirm availability and coordinate payment options/delivery details. Thank you!`;

    // Safely parse text strings into standard internet URL browser layouts
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Fire open a new viewport window launching WhatsApp app directly
    window.open(whatsappUrl, '_blank');
}
