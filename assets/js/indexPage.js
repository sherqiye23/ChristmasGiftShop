// slider drag function
function enableSliderDrag(element, onNext, onPrev) {
    let startX = 0;
    let isDragging = false;

    element.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;

        startX = e.clientX;
        isDragging = true;
    });

    window.addEventListener("mouseup", (e) => {
        if (!isDragging) return;

        const distance = e.clientX - startX;

        if (distance < -50) {
            onNext();
        } else if (distance > 50) {
            onPrev();
        }

        isDragging = false;
    });
}

// Index page slider 1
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

    animateCarouselText();
}

carouselDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showCarousel(index);
    });
});

enableSliderDrag(
    carouselBg,
    () => showCarousel((carouselIndex + 1) % images.length),
    () => showCarousel((carouselIndex - 1 + images.length) % images.length)
);

function animateCarouselText() {
    const texts = document.querySelectorAll(".carousel-text");

    texts.forEach((text, index) => {
        const distance = index % 2 === 0 ? -80 : 80;

        text.animate([
            { transform: `translateX(${distance}px)` },
            { transform: "translateX(0)" }
        ], {
            duration: 700,
            easing: "ease-out"
        });
    });
}

// Index page slider 2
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

enableSliderDrag(
    reviewSlider,
    () => showReview((currentIndex + 1) % reviewDots.length),
    () => showReview((currentIndex - 1 + reviewDots.length) % reviewDots.length)
);