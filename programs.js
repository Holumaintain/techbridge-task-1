
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars", !isOpen);
                menuIcon.classList.toggle("fa-xmark", isOpen);
            }
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.classList.remove("fa-xmark");
                    menuIcon.classList.add("fa-bars");
                }
            });
        });
    }

    // PROGRAM FILTERS
    const filterButtons = document.querySelectorAll(".filter-button");
    const programCards = document.querySelectorAll(".program-detail-card");
    const emptyMessage = document.getElementById("filter-empty-message");

    if (filterButtons.length && programCards.length) {

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const selectedFilter = button.dataset.filter;
                let visibleCards = 0;

                // Update active filter button
                filterButtons.forEach(function (item) {
                    const isActive = item === button;

                    item.classList.toggle("active", isActive);
                    item.setAttribute("aria-pressed", String(isActive));
                });

                // Show matching program cards
                programCards.forEach(function (card) {

                    const shouldShow =
                        selectedFilter === "all" ||
                        card.dataset.program === selectedFilter;

                    card.hidden = !shouldShow;

                    if (shouldShow) {
                        visibleCards++;
                    }
                });

                // Show or hide empty results message
                if (emptyMessage) {
                    emptyMessage.hidden = visibleCards > 0;
                }
            });
        });
    }

    // AUTOMATIC FOOTER YEAR
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    console.log("TechBridge programs JavaScript loaded successfully.");

});
