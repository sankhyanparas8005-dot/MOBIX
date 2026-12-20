const WHATSAPP_NUMBER = "910000000000";

// DEMO PRODUCT DATABASE
// Prices and specifications below are illustrative catalogue data.
// Verify details and prices before using this as a real store.

const products = [
    {
        id: 1,
        brand: "Apple",
        name: "iPhone 17 Pro Max",
        price: 149900,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "12GB",
        display: "6.9-inch OLED",
        camera: "48MP triple camera system",
        battery: "All-day battery life",
        processor: "A-series Pro chip",
        description: "A premium flagship experience with an advanced camera system, powerful performance and a stunning display."
    },
    {
        id: 2,
        brand: "Samsung",
        name: "Galaxy S25 Ultra",
        price: 129999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "12GB",
        display: "6.9-inch AMOLED",
        camera: "200MP main camera",
        battery: "5000mAh",
        processor: "Snapdragon 8 Elite",
        description: "A powerful Android flagship featuring an S Pen, advanced AI features and a versatile camera system."
    },
    {
        id: 3,
        brand: "OnePlus",
        name: "OnePlus 13",
        price: 69999,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "12GB",
        display: "6.82-inch AMOLED",
        camera: "50MP triple camera",
        battery: "6000mAh",
        processor: "Snapdragon 8 Elite",
        description: "Designed for speed with flagship performance, a smooth display and fast charging."
    },
    {
        id: 4,
        brand: "Google",
        name: "Pixel 10 Pro",
        price: 109999,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "16GB",
        display: "6.3-inch OLED",
        camera: "Advanced triple camera",
        battery: "4870mAh",
        processor: "Google Tensor G5",
        description: "A photography-focused smartphone with Google's AI features and a clean Android experience."
    },
    {
        id: 5,
        brand: "Nothing",
        name: "Nothing Phone (3)",
        price: 79999,
        image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "12GB",
        display: "6.67-inch AMOLED",
        camera: "50MP camera system",
        battery: "5150mAh",
        processor: "Snapdragon 8s Gen 4",
        description: "A distinctive design, modern interface and capable performance for everyday use."
    },
    {
        id: 6,
        brand: "Apple",
        name: "iPhone 16",
        price: 69900,
        image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=900&q=85",
        storage: "128GB",
        ram: "8GB",
        display: "6.1-inch OLED",
        camera: "48MP dual camera",
        battery: "All-day battery life",
        processor: "A18 chip",
        description: "A balanced iPhone experience with a powerful chip, beautiful display and capable camera."
    },
    {
        id: 7,
        brand: "Samsung",
        name: "Galaxy S25 Plus",
        price: 99999,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "12GB",
        display: "6.7-inch AMOLED",
        camera: "50MP triple camera",
        battery: "4900mAh",
        processor: "Snapdragon 8 Elite",
        description: "A premium large-screen smartphone with strong performance and an advanced camera system."
    },
    {
        id: 8,
        brand: "OnePlus",
        name: "OnePlus 13R",
        price: 42999,
        image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "12GB",
        display: "6.78-inch AMOLED",
        camera: "50MP main camera",
        battery: "6000mAh",
        processor: "Snapdragon 8 Gen 3",
        description: "A performance-focused smartphone with a bright display and long-lasting battery."
    },
    {
        id: 9,
        brand: "Google",
        name: "Pixel 9a",
        price: 49999,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85",
        storage: "256GB",
        ram: "8GB",
        display: "6.3-inch OLED",
        camera: "48MP dual camera",
        battery: "5100mAh",
        processor: "Google Tensor G4",
        description: "A compact smartphone with Google's software experience and smart photography tools."
    }
];

let selectedBrand = "All";
let cart = [];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}

// DISPLAY PRODUCTS
function renderProducts() {
    const search = searchInput.value.toLowerCase();

    const filtered = products.filter(product => {
        const matchesBrand =
            selectedBrand === "All" || product.brand === selectedBrand;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);

        return matchesBrand && matchesSearch;
    });

    if (!filtered.length) {
        productGrid.innerHTML = `<div class="no-results">No smartphones found. Try another search.</div>`;
        return;
    }

    productGrid.innerHTML = filtered.map(product => `
        <article class="product-card">

            <div class="product-image">
                <span class="brand-label">${product.brand.toUpperCase()}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>

                <div class="price">${formatPrice(product.price)}</div>

                <p class="spec-preview">
                    ${product.ram} RAM · ${product.storage} Storage<br>
                    ${product.display} · ${product.camera}
                </p>

                <div class="product-actions">
                    <button class="details-button" onclick="showDetails(${product.id})">
                        View Details
                    </button>

                    <button onclick="addToCart(${product.id})">
                        + Add
                    </button>
                </div>
            </div>

        </article>
    `).join("");
}

renderProducts();


// FILTERS
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");
        selectedBrand = button.dataset.brand;
        renderProducts();
    });
});

searchInput.addEventListener("input", renderProducts);


// PRODUCT DETAILS
function showDetails(id) {
    const product = products.find(item => item.id === id);

    document.getElementById("modalContent").innerHTML = `
        <div class="modal-product">

            <img src="${product.image}" alt="${product.name}">

            <div>
                <div class="badge">${product.brand.toUpperCase()}</div>

                <h2>${product.name}</h2>

                <div class="price">${formatPrice(product.price)}</div>

                <p>
                    <strong>RAM:</strong> ${product.ram}<br>
                    <strong>Storage:</strong> ${product.storage}<br>
                    <strong>Display:</strong> ${product.display}<br>
                    <strong>Camera:</strong> ${product.camera}<br>
                    <strong>Battery:</strong> ${product.battery}<br>
                    <strong>Processor:</strong> ${product.processor}
                </p>

                <p>${product.description}</p>

                <br>

                <button class="primary-button" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>

        </div>
    `;

    document.getElementById("productModal").classList.add("open");
}

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("open");
});

document.getElementById("productModal").addEventListener("click", event => {
    if (event.target.id === "productModal") {
        event.currentTarget.classList.remove("open");
    }
});


// CART
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();

    document.getElementById("productModal").classList.remove("open");
    alert(product.name + " added to your cart!");
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.getElementById("cartCount").textContent = count;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("cartTotal").textContent = formatPrice(total);

    const cartItems = document.getElementById("cartItems");

    if (!cart.length) {
        cartItems.innerHTML = `<p style="padding:25px 0;color:#929bad">Your cart is empty.</p>`;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <p>${formatPrice(item.price)} × ${item.quantity}</p>
            </div>

            <button class="remove-item" onclick="removeFromCart(${item.id})">
                Remove
            </button>
        </div>
    `).join("");
}

updateCart();

document.getElementById("cartButton").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.remove("open");
});

document.getElementById("cartOverlay").addEventListener("click", event => {
    if (event.target.id === "cartOverlay") {
        event.currentTarget.classList.remove("open");
    }
});


// WHATSAPP ENQUIRY
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (!cart.length) {
        alert("Your cart is empty!");
        return;
    }

    if (WHATSAPP_NUMBER === "910000000000") {
        alert("Please add the store's WhatsApp number in script.js first.");
        return;
    }

    const order = cart.map(item =>
        `${item.name} x ${item.quantity} - ${formatPrice(item.price * item.quantity)}`
    ).join("\n");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const message =
        `Hello MOBIX! I would like to enquire about:\n\n${order}\n\nTotal: ${formatPrice(total)}`;

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});


// MOBILE NAVIGATION
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});