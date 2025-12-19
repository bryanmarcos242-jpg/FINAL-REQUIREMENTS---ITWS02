let users = []; 
let cart = [];
let total = 0;
let isLoggedIn = false;

function showHome() {
    document.getElementById("home").style.display = "block";
    document.getElementById("auth-container").style.display = "none";
    document.getElementById("shop").style.display = "none";
    document.getElementById("contacts").style.display = "none";
    document.getElementById("nav").style.display = "block";
}

function showAuth() {
    document.getElementById("home").style.display = "none";
    document.getElementById("auth-container").style.display = "block";
    document.getElementById("shop").style.display = "none";
    document.getElementById("contacts").style.display = "none";
    document.getElementById("nav").style.display = "none";
}

function showShop() {
    if (!isLoggedIn) {
        alert("Please login first!");
        showAuth();
        return;
    }
    document.getElementById("home").style.display = "none";
    document.getElementById("auth-container").style.display = "none";
    document.getElementById("shop").style.display = "block";
    document.getElementById("contacts").style.display = "none";
    document.getElementById("nav").style.display = "block";
}

function showContacts() {
    document.getElementById("home").style.display = "none";
    document.getElementById("auth-container").style.display = "none";
    document.getElementById("shop").style.display = "none";
    document.getElementById("contacts").style.display = "block";
    document.getElementById("nav").style.display = "block";
}

function toggleForm() {
    const registerForm = document.getElementById("register-form");
    const loginForm = document.getElementById("login-form");
    registerForm.style.display = registerForm.style.display === "none" ? "block" : "none";
    loginForm.style.display = loginForm.style.display === "none" ? "block" : "none";
}

function register() {
    const username = document.getElementById("reg-username").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;
    const confirmPassword = document.getElementById("reg-confirm-password").value;

    if (password !== confirmPassword) {
        alert("Wrong Password");
        return;
    }

    if (users.find(user => user.username === username)) {
        alert("Username already used!");
        return;
    }

    users.push({ username, email, password });
    alert("Registration successful! Please login.");
    toggleForm();
}

function login() {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
        isLoggedIn = true;
        showShop();
    } else {
        alert("Invalid username or password!");
    }
}

function addToCart(item, price) {
    if (confirm(`Are you sure you want to add ${item} to your cart for $${price}?`)) {
        cart.push({ item, price });
        total += price;
        updateCart();
    }
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.item} - $${item.price}`;
        cartItems.appendChild(li);
    });
    document.getElementById("total").textContent = total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    if (confirm(`Are you sure you want to checkout? Total: $${total}`)) {
        alert(`Checkout successful! Total: $${total}`);
        cart = [];
        total = 0;
        updateCart();
    }
}

function buyNow(item, price) {
    if (confirm('Are you sure you want to buy ${item} for $${price}?')) {
        alert('You have purchased ${item} for $${price}. Thank you!');
    }
}

document.getElementById("login-username").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("login-password").focus();
    }
});

document.getElementById("login-password").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        login();
    }
});

document.getElementById("reg-username").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("reg-email").focus();
    }
});

document.getElementById("reg-email").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("reg-password").focus();
    }
});

document.getElementById("reg-password").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("reg-confirm-password").focus();
    }
});

document.getElementById("reg-confirm-password").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        register();
    }
});

showHome();
