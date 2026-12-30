//#region SECTIONS
//SLIDERRRRR
const productSlider = document.getElementById("productSlider");
const productSliderViewport = document.getElementById("productSliderViewport");
const prevProduct = document.getElementById("prevProduct");
const nextProduct = document.getElementById("nextProduct");
const mainProductImage = document.getElementById("mainProductImage");

function updateProductSlider() {
    const thumbnails = productSlider.querySelectorAll(".product-thumbnail");
    const isDesktop = window.innerWidth >= 1024;

    thumbnails.forEach(img => {img.style.height = "";});

    if (isDesktop) {
        const height = mainProductImage.offsetHeight;
        const imageHeight = thumbnails[0].offsetHeight;
        const gap = Math.max(0, (height - imageHeight * 3) / 2);

        productSliderViewport.style.height = `${height}px`;
        productSlider.style.gap = `${gap}px`;
    } else {
        productSliderViewport.style.height = "";
        productSlider.style.gap = "";
    }
}
window.addEventListener("load", updateProductSlider);
window.addEventListener("resize", updateProductSlider);

nextProduct.addEventListener("click", () => {
    productSlider.appendChild(productSlider.firstElementChild);
});

prevProduct.addEventListener("click", () => {
    productSlider.prepend(productSlider.lastElementChild);
});
updateProductSlider();

// second section changeable tabs
const productTabs = document.querySelectorAll(".product-tab");
const productTabContents = document.querySelectorAll(".product-tab-content");
const activeTabClasses = [
    "text-primaryGreen",
    "after:absolute",
    "after:bottom-0",
    "after:left-0",
    "after:w-8",
    "after:h-0.5",
    "after:bg-primaryGreen"
];
productTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        productTabs.forEach(item => {
            item.classList.remove(...activeTabClasses);
        });
        productTabContents.forEach(content => {
            content.classList.add("hidden");
        });
        tab.classList.add(...activeTabClasses);
        const tabId = tab.dataset.tab;
        document.getElementById(tabId).classList.remove("hidden");
    });
});
//#endregion

// get product
let detailProduct = JSON.parse(localStorage.getItem("detailProduct-shargiya"));
if (!detailProduct) {
    const firstProduct = document.querySelector(".product-thumbnail");
    detailProduct = {
        id: firstProduct.dataset.id,
        name: firstProduct.alt,
        price: Number(firstProduct.dataset.price),
        image: firstProduct.src
    };
    localStorage.setItem("detailProduct-shargiya", JSON.stringify(detailProduct));
}
const detailProductName = document.getElementById("detailProductName");
const detailProductPrice = document.getElementById("detailProductPrice");
const detailMainImage = document.getElementById("mainProductImage");
if (detailProduct) {
    detailProductName.textContent = detailProduct.name;
    detailProductPrice.textContent = `$${detailProduct.price.toFixed(2)}`;
    detailMainImage.src = detailProduct.image;
    detailMainImage.alt = detailProduct.name;
    document.querySelectorAll(".product-thumbnail").forEach(img => {
        if (img.dataset.id === String(detailProduct.id)) {
            img.remove();
        }
    });
}

// select product from slider
document.querySelectorAll(".product-thumbnail").forEach(img => {
    img.addEventListener("click", () => {
        const product = {
            id: img.dataset.id,
            name: img.alt,
            price: Number(img.dataset.price),
            image: img.src
        };
        localStorage.setItem("detailProduct-shargiya", JSON.stringify(product));
        window.location.reload();
    });
});

// select color
const colorOptions = document.querySelectorAll(".color-option");
colorOptions.forEach(button => {
    button.addEventListener("click", () => {
        colorOptions.forEach(color => {
            color.textContent = "";
        });
        button.textContent = "✓";
    });
});

// quantity
const decreaseQuantity = document.getElementById("decreaseQuantity");
const increaseQuantity = document.getElementById("increaseQuantity");
const productQuantity = document.getElementById("productQuantity");

let quantity = 1;

increaseQuantity.addEventListener("click", () => {
    quantity++;
    productQuantity.textContent = quantity;
});

decreaseQuantity.addEventListener("click", () => {
    if (quantity > 1) {
        quantity--;
        productQuantity.textContent = quantity;
    }
});

// add to cart
const detailAddToCart = document.getElementById("detailAddToCart");

detailAddToCart.addEventListener("click", () => {
    if (!detailProduct) return;

    addToCart({
        ...detailProduct,
        quantity: quantity
    });
});

// add to wishlist
const detailWishlist = document.getElementById("detailWishlist");

if (detailProduct) {
    updateWishlistIcon(detailWishlist, detailProduct.id);
}

detailWishlist.addEventListener("click", () => {
    if (!detailProduct) return;

    toggleWishlist(detailProduct);

    updateWishlistIcon(detailWishlist, detailProduct.id);
});