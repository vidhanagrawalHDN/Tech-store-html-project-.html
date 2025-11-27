// Tech Store main script with improved cart UI

// --- Cart helpers ---
function getCartItems() {
    try {
        return JSON.parse(localStorage.getItem("cartItems")) || [];
    } catch (e) {
        return [];
    }
}

function calculateTotals(items) {
    let total = 0;
    let count = 0;
    items.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;
    });
    return { total, count };
}

function saveCartItems(items) {
    localStorage.setItem("cartItems", JSON.stringify(items));
    const { total, count } = calculateTotals(items);
    localStorage.setItem("cartTotal", String(total));
    updateMiniCart(items, total);
    updateCartBadge(count);
}

// --- Mini cart on home page ---
function updateMiniCart(items, total) {
    const container = document.querySelector(".cart-items");
    const totalEl = document.getElementById("total");

    if (!container || !totalEl) return;

    container.innerHTML = "";

    if (!items.length) {
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "empty-cart";
        emptyMsg.textContent = "Your cart is empty. Start adding some cool tech!";
        container.appendChild(emptyMsg);
        totalEl.textContent = "Total: ₹0";
        return;
    }

    const list = document.createElement("div");
    list.className = "cart-items-mini";

    items.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item-row";

        const left = document.createElement("div");
        left.className = "cart-item-text";

        const name = document.createElement("span");
        name.className = "cart-item-name";
        name.textContent = item.name;

        const meta = document.createElement("span");
        meta.className = "cart-item-meta";
        meta.textContent = "x" + item.qty + " • ₹" + (item.price * item.qty);

        left.appendChild(name);
        left.appendChild(meta);

        row.appendChild(left);
        list.appendChild(row);
    });

    container.appendChild(list);
    totalEl.textContent = "Total: ₹" + total;
}

// --- Cart badge in header ---
function updateCartBadge(count) {
    const btn = document.getElementById("cart_btn");
    if (!btn) return;

    let badge = document.getElementById("cart-count");
    if (!badge) {
        badge = document.createElement("span");
        badge.id = "cart-count";
        badge.className = "cart-count";
        btn.appendChild(badge);
    }

    badge.textContent = count > 0 ? "(" + count + ")" : "(0)";
}

// --- Toast when adding items ---
function showAddToast(productName) {
    const toast = document.getElementById("add-toast");
    if (!toast) return;

    toast.textContent = productName + " added to cart";
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 1200);
}

// --- Add to cart logic ---
const PRODUCT_MAP = {
    "smartwatch":      { id: "smartwatch",      name: "Smartwatch Boat",           price: 2500 },
    "apple_watch":     { id: "apple_watch",     name: "Smartwatch Apple",          price: 8000 },
    "asus_laptop":     { id: "asus_laptop",     name: "Laptop Asus",               price: 80000 },
    "LenovoLaptop":    { id: "LenovoLaptop",    name: "Laptop Lenovo",             price: 78000 },
    "ps5_pro_slim":    { id: "ps5_pro_slim",    name: "PS 5 PRO SLIM",             price: 55000 },
    "ps_digital":      { id: "ps_digital",      name: "PS 5 PRO DIGITAL EDITION",  price: 50000 },
    "ps_controller":   { id: "ps_controller",   name: "PS CONTROLLER",             price: 5000 },
    "gaming_mouse":    { id: "gaming_mouse",    name: "GAMING MOUSE ASUS",         price: 12000 }
};

function addToCartByButtonId(buttonId) {
    const product = PRODUCT_MAP[buttonId];
    if (!product) return;

    let items = getCartItems();
    const existing = items.find(i => i.id === product.id);

    if (existing) {
        existing.qty += 1;
    } else {
        items.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    saveCartItems(items);
    showAddToast(product.name);
}

// --- Navigation buttons ---
function attachCartButton() {
    const cartBtn = document.getElementById("cart_btn");
    if (cartBtn) {
        cartBtn.addEventListener("click", function () {
            window.location.href = "cart.html";
        });
    }
}

function attachCheckoutButton() {
    const checkoutBtn = document.getElementById("checkout-btn");
    if (!checkoutBtn) return;

    checkoutBtn.addEventListener("click", function () {
        const items = getCartItems();
        if (!items.length) {
            alert("Your Cart Is Empty.");
            return;
        }
        const { total } = calculateTotals(items);
        localStorage.setItem("cartTotal", String(total));
        window.location.href = "payment.html";
    });
}

// --- Initialization ---
document.addEventListener("DOMContentLoaded", function () {
    const items = getCartItems();
    const { total, count } = calculateTotals(items);
    updateMiniCart(items, total);
    updateCartBadge(count);

    Object.keys(PRODUCT_MAP).forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.addEventListener("click", function () {
                addToCartByButtonId(btnId);
            });
        }
    });

    attachCartButton();
    attachCheckoutButton();
});
