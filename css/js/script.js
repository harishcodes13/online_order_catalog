
console.log("Hello Coffee House!");

let cart = [];

const cartCount = document.querySelector("#cart-count");
const cartToggle = document.querySelector("#cart-toggle");
const cartDrawer = document.querySelector("#cart-drawer");
const closeCart = document.querySelector("#close-cart");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

const checkoutBtn = document.querySelector("#checkout-btn");
const checkoutForm = document.querySelector("#checkout-form");
const customerName = document.querySelector("#customer-name");
const tableNumber = document.querySelector("#table-number");


// Open Cart

cartToggle.addEventListener("click", function() {
    cartDrawer.classList.add("active");
});


// Close Cart

closeCart.addEventListener("click", function() {
    cartDrawer.classList.remove("active");
});


// Add To Cart

const addToCartButtons = document.querySelectorAll(".Add-to-cart");

addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const coffeeCard = button.parentElement;

        const coffeeName = coffeeCard.dataset.name;

        const coffeePrice = Number(coffeeCard.dataset.price);

        const coffee = {
            name: coffeeName,
            price: coffeePrice,
            quantity: 1
        };

        const existingCoffee = cart.find(function(item) {
            return item.name === coffeeName;
        });

        if (existingCoffee) {
            existingCoffee.quantity++;
        }
        else {
            cart.push(coffee);
        }

        updateCartDisplay();

        console.log(cart);

    });

});


// Update Cart Display

function updateCartDisplay() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    }

    cart.forEach(function(item) {

        cartItems.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>Price: $${item.price}</p>

                <button class="decrease-btn">-</button>

                <span>${item.quantity}</span>

                <button class="increase-btn">+</button>

                <button class="remove-btn">Remove</button>
            </div>
        `;

    });

    let totalPrice = 0;

    let totalQuantity = 0;

    cart.forEach(function(item) {

        totalPrice += item.price * item.quantity;

        totalQuantity += item.quantity;

    });

    cartTotal.textContent = totalPrice.toFixed(2);

    cartCount.textContent = totalQuantity;

}


// Increase, Decrease and Remove

cartItems.addEventListener("click", function(event) {

    if (
        !event.target.classList.contains("increase-btn") &&
        !event.target.classList.contains("decrease-btn") &&
        !event.target.classList.contains("remove-btn")
    ) {
        return;
    }

    const coffeeName = event.target.parentElement.querySelector("h3").textContent;

    const coffee = cart.find(function(item) {
        return item.name === coffeeName;
    });

    if (!coffee) {
        return;
    }

    if (event.target.classList.contains("increase-btn")) {

        coffee.quantity++;

    }

    if (event.target.classList.contains("decrease-btn")) {

        if (coffee.quantity > 1) {
            coffee.quantity--;
        }
        else {
            cart = cart.filter(function(item) {
                return item.name !== coffeeName;
            });
        }

    }

    if (event.target.classList.contains("remove-btn")) {

        cart = cart.filter(function(item) {
            return item.name !== coffeeName;
        });

    }

    updateCartDisplay();

});


// Checkout Button

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Please add coffee to your cart first.");

    }
    else {

        document.querySelector("#checkout-section").scrollIntoView({
            behavior: "smooth"
        });

    }

});


// Place Order

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = customerName.value.trim();

    const selectedTable = tableNumber.value;

    if (!name || !selectedTable) {
        alert("Please enter your name and select a table.");
        return;
    }

    const orderID = "CH-" + new Date().getFullYear() + "-" +
        Date.now().toString().slice(-6);

    const orderedItems = [...cart];

    const totalAmount = cartTotal.textContent;

    // Order ID

    document.querySelector("#confirm-order-id").textContent = orderID;

    // Customer Name

    document.querySelector("#confirm-customer").textContent = name;

    // Table Number

    document.querySelector("#confirm-table").textContent = selectedTable;

    // Total Amount

    document.querySelector("#confirm-total").textContent = totalAmount;

    // Order Items

    const confirmOrderItems = document.querySelector("#confirm-order-items");

    confirmOrderItems.innerHTML = "";

    orderedItems.forEach(function(item) {

        confirmOrderItems.innerHTML += `
            <p>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>
        `;

    });

    // Show Confirmation

    document.querySelector("#checkout-section").style.display = "none";

    document.querySelector("#order-confirmation").style.display = "block";

    // Clear Cart

    cart = [];

    updateCartDisplay();

    checkoutForm.reset();

    cartDrawer.classList.remove("active");

    document.querySelector("#order-confirmation").scrollIntoView({
        behavior: "smooth"
    });

});


// Place New Order

document.querySelector("#new-order-btn").addEventListener("click", function() {

    document.querySelector("#order-confirmation").style.display = "none";

    document.querySelector("#checkout-section").style.display = "block";

    document.querySelector("#checkout-section").scrollIntoView({
        behavior: "smooth"
    });

});


// Initial Cart Display

updateCartDisplay();
