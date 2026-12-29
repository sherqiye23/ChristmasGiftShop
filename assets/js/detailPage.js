const productSlider = document.getElementById("productSlider");
const productSliderViewport = document.getElementById("productSliderViewport");

const prevProduct = document.getElementById("prevProduct");
const nextProduct = document.getElementById("nextProduct");

const thumbnails = document.querySelectorAll(".product-thumbnail");

let productIndex = 0;

const mainProductImage = document.getElementById("mainProductImage");

function updateProductSlider() {
    const isDesktop = window.innerWidth >= 1024;

    thumbnails.forEach(img => {
        img.style.height = "";
    });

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

window.addEventListener("resize", updateProductSlider);

updateProductSlider();

//////////////////////////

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