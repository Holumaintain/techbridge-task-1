
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. INTERNSHIP TASK DATA
    // ==========================================

    const internshipTracks = {

        data: {
            name: "Data Analytics",

            description:
                "Learn to clean, analyse, visualise and interpret data through practical projects.",

            tasks: [

                {
                    number: 1,
                    title: "Data Cleaning Basics",
                    day: 1,
                    description:
                        "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
                    difficulty: "Beginner",
                    level: "beginner"
                },

                {
                    number: 2,
                    title: "Formulas & Pivot Tables",
                    day: 4,
                    description:
                        "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
                    difficulty: "Beginner",
                    level: "beginner"
                },

                {
                    number: 3,
                    title: "Data Visualization",
                    day: 8,
                    description:
                        "Create charts and a simple dashboard that communicate useful insights from a dataset.",
                    difficulty: "Beginner → Intermediate",
                    level: "transition"
                },

                {
                    number: 4,
                    title: "Introduction to SQL",
                    day: 11,
                    description:
                        "Practice basic SQL queries and use them to answer real-world questions about data.",
                    difficulty: "Beginner → Intermediate",
                    level: "transition"
                },

                {
                    number: 5,
                    title: "SQL Joins & Aggregations",
                    day: 15,
                    description:
                        "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyse information across multiple tables.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                },

                {
                    number: 6,
                    title: "Lookup Functions & Data Wrangling",
                    day: 19,
                    description:
                        "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                },

                {
                    number: 7,
                    title: "Mini Analysis Project",
                    day: 22,
                    description:
                        "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                },

                {
                    number: 8,
                    title: "Capstone Project",
                    day: 26,
                    description:
                        "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                }

            ]
        },


        web: {
            name: "Web Development",

            description:
                "Build practical web development skills by creating real-world website experiences and internship platform features.",

            tasks: [

                {
                    number: 1,
                    title: "Build the TechBridge Homepage",
                    day: 1,
                    description:
                        "Create the first version of the TechBridge website using HTML and CSS.",
                    difficulty: "Beginner",
                    level: "beginner"
                },

                {
                    number: 2,
                    title: "Build the TechBridge Programs Experience",
                    day: 4,
                    description:
                        "Create a Programs experience presenting TechBridge's available learning programs.",
                    difficulty: "Beginner",
                    level: "beginner"
                },

                {
                    number: 3,
                    title: "Build the Internship Tasks Experience",
                    day: 8,
                    description:
                        "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
                    difficulty: "Beginner → Intermediate",
                    level: "transition"
                },

                {
                    number: 4,
                    title: "Build an Interactive Internship Roadmap",
                    day: 11,
                    description:
                        "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
                    difficulty: "Beginner → Intermediate",
                    level: "transition"
                },

                {
                    number: 5,
                    title: "Build the Intern Registration Experience",
                    day: 15,
                    description:
                        "Create a professional registration and onboarding interface for TechBridge interns.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                },

                {
                    number: 6,
                    title: "Build the Task Submission System",
                    day: 19,
                    description:
                        "Create an interface through which interns can prepare and submit their task work.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                },

                {
                    number: 7,
                    title: "Build the Intern Dashboard",
                    day: 22,
                    description:
                        "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                },

                {
                    number: 8,
                    title: "Build the Complete TechBridge Internship Platform",
                    day: 26,
                    description:
                        "Combine the different components created during the internship into a complete TechBridge platform.",
                    difficulty: "Intermediate",
                    level: "intermediate"
                }

            ]
        }

    };


    // ==========================================
    // 2. SELECT PAGE ELEMENTS
    // ==========================================

    const trackButtons = document.querySelectorAll(
        ".roadmap-track-button"
    );

    const taskGrid = document.getElementById(
        "roadmap-task-grid"
    );

    const selectedTrackName = document.getElementById(
        "selected-track-name"
    );

    const selectedTrackDescription = document.getElementById(
        "selected-track-description"
    );

    const selectedTaskCount = document.getElementById(
        "selected-task-count"
    );

    const tasksTitle = document.getElementById(
        "roadmap-tasks-title"
    );

    const tasksSubtitle = document.getElementById(
        "roadmap-tasks-subtitle"
    );


    // ==========================================
    // 3. RENDER INTERNSHIP TASKS
    // ==========================================

    function renderTasks(trackKey) {

        const selectedTrack = internshipTracks[trackKey];

        if (!selectedTrack || !taskGrid) {
            return;
        }

        taskGrid.setAttribute("aria-busy", "true");

        const taskCards = selectedTrack.tasks.map(function (task) {

            return `
                <article class="roadmap-task-card">

                    <div class="roadmap-task-card-header">

                        <span class="roadmap-task-number">
                            TASK ${String(task.number).padStart(2, "0")}
                        </span>

                        <span class="roadmap-difficulty ${task.level}">
                            ${task.difficulty}
                        </span>

                    </div>


                    <div class="roadmap-task-card-content">

                        <span class="roadmap-task-day">
                            <span class="roadmap-day-dot"></span>
                            DAY ${task.day}
                        </span>

                        <h4>${task.title}</h4>

                        <p>${task.description}</p>

                    </div>


                    <div class="roadmap-task-card-footer">

                        <span>30-Day Internship</span>

                        <span class="roadmap-task-index">
                            ${task.number} / 8
                        </span>

                    </div>

                </article>
            `;

        }).join("");


        taskGrid.innerHTML = taskCards;

        taskGrid.setAttribute("aria-busy", "false");

    }


    // ==========================================
    // 4. UPDATE SELECTED TRACK
    // ==========================================

    function updateSelectedTrack(trackKey) {

        const selectedTrack = internshipTracks[trackKey];

        if (!selectedTrack) {
            return;
        }

        // Update selected track information.

        if (selectedTrackName) {
            selectedTrackName.textContent = selectedTrack.name;
        }

        if (selectedTrackDescription) {
            selectedTrackDescription.textContent =
                selectedTrack.description;
        }

        if (selectedTaskCount) {
            selectedTaskCount.textContent =
                selectedTrack.tasks.length;
        }

        if (tasksTitle) {
            tasksTitle.textContent =
                selectedTrack.name + " Tasks";
        }

        if (tasksSubtitle) {
            tasksSubtitle.textContent =
                "Explore the eight practical tasks in the " +
                selectedTrack.name +
                " internship track.";
        }


        // Update active track button.

        trackButtons.forEach(function (button) {

            const isSelected =
                button.dataset.track === trackKey;

            button.classList.toggle("active", isSelected);

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

        });


        // Render the selected track's tasks.

        renderTasks(trackKey);

    }


    // ==========================================
    // 5. TRACK SELECTION EVENT LISTENERS
    // ==========================================

    trackButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedTrack = button.dataset.track;

            if (internshipTracks[selectedTrack]) {
                updateSelectedTrack(selectedTrack);
            }

        });

    });


    // ==========================================
    // 6. MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById(
        "roadmap-menu-toggle"
    );

    const navLinks = document.getElementById(
        "roadmap-nav-links"
    );

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });


        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    // ==========================================
    // 7. AUTOMATIC COPYRIGHT YEAR
    // ==========================================

    const currentYear = document.getElementById(
        "roadmap-current-year"
    );

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // ==========================================
    // 8. INITIALISE DEFAULT TRACK
    // ==========================================

    updateSelectedTrack("data");

    console.log(
        "TechBridge interactive internship roadmap loaded successfully."
    );

});
