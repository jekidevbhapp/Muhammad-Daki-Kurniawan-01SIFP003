// Simple client-side authentication (for demo purposes only)
const adminCredentials = { username: 'admin', password: 'admin67' };

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartCount = cart.length;

function updateCartCount() {
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.textContent = `Cart (${cartCount})`;
        cartBtn.onclick = () => window.location.href = 'cart.html';
    }
}

function addToCart(productName, price) {
    cart.push({ name: productName, price: parseFloat(price), quantity: 1 });
    cartCount++;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    cartCount--;
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function displayCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <h4>${item.name}</h4>
                <p>Price: $${item.price.toFixed(2)}</p>
                <p>Quantity: ${item.quantity}</p>
                <button onclick="removeFromCart(${index})">Remove</button>
            `;
            cartItems.appendChild(itemDiv);
        });
        if (totalPrice) {
            totalPrice.textContent = total.toFixed(2);
        }
    }
}

function handlePaymentMethodChange() {
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    document.getElementById('credit-card-fields').style.display = paymentMethod === 'credit-card' || paymentMethod === 'debit-card' ? 'block' : 'none';
    document.getElementById('bank-transfer-fields').style.display = paymentMethod === 'bank-transfer' ? 'block' : 'none';
    document.getElementById('ewallet-fields').style.display = paymentMethod === 'ewallet' ? 'block' : 'none';
}

function handlePayment(event) {
    event.preventDefault();
    alert('Payment processed successfully! Thank you for shopping with Le Méchant.');
    cart = [];
    cartCount = 0;
    localStorage.removeItem('cart');
    displayCart();
    updateCartCount();
    document.getElementById('payment-section').style.display = 'none';
}

// Admin login functionality
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('login-message');

    if (username === adminCredentials.username && password === adminCredentials.password) {
        message.textContent = 'Login successful! Redirecting...';
        message.style.color = 'green';
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1000);
    } else {
        message.textContent = 'Invalid username or password.';
        message.style.color = 'red';
    }
}

// Admin dashboard functionality
let products = [
    { name: 'T-Shirt Lost In The Stars', price: 10.00, image: 'Hatetrick Kaos Skena Hitam Lost In The Stars Reguller.jpg' },
    { name: 'T-Shirt Travis Scoot', price: 10.00, image: 'download (1).jpg' },
    { name: 'tracksuit Pair', price: 30.00, image: 'turtleneck.jpg' },
    { name: 'T-Shirt Need Money', price: 10.00, image: 't shirt need money1.jpg' },
    { name: 'Hoodie Zipper TS', price: 25.00, image: 'download (2).jpg' },
    { name: 'Snapback Hat', price: 8.50, image: 'Topi Snapback .jpg' }
];

function renderProducts() {
    const productList = document.getElementById('product-list');
    if (productList) {
        productList.innerHTML = '';
        products.forEach((product, index) => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p>$${product.price.toFixed(2)}</p>
                <button onclick="removeProduct(${index})">Remove</button>
            `;
            productList.appendChild(productDiv);
        });
    }
}

function addProduct(event) {
    event.preventDefault();
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const image = document.getElementById('product-image').value;

    products.push({ name, price, image });
    renderProducts();
    document.getElementById('add-product-form').reset();
}

function removeProduct(index) {
    products.splice(index, 1);
    renderProducts();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            const price = this.getAttribute('data-price');
            addToCart(product, price);
        });
    });

    // Admin login
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Admin dashboard
    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) {
        addProductForm.addEventListener('submit', addProduct);
        renderProducts();
    }

    // Cart page
    if (document.getElementById('cart-items')) {
        displayCart();
    }

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                document.getElementById('payment-section').style.display = 'block';
            } else {
                alert('Your cart is empty!');
            }
        });
    }

    const paymentMethodRadios = document.querySelectorAll('input[name="payment-method"]');
    paymentMethodRadios.forEach(radio => {
        radio.addEventListener('change', handlePaymentMethodChange);
    });

    const paymentForm = document.getElementById('payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePayment);
    }

    updateCartCount();
});
