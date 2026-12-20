
// =====================================
// NCCI WEBSITE JAVASCRIPT
// =====================================

// UPDATE COPYRIGHT YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// MOBILE MENU TOGGLE
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}


// DROPDOWN MENUS
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function (item) {
    const link = item.querySelector(":scope > a");
    const dropdown = item.querySelector(".dropdown");

    if (link && dropdown) {
        link.addEventListener("click", function (event) {
            event.preventDefault();

            const isOpen = item.classList.contains("open");

            navItems.forEach(function (otherItem) {
                otherItem.classList.remove("open");
            });

            if (!isOpen) {
                item.classList.add("open");
            }
        });
    }
});


// =====================================
// HOMEPAGE FIVE-SLIDE SLIDESHOW
// =====================================

const heroSlides = document.querySelectorAll(".hero-slide");
const slideDots = document.querySelectorAll(".slide-dot");

let currentSlide = 0;
let slideTimer;

function showSlide(index) {

    if (!heroSlides.length) return;

    // Keep index within the available slides
    currentSlide = (index + heroSlides.length) % heroSlides.length;

    // Hide all slides
    heroSlides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    // Remove active state from all dots
    slideDots.forEach(function (dot) {
        dot.classList.remove("active");
    });

    // Show selected slide
    heroSlides[currentSlide].classList.add("active");

    // Highlight matching dot
    if (slideDots[currentSlide]) {
        slideDots[currentSlide].classList.add("active");
    }
}


// AUTOMATIC SLIDE ROTATION
function startSlideshow() {

    clearInterval(slideTimer);

    slideTimer = setInterval(function () {
        showSlide(currentSlide + 1);
    }, 5000);
}


// CLICKABLE SLIDE DOTS
slideDots.forEach(function (dot, index) {

    dot.addEventListener("click", function () {

        showSlide(index);

        // Restart timer after manual selection
        startSlideshow();

    });

});


// START SLIDESHOW
if (heroSlides.length > 0) {

    showSlide(0);

    startSlideshow();

}
