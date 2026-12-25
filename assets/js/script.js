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