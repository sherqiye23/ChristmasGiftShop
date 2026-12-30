// product
const productCards = document.querySelectorAll(".product-card");
productCards.forEach(card => {
    const image = card.querySelector(".product-image");
    const name = card.querySelector(".product-name");
    function openProductDetail() {
        const product = {
            id: card.dataset.id,
            name: name.textContent.trim(),
            price: Number(card.querySelector(".product-price")
                .textContent.replace("$", "").trim()),
            image: image.src
        };
        localStorage.setItem("detailProduct-shargiya", JSON.stringify(product));
        window.location.href = "/pages/productDetail.html";
    }
    image.addEventListener("click", openProductDetail);
    name.addEventListener("click", openProductDetail);
});