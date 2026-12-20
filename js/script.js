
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
const heroTrack = document.querySelector(".hero-slides");

let currentSlide = 0;
let slideTimer;

if (heroTrack && heroSlides.length > 0) {

    const totalSlides = heroSlides.length;

    // Set the track and slide widths
    heroTrack.style.width = (totalSlides * 100) + "%";

    heroSlides.forEach(function (slide) {
        slide.style.flex = "0 0 " + (100 / totalSlides) + "%";
        slide.style.width = (100 / totalSlides) + "%";
    });

    function showSlide(index) {

        currentSlide = (index + totalSlides) % totalSlides;

        // Move the entire slideshow horizontally
        const movement = currentSlide * (100 / totalSlides);

        heroTrack.style.transform = "translateX(-" + movement + "%)";

        // Update active slide
        heroSlides.forEach(function (slide, i) {
            slide.classList.toggle("active", i === currentSlide);
        });

        // Update navigation dots
        slideDots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    // Automatic sliding every 5 seconds
    function startSlideshow() {

        clearInterval(slideTimer);

        slideTimer = setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    // Clickable navigation dots
    slideDots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {
            showSlide(index);
            startSlideshow();
        });

    });

    // Start slideshow
    showSlide(0);
    startSlideshow();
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
