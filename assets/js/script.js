// sticky header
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

// active tab
const headerLinks = document.querySelectorAll(".header-link");
const currentPage = window.location.pathname.split("/").pop() || "index.html";

headerLinks.forEach(link => {
    if (link.pathname.split("/").pop() === currentPage) {
        link.classList.add("text-hoverRed");
    }
});

// hamburger menu
const hamburgerMenu = document.getElementById("hamburgerMenu");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = hamburgerMenu.querySelector("i");

hamburgerMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
});

// search input
const searchBox = document.getElementById("searchBox");
const closeSearch = document.getElementById("closeSearch");
const magnifying = document.getElementById("magnifying");

magnifying.addEventListener("click", () => {
    searchBox.classList.remove("hidden");
    magnifying.classList.add("hidden");
});

closeSearch.addEventListener("click", () => {
    searchBox.classList.add("hidden");
    magnifying.classList.remove("hidden");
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
