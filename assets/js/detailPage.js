const productSlider = document.getElementById("productSlider");
const productSliderViewport = document.getElementById("productSliderViewport");

const prevProduct = document.getElementById("prevProduct");
const nextProduct = document.getElementById("nextProduct");

const thumbnails = document.querySelectorAll(".product-thumbnail");

let productIndex = 0;

function updateProductSlider() {
    const isDesktop = window.innerWidth >= 768;

    const gap = parseFloat(getComputedStyle(productSlider).gap);

    const imageSize = isDesktop
        ? thumbnails[0].offsetHeight
        : thumbnails[0].offsetWidth;

    productSliderViewport.style.height = isDesktop
        ? `${imageSize * 3 + gap * 2}px`
        : "";
}

nextProduct.addEventListener("click", () => {
    productSlider.appendChild(productSlider.firstElementChild);
});

prevProduct.addEventListener("click", () => {
    productSlider.prepend(productSlider.lastElementChild);
});

window.addEventListener("resize", updateProductSlider);

updateProductSlider();