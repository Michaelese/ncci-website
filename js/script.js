
// NCCI WEBSITE JAVASCRIPT

// Update copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");

        const isOpen = mainNav.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// Mobile dropdown navigation
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(function (item) {
    const link = item.querySelector(":scope > a");
    const dropdown = item.querySelector(".dropdown");

    if (link && dropdown) {
        link.addEventListener("click", function (event) {
            if (window.innerWidth <= 850) {
                if (!item.classList.contains("open")) {
                    event.preventDefault();

                    navItems.forEach(function (otherItem) {
                        if (otherItem !== item) {
                            otherItem.classList.remove("open");
                        }
                    });

                    item.classList.add("open");
                }
            }
        });
    }
});

