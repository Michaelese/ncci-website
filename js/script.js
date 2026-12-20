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

        menuToggle.setAttribute(
            "aria-expanded",
            mainNav.classList.contains("open")
        );
    });
}

// Dropdown menus: clicking the heading opens the submenu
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
