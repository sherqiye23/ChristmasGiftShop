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
