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
    const username = document.getElementById("reg-username").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value.trim();
    const confirmPassword = document.getElementById("reg-confirm-password").value.trim();

    if (username === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill up all fields!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    if (users.find(user => user.username === username)) {
        alert("Username already used!");
        return;
    }

    users.push({ username, email, password });
    alert("Registration successful! Please login.");

    document.getElementById("reg-username").value = "";
    document.getElementById("reg-email").value = "";
    document.getElementById("reg-password").value = "";
    document.getElementById("reg-confirm-password").value = "";

    toggleForm();
}

function login() {
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (users.length === 0) {
        alert("No registered account found. Please register first!");
        return;
    }

    if (username === "" || password === "") {
        alert("Please fill up all fields!");
        return;
    }

    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
        isLoggedIn = true;
        alert("Login successful!");
        showShop();
    } else {
        alert("Invalid username or password!");
    }
}

function addToCart(item, price) {
    if (confirm(`Add ${item} to cart for $${price}?`)) {
        cart.push({ item, price });
        total += price;
        updateCart();
    }
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item.item} - $${item.price}
            <button onclick="removeFromCart(${index})" style="margin-left:10px;color:red;">❌</button>
        `;
        cartItems.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (confirm(`Checkout total: $${total}?`)) {
        alert("Checkout successful!");
        cart = [];
        total = 0;
        updateCart();
    }
}

function buyNow(item, price) {
    if (confirm(`Buy ${item} for $${price}?`)) {
        alert(`You purchased ${item} for $${price}. Thank you!`);
    }
}

document.getElementById("login-username").addEventListener("keypress", e => {
    if (e.key === "Enter") document.getElementById("login-password").focus();
});

document.getElementById("login-password").addEventListener("keypress", e => {
    if (e.key === "Enter") login();
});

document.getElementById("reg-username").addEventListener("keypress", e => {
    if (e.key === "Enter") document.getElementById("reg-email").focus();
});

document.getElementById("reg-email").addEventListener("keypress", e => {
    if (e.key === "Enter") document.getElementById("reg-password").focus();
});

document.getElementById("reg-password").addEventListener("keypress", e => {
    if (e.key === "Enter") document.getElementById("reg-confirm-password").focus();
});

document.getElementById("reg-confirm-password").addEventListener("keypress", e => {
    if (e.key === "Enter") register();
});

showHome();
