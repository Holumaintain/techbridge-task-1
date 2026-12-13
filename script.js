
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. SHARED MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            });

        });

    }


    // ==========================================
    // 2. PROGRAM PAGE FILTERING
    // ==========================================

    const filterButtons = document.querySelectorAll(".filter-button");

    const programCards = document.querySelectorAll(
        ".program-detail-card"
    );

    const emptyMessage = document.getElementById(
        "filter-empty-message"
    );

    if (filterButtons.length && programCards.length) {

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const selectedFilter = button.dataset.filter;

                let visibleCards = 0;

                filterButtons.forEach(function (item) {

                    const isActive = item === button;

                    item.classList.toggle("active", isActive);

                    item.setAttribute(
                        "aria-pressed",
                        String(isActive)
                    );

                });

                programCards.forEach(function (card) {

                    const shouldShow =
                        selectedFilter === "all" ||
                        card.dataset.program === selectedFilter;

                    card.hidden = !shouldShow;

                    if (shouldShow) {
                        visibleCards++;
                    }

                });

                if (emptyMessage) {
                    emptyMessage.hidden = visibleCards !== 0;
                }

            });

        });

    }


    // ==========================================
    // 3. TASK PAGE FILTERING
    // ==========================================

    const taskCards = document.querySelectorAll(".task-card");

    const filterClasses = {
        "filter-all": null,
        "filter-beginner": "difficulty-beginner-card",
        "filter-transition": "difficulty-transition-card",
        "filter-intermediate": "difficulty-intermediate-card",
        "filter-advanced": "difficulty-advanced-card"
    };

    const taskFilterInputs = Object.keys(filterClasses)
        .map(function (id) {
            return document.getElementById(id);
        })
        .filter(Boolean);

    function applyTaskFilter(selectedFilter) {

        if (!taskCards.length) return;

        const requiredClass = filterClasses[selectedFilter];

        taskCards.forEach(function (card) {

            const shouldShow =
                !requiredClass ||
                card.classList.contains(requiredClass);

            card.style.display = shouldShow ? "" : "none";

        });

    }

    taskFilterInputs.forEach(function (input) {

        input.addEventListener("change", function () {

            if (input.checked) {
                applyTaskFilter(input.id);
            }

        });

    });

    const selectedTaskFilter = taskFilterInputs.find(
        function (input) {
            return input.checked;
        }
    );

    if (selectedTaskFilter) {
        applyTaskFilter(selectedTaskFilter.id);
    }


    // ==========================================
    // 4. INTERACTIVE TASK TIMELINE
    // ==========================================

    const timelineLinks = document.querySelectorAll(
        '.internship-timeline a[href^="#task-"]'
    );

    const taskSections = Array.from(timelineLinks)
        .map(function (link) {

            const targetId = link.getAttribute("href");

            return document.querySelector(targetId);

        })
        .filter(Boolean);

    function setActiveTimelineLink(sectionId) {

        timelineLinks.forEach(function (link) {

            const isActive =
                link.getAttribute("href") === "#" + sectionId;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    if ("IntersectionObserver" in window && taskSections.length) {

        const timelineObserver = new IntersectionObserver(

            function (entries) {

                const visibleSections = entries
                    .filter(function (entry) {
                        return entry.isIntersecting;
                    })
                    .sort(function (a, b) {
                        return b.intersectionRatio - a.intersectionRatio;
                    });

                if (visibleSections.length) {

                    setActiveTimelineLink(
                        visibleSections[0].target.id
                    );

                }

            },

            {
                root: null,
                rootMargin: "-20% 0px -55% 0px",
                threshold: [0, 0.25, 0.5, 0.75]
            }

        );

        taskSections.forEach(function (section) {
            timelineObserver.observe(section);
        });

    }


    // ==========================================
    // 5. TASK VIEW BUTTON ACCESSIBILITY
    // ==========================================

    document.querySelectorAll(".task-view-button").forEach(
        function (button) {

            const href = button.getAttribute("href");

            if (href && href.startsWith("#")) {

                button.addEventListener("click", function () {

                    const target = document.querySelector(href);

                    if (target) {

                        target.setAttribute("tabindex", "-1");

                        target.addEventListener(
                            "blur",
                            function () {
                                target.removeAttribute("tabindex");
                            },
                            { once: true }
                        );

                        target.focus({ preventScroll: true });

                    }

                });

            }

        }
    );


    // ==========================================
    // 6. DYNAMIC FOOTER COPYRIGHT YEAR
    // ==========================================

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Also supports the homepage's original year element.
    const homeYear = document.getElementById("year");

    if (homeYear) {
        homeYear.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 7. PAGE INITIALISATION
    // ==========================================

    if (programCards.length) {
        console.log(
            "TechBridge Programs JavaScript loaded successfully."
        );
    }

    if (taskCards.length) {
        console.log(
            "TechBridge Task 3 JavaScript loaded successfully."
        );
    }

    if (!programCards.length && !taskCards.length) {
        console.log(
            "TechBridge shared JavaScript loaded successfully."
        );
    }

});
