// cart
const cartIcon = document.getElementById("cartIcon");
const miniCart = document.getElementById("miniCart");
const cartCount = document.getElementById("cartCount");
const cartProducts = document.getElementById("cartProducts");
const cartTotal = document.getElementById("cartTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cartIcon.addEventListener("click", () => {
    miniCart.classList.toggle("hidden");
});

function renderCart() {
    cartProducts.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(product => {
        total += product.price * product.quantity;
        count += product.quantity;

        cartProducts.innerHTML += `
            <div class="flex gap-5 items-start">

                <img src="${product.image}"
                    alt="${product.name}"
                    class="w-20 h-25 object-cover">

                <div class="flex-1">
                    <h3 class="text-lg mb-2 cursor-pointer hover:text-hoverRed">
                        ${product.name}
                    </h3>

                    <p>
                        ${product.quantity} x $${product.price.toFixed(2)}
                    </p>
                </div>

                <button onclick="removeFromCart('${product.id}')"
                    class="text-border hover:text-hoverRed cursor-pointer">
                    <i class="fa-regular fa-trash-can"></i>
                </button>

            </div>
        `;
    });

    if (cart.length === 0) {
        cartProducts.innerHTML = `
            <p class="text-center text-border">
                Your cart is empty.
            </p>
        `;
    }

    cartCount.textContent = count;
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

function removeFromCart(id) {
    cart = cart.filter(product => String(product.id) !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
}

renderCart();

// add cart
const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");

        const product = {
            id: card.dataset.id,
            name: card.querySelector(".product-name").textContent.trim(),
            price: Number(card.querySelector(".product-price").textContent.replace("$", "").trim()),
            image: card.querySelector(".product-image").src,
            quantity: 1
        };

        addToCart(product);
    });
});

function addToCart(product) {
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
}

// add to wishlist
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistButtons = document.querySelectorAll(".add-to-wishlist");

wishlistButtons.forEach(button => {
    const card = button.closest(".product-card");
    const id = card.dataset.id;

    updateWishlistIcon(button, id);

    button.addEventListener("click", () => {
        const product = {
            id: id,
            name: card.querySelector(".product-name").textContent.trim(),
            price: Number(card.querySelector(".product-price").textContent.replace("$", "").trim()),
            image: card.querySelector(".product-image").src
        };

        toggleWishlist(product);
        updateWishlistIcon(button, id);
    });
});

function toggleWishlist(product) {
    const existingProduct = wishlist.find(item => item.id === product.id);

    if (existingProduct) {
        wishlist = wishlist.filter(item => item.id !== product.id);
    } else {
        wishlist.push(product);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
function updateWishlistIcon(button, id) {
    const icon = button.querySelector("i");
    const isFavorite = wishlist.some(item => item.id === id);

    icon.classList.toggle("fa-solid", isFavorite);
    icon.classList.toggle("fa-regular", !isFavorite);
}