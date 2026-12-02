const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});


const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Show / hide products
        productCards.forEach(card => {

            const productCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});



const categoryLinks = document.querySelectorAll("[data-category-link]");

categoryLinks.forEach(link => {

    link.addEventListener("click", () => {

        const category = link.dataset.categoryLink;

        // Select matching filter button
        const matchingButton = document.querySelector(
            `.filter-btn[data-filter="${category}"]`
        );

        if (matchingButton) {
            matchingButton.click();
        }

    });

});

let cart = [];

// DOM elements
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartTotal = document.getElementById("cartTotal");
const cartItems = document.getElementById("cartItems");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");



function openCart() {

    cartDrawer.classList.add("open");
    cartOverlay.classList.add("show");

    document.body.style.overflow = "hidden";

}

openCartBtn.addEventListener("click", openCart);

function closeCart() {

    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("show");

    document.body.style.overflow = "";

}

closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);



const addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        // Check if product already exists
        const existingProduct = cart.find(
            item => item.name === productName
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });

        }

        updateCart();

        // Button feedback
        const originalText = button.textContent;

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = originalText;
        }, 1000);

    });

});



function updateCart() {

    // Calculate total quantity
    let totalQuantity = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;
    });

    // Calculate total price
    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
    });

    // Update navbar counter
    cartCount.textContent = totalQuantity;

    // Update drawer counter
    drawerCount.textContent = `(${totalQuantity})`;

    // Update total price
    cartTotal.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;

    // Render cart items
    renderCartItems();

}



function renderCartItems() {

    // Empty cart
    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your bag is currently empty.
            </p>
        `;

        return;

    }

    // Create cart HTML
    cartItems.innerHTML = cart.map((item, index) => {

        return `
            <div class="cart-item">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>₹${item.price.toLocaleString("en-IN")}</p>

                    <div class="cart-item-actions">

                        <button class="decrease-btn" data-index="${index}">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button class="increase-btn" data-index="${index}">
                            +
                        </button>

                        <button class="remove-item" data-index="${index}">
                            Remove
                        </button>

                    </div>

                </div>

                <strong>
                    ₹${(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>

            </div>
        `;

    }).join("");


    // Increase quantity
    document.querySelectorAll(".increase-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart[index].quantity++;

            updateCart();

        });

    });


    // Decrease quantity
    document.querySelectorAll(".decrease-btn").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

            updateCart();

        });

    });


    // Remove product
    document.querySelectorAll(".remove-item").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cart.splice(index, 1);

            updateCart();

        });

    });

}



const checkoutBtn = document.getElementById("checkoutBtn");

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;

    }

    alert(
        "Thank you for shopping at Maison!\\n\\n" +
        "Your total is " + cartTotal.textContent +
        "\\n\\nCheckout functionality will be available soon."
    );

});



const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {

        newsletterMessage.textContent = "Please enter your email.";

        return;

    }

    newsletterMessage.textContent =
        "Thank you for subscribing! Welcome to Maison.";

    newsletterForm.reset();

});


document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

console.log("Maison website loaded successfully!");
