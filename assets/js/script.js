const secondHeader = document.getElementById("secondHeader");
const stickyLogo = document.getElementById("stickyLogo");

window.addEventListener("scroll", function () {
    if (window.scrollY > 150) {
        secondHeader.classList.add("scrolled");
        stickyLogo.classList.remove("hidden");
    } else {
        secondHeader.classList.remove("scrolled");
        stickyLogo.classList.add("hidden");
    }
});

// fixed button
const scrollButton = document.getElementById("fixed-scroll-button");

window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
        scrollButton.classList.remove("hidden");
        scrollButton.classList.add("flex");
    } else {
        scrollButton.classList.add("hidden");
        scrollButton.classList.remove("flex");
    }
});

scrollButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// index page slider 1
const carouselBg = document.getElementById("carouselBg");
const carouselDots = document.querySelectorAll(".carousel-dot");

const images = [
    "/assets/images/index-page/slider1-1.jpg",
    "/assets/images/index-page/slider1-2.jpg"
];

let carouselIndex = 0;

function showCarousel(index) {
    carouselIndex = index;

    carouselBg.style.backgroundImage = `url(${images[index]})`;

    carouselDots.forEach(dot => {
        dot.firstElementChild.classList.remove("bg-white");
        dot.firstElementChild.classList.add("bg-transparent");
    });

    carouselDots[index].firstElementChild.classList.remove("bg-transparent");
    carouselDots[index].firstElementChild.classList.add("bg-white");
}

carouselDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showCarousel(index);
    });
});


// index page slider 2
const reviewSlider = document.getElementById("reviewSlider");
const reviewDots = document.querySelectorAll(".review-dot");
const review = reviewSlider.firstElementChild;
reviewSlider.appendChild(review.cloneNode(true));
reviewSlider.appendChild(review.cloneNode(true));

let currentIndex = 0;
function showReview(index) {
    currentIndex = index;
    reviewSlider.style.transform = `translateX(-${index * 100}%)`;
    reviewDots.forEach(dot => {
        dot.classList.remove("ring-1", "ring-gray-500", "ring-offset-4");
    });
    reviewDots[index].classList.add("ring-1", "ring-gray-500", "ring-offset-4");
}

reviewDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showReview(index);
    });
});
