document.addEventListener("DOMContentLoaded", () => {
            "use strict";

            /* DASHBOARD CONFIGURATION */

            const INTERN_NAME = "Clement";
            const INTERN_TRACK = "Web Development";

            // Set this to the actual internship end date when confirmed.
            // Format: "2027-01-15T23:59:00"
            const INTERNSHIP_END_DATE = null;

            const TASK_STORAGE_KEY = "techbridge_dashboard_tasks";
            const THEME_STORAGE_KEY = "techbridge_dashboard_theme";

            const initialTasks = [{
                    id: 1,
                    title: "Internship Task 1",
                    description: "View the first assigned Web Development internship task, review its requirements and complete the practical activities.",
                    difficulty: "Beginner",
                    link: "tasks.html#task-1"
                },
                {
                    id: 2,
                    title: "Internship Task 2",
                    description: "Continue your Web Development learning journey by completing the second assigned internship task.",
                    difficulty: "Beginner",
                    link: "tasks.html#task-2"
                },
                {
                    id: 3,
                    title: "Internship Task 3",
                    description: "Work through the third assigned internship task and apply the concepts covered in your practical training.",
                    difficulty: "Intermediate",
                    link: "tasks.html#task-3"
                },
                {
                    id: 4,
                    title: "Internship Task 4",
                    description: "Complete the fourth assigned task and strengthen your practical Web Development skills.",
                    difficulty: "Intermediate",
                    link: "tasks.html#task-4"
                },
                {
                    id: 5,
                    title: "Internship Task 5",
                    description: "Review the fifth task requirements and demonstrate your understanding through practical implementation.",
                    difficulty: "Intermediate",
                    link: "tasks.html#task-5"
                },
                {
                    id: 6,
                    title: "Internship Task 6",
                    description: "Complete the sixth internship task and continue building your technical experience.",
                    difficulty: "Intermediate",
                    link: "tasks.html#task-6"
                },
                {
                    id: 7,
                    title: "Internship Task 7",
                    description: "Apply your accumulated knowledge to the seventh assigned Web Development task.",
                    difficulty: "Intermediate",
                    link: "tasks.html#task-7"
                },
                {
                    id: 8,
                    title: "Internship Task 8",
                    description: "Complete your final assigned internship task and review the progress you have made.",
                    difficulty: "Advanced",
                    link: "tasks.html#task-8"
                }
            ];

            const validStatuses = ["not-started", "in-progress", "completed"];

            let tasks = loadTasks();
            let activeFilter = "all";
            let activeTechnology = "nextjs";
            let celebrationShown = false;
            let toastTimeout = null;
            let countdownInterval = null;
            let lastFocusedElement = null;

            /* ELEMENT REFERENCES */

            const getElement = (id) => document.getElementById(id);

            const elements = {
                menuToggle: getElement("dashboard-menu-toggle"),
                navLinks: getElement("dashboard-nav-links"),

                themeToggle: getElement("dashboard-theme-toggle"),

                totalTasks: getElement("dashboard-total-tasks"),
                completedTasks: getElement("dashboard-completed-tasks"),
                remainingTasks: getElement("dashboard-remaining-tasks"),
                percentage: getElement("dashboard-progress-percentage"),

                progressBar: getElement("dashboard-progress-bar"),
                progressFill: getElement("dashboard-progress-fill"),
                progressSummary: getElement("dashboard-progress-summary"),
                progressLabel: getElement("dashboard-progress-label"),
                completedLabel: getElement("dashboard-progress-completed-label"),
                remainingLabel: getElement("dashboard-progress-remaining-label"),

                taskSearch: getElement("dashboard-task-search"),
                clearSearch: getElement("dashboard-clear-search"),
                taskFilters: getElement("dashboard-task-filters"),
                taskGrid: getElement("dashboard-task-grid"),
                taskEmpty: getElement("dashboard-task-empty"),
                resetFilters: getElement("dashboard-reset-filters"),

                continueTitle: getElement("dashboard-continue-title"),
                continueDescription: getElement("dashboard-continue-description"),
                continueButton: getElement("dashboard-continue-button"),

                countdownMessage: getElement("dashboard-countdown-message"),
                countdownDays: getElement("dashboard-countdown-days"),
                countdownHours: getElement("dashboard-countdown-hours"),
                countdownMinutes: getElement("dashboard-countdown-minutes"),

                modal: getElement("dashboard-task-modal"),
                modalTitle: getElement("dashboard-modal-title"),
                modalTaskTitle: getElement("dashboard-modal-task-title"),
                modalTaskNumber: getElement("dashboard-modal-task-number"),
                modalStatus: getElement("dashboard-modal-task-status"),
                modalDescription: getElement("dashboard-modal-description"),
                modalDifficulty: getElement("dashboard-modal-difficulty"),
                modalCompleteButton: getElement("dashboard-modal-complete-button"),
                modalClose: getElement("dashboard-modal-close"),
                modalCloseFooter: getElement("dashboard-modal-close-footer"),

                notificationButton: getElement("dashboard-notification-button"),
                notificationCount: getElement("dashboard-notification-count"),

                toast: getElement("dashboard-toast"),
                toastTitle: getElement("dashboard-toast-title"),
                toastMessage: getElement("dashboard-toast-message"),
                toastClose: getElement("dashboard-toast-close"),

                celebration: getElement("dashboard-celebration"),
                celebrationClose: getElement("dashboard-celebration-close"),

                technologyTabs: getElement("dashboard-technology-tabs"),
                technologyContent: getElement("dashboard-technology-content"),

                currentYear: getElement("dashboard-current-year"),

                welcomeName: getElement("welcome-intern-name"),
                profileName: getElement("profile-name"),
                profileCardName: getElement("dashboard-profile-card-name")
            };

            /* LOCAL STORAGE */

            function loadTasks() {
                let savedTasks = [];

                try {
                    const storedData = localStorage.getItem(TASK_STORAGE_KEY);

                    if (storedData) {
                        savedTasks = JSON.parse(storedData);
                    }
                } catch (error) {
                    console.warn("Could not read saved dashboard tasks:", error);
                }

                return initialTasks.map((task) => {
                    const savedTask = Array.isArray(savedTasks) ?
                        savedTasks.find((item) => item.id === task.id) :
                        null;

                    const savedStatus = savedTask?.status;

                    return {
                        ...task,
                        status: validStatuses.includes(savedStatus) ?
                            savedStatus : "not-started"
                    };
                });
            }

            function saveTasks() {
                try {
                    const dataToSave = tasks.map((task) => ({
                        id: task.id,
                        status: task.status
                    }));

                    localStorage.setItem(
                        TASK_STORAGE_KEY,
                        JSON.stringify(dataToSave)
                    );
                } catch (error) {
                    console.warn("Could not save dashboard progress:", error);

                    showToast(
                        "Progress not saved",
                        "Your browser may have disabled local storage."
                    );
                }
            }

            /* HELPERS */

            function escapeHTML(value) {
                return String(value).replace(/[&<>"']/g, (character) => {
                    const entities = {
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        '"': "&quot;",
                        "'": "&#039;"
                    };

                    return entities[character];
                });
            }

            function getStatusLabel(status) {
                const labels = {
                    "not-started": "Not Started",
                    "in-progress": "In Progress",
                    "completed": "Completed"
                };

                return labels[status] || "Not Started";
            }

            function getTaskCounts() {
                const completed = tasks.filter(
                    (task) => task.status === "completed"
                ).length;

                const inProgress = tasks.filter(
                    (task) => task.status === "in-progress"
                ).length;

                const notStarted = tasks.filter(
                    (task) => task.status === "not-started"
                ).length;

                return {
                    total: tasks.length,
                    completed,
                    inProgress,
                    notStarted,
                    remaining: tasks.length - completed,
                    percentage: tasks.length ?
                        Math.round((completed / tasks.length) * 100) : 0
                };
            }

            /* INTERN PROFILE */

            function setupProfile() {
                if (elements.welcomeName) {
                    elements.welcomeName.textContent = INTERN_NAME;
                }

                if (elements.profileName) {
                    elements.profileName.textContent = INTERN_NAME;
                }

                if (elements.profileCardName) {
                    elements.profileCardName.textContent = INTERN_NAME;
                }
            }

            /* TASK CARD GENERATION */

            function createTaskCard(task) {
                const statusLabel = getStatusLabel(task.status);

                const actionLabel = task.status === "completed" ?
                    "Reopen Task" :
                    "Mark Complete";

                const actionIcon = task.status === "completed" ?
                    "fa-rotate-left" :
                    "fa-check";

                const actionClass = task.status === "completed" ?
                    "dashboard-task-button is-completed" :
                    "dashboard-task-button";

                return `
            <article class="dashboard-task-card" data-task-id="${task.id}">

                <div class="dashboard-task-card-header">

                    <span class="dashboard-task-number">
                        TASK ${String(task.id).padStart(2, "0")}
                    </span>

                    <span class="dashboard-task-status ${task.status}">
                        ${statusLabel}
                    </span>

                </div>

                <div class="dashboard-task-card-content">

                    <h3 class="dashboard-task-title">
                        ${escapeHTML(task.title)}
                    </h3>

                    <p class="dashboard-task-description">
                        ${escapeHTML(task.description)}
                    </p>

                    <div class="dashboard-task-metadata">

                        <span>
                            <i class="fas fa-signal" aria-hidden="true"></i>
                            ${escapeHTML(task.difficulty)}
                        </span>

                        <span>
                            <i class="fas fa-code" aria-hidden="true"></i>
                            Web Development
                        </span>

                    </div>

                </div>

                <div class="dashboard-task-actions">

                    <button
                        type="button"
                        class="dashboard-task-details-button"
                        data-action="details"
                        data-task-id="${task.id}"
                    >
                        View Details
                        <i class="fas fa-arrow-right" aria-hidden="true"></i>
                    </button>

                    <button
                        type="button"
                        class="${actionClass}"
                        data-action="toggle"
                        data-task-id="${task.id}"
                        aria-label="${actionLabel}: ${escapeHTML(task.title)}"
                    >
                        <i class="fas ${actionIcon}" aria-hidden="true"></i>
                        ${actionLabel}
                    </button>

                </div>

            </article>
        `;
            }

            function renderTasks() {
                if (!elements.taskGrid) {
                    return;
                }

                const searchTerm = elements.taskSearch ?
                    elements.taskSearch.value.trim().toLowerCase() :
                    "";

                const filteredTasks = tasks.filter((task) => {
                    const matchesSearch =
                        task.title.toLowerCase().includes(searchTerm) ||
                        task.description.toLowerCase().includes(searchTerm) ||
                        `task ${task.id}`.includes(searchTerm);

                    const matchesFilter =
                        activeFilter === "all" ||
                        task.status === activeFilter;

                    return matchesSearch && matchesFilter;
                });

                if (filteredTasks.length === 0) {
                    elements.taskGrid.innerHTML = "";
                    elements.taskEmpty.hidden = false;
                } else {
                    elements.taskGrid.innerHTML = filteredTasks
                        .map(createTaskCard)
                        .join("");

                    elements.taskEmpty.hidden = true;
                }

                elements.taskGrid.setAttribute("aria-busy", "false");

                updateFilterCounts();
            }

            /* TASK FILTERS AND SEARCH */

            function updateFilterCounts() {
                if (!elements.taskFilters) {
                    return;
                }

                const counts = getTaskCounts();

                const filterButtons = elements.taskFilters.querySelectorAll(
                    "[data-filter]"
                );

                filterButtons.forEach((button) => {
                    const filter = button.dataset.filter;

                    const count = {
                        all: counts.total,
                        completed: counts.completed,
                        "in-progress": counts.inProgress,
                        "not-started": counts.notStarted
                    }[filter];

                    const countElement = button.querySelector(
                        "[data-filter-count]"
                    );

                    if (countElement) {
                        countElement.textContent = count;
                    }

                    button.setAttribute(
                        "aria-pressed",
                        String(activeFilter === filter)
                    );

                    button.classList.toggle(
                        "active",
                        activeFilter === filter
                    );
                });

                const allCount = getElement("dashboard-filter-all-count");

                if (allCount) {
                    allCount.textContent = counts.total;
                }
            }

            function setupTaskFilters() {
                if (elements.taskFilters) {
                    elements.taskFilters.addEventListener("click", (event) => {
                        const button = event.target.closest("[data-filter]");

                        if (!button) {
                            return;
                        }

                        const filter = button.dataset.filter;

                        if (!["all", ...validStatuses].includes(filter)) {
                            return;
                        }

                        activeFilter = filter;
                        renderTasks();
                    });
                }

                if (elements.taskSearch) {
                    elements.taskSearch.addEventListener("input", () => {
                        if (elements.clearSearch) {
                            elements.clearSearch.hidden =
                                elements.taskSearch.value.length === 0;
                        }

                        renderTasks();
                    });
                }

                if (elements.clearSearch) {
                    elements.clearSearch.addEventListener("click", () => {
                        elements.taskSearch.value = "";
                        elements.clearSearch.hidden = true;

                        renderTasks();
                        elements.taskSearch.focus();
                    });
                }

                if (elements.resetFilters) {
                    elements.resetFilters.addEventListener("click", resetFilters);
                }
            }

            function resetFilters() {
                activeFilter = "all";

                if (elements.taskSearch) {
                    elements.taskSearch.value = "";
                }

                if (elements.clearSearch) {
                    elements.clearSearch.hidden = true;
                }

                renderTasks();
            }

            /* LIVE PROGRESS UPDATES */

            function updateProgress(allowCelebration = false) {
                const counts = getTaskCounts();

                if (elements.totalTasks) {
                    elements.totalTasks.textContent = counts.total;
                }

                if (elements.completedTasks) {
                    elements.completedTasks.textContent = counts.completed;
                }

                if (elements.remainingTasks) {
                    elements.remainingTasks.textContent = counts.remaining;
                }

                if (elements.percentage) {
                    elements.percentage.textContent = `${counts.percentage}%`;
                }

                if (elements.progressFill) {
                    elements.progressFill.style.width = `${counts.percentage}%`;
                }

                if (elements.progressBar) {
                    elements.progressBar.setAttribute(
                        "aria-valuenow",
                        counts.percentage
                    );
                }

                if (elements.progressLabel) {
                    elements.progressLabel.textContent = `${counts.percentage}%`;
                }

                if (elements.progressSummary) {
                    elements.progressSummary.textContent =
                        `You have completed ${counts.completed} out of ${counts.total} tasks.`;
                }

                if (elements.completedLabel) {
                    elements.completedLabel.textContent =
                        `${counts.completed} of ${counts.total} tasks completed`;
                }

                if (elements.remainingLabel) {
                    elements.remainingLabel.textContent =
                        `${counts.remaining} tasks remaining`;
                }

                updateFilterCounts();
                updateContinueTask();
                updateNotifications();

                if (
                    allowCelebration &&
                    counts.completed === counts.total &&
                    counts.total > 0 &&
                    !celebrationShown
                ) {
                    celebrationShown = true;
                    showCelebration();
                }
            }

            /* CONTINUE TASK */

            function getNextTask() {
                return tasks.find(
                    (task) => task.status !== "completed"
                );
            }

            function updateContinueTask() {
                const nextTask = getNextTask();

                if (!elements.continueTitle ||
                    !elements.continueDescription ||
                    !elements.continueButton) {
                    return;
                }

                if (!nextTask) {
                    elements.continueTitle.textContent =
                        "Congratulations! All tasks completed.";

                    elements.continueDescription.textContent =
                        "You have completed all eight internship tasks. Explore the Challenge Hub to keep developing your skills.";

                    elements.continueButton.innerHTML = `
                Explore Challenges
                <i class="fas fa-arrow-right" aria-hidden="true"></i>
            `;

                    elements.continueButton.dataset.destination = "challenges.html";

                    return;
                }

                elements.continueTitle.textContent =
                    `Ready for ${nextTask.title}?`;

                elements.continueDescription.textContent =
                    nextTask.status === "in-progress" ?
                    "Continue working on your current task." :
                    "Start your next internship task and keep making progress.";

                elements.continueButton.innerHTML = `
            Continue Task
            <i class="fas fa-arrow-right" aria-hidden="true"></i>
        `;

                elements.continueButton.dataset.destination = nextTask.link;
            }

            function setupContinueTask() {
                if (!elements.continueButton) {
                    return;
                }

                elements.continueButton.addEventListener("click", () => {
                    const destination =
                        elements.continueButton.dataset.destination;

                    if (destination) {
                        window.location.href = destination;
                    }
                });
            }

            /* TASK STATUS MANAGEMENT */

            function updateTaskStatus(taskId, newStatus) {
                const task = tasks.find(
                    (item) => item.id === Number(taskId)
                );

                if (!task || !validStatuses.includes(newStatus)) {
                    return;
                }

                const previousStatus = task.status;

                if (previousStatus === newStatus) {
                    return;
                }

                task.status = newStatus;

                saveTasks();
                renderTasks();
                updateProgress(true);

                if (newStatus === "completed") {
                    showToast(
                        "Task Completed!",
                        `${task.title} has been marked as completed.`
                    );
                } else if (newStatus === "in-progress") {
                    showToast(
                        "Task Updated",
                        `${task.title} is now in progress.`
                    );
                } else {
                    showToast(
                        "Task Reopened",
                        `${task.title} has been moved to Not Started.`
                    );
                }

                if (
                    elements.modal &&
                    !elements.modal.hidden &&
                    Number(elements.modal.dataset.taskId) === task.id
                ) {
                    populateModal(task);
                }
            }

            function setupTaskActions() {
                if (!elements.taskGrid) {
                    return;
                }

                elements.taskGrid.addEventListener("click", (event) => {
                    const button = event.target.closest("[data-action]");

                    if (!button) {
                        return;
                    }

                    const taskId = Number(button.dataset.taskId);
                    const action = button.dataset.action;

                    const task = tasks.find(
                        (item) => item.id === taskId
                    );

                    if (!task) {
                        return;
                    }

                    if (action === "details") {
                        openTaskModal(task);
                    }

                    if (action === "toggle") {
                        const newStatus = task.status === "completed" ?
                            "not-started" :
                            "completed";

                        updateTaskStatus(task.id, newStatus);
                    }
                });
            }

            /* TASK DETAILS MODAL */

            function populateModal(task) {
                if (!task) {
                    return;
                }

                elements.modal.dataset.taskId = task.id;

                if (elements.modalTitle) {
                    elements.modalTitle.textContent = "Task Details";
                }

                if (elements.modalTaskTitle) {
                    elements.modalTaskTitle.textContent = task.title;
                }

                if (elements.modalTaskNumber) {
                    elements.modalTaskNumber.textContent =
                        `TASK ${String(task.id).padStart(2, "0")}`;
                }

                if (elements.modalDescription) {
                    elements.modalDescription.textContent = task.description;
                }

                if (elements.modalDifficulty) {
                    elements.modalDifficulty.textContent = task.difficulty;
                }

                if (elements.modalStatus) {
                    elements.modalStatus.textContent =
                        getStatusLabel(task.status);

                    elements.modalStatus.className =
                        `dashboard-modal-task-status ${task.status}`;
                }

                if (elements.modalCompleteButton) {
                    elements.modalCompleteButton.innerHTML =
                        task.status === "completed" ?
                        'Reopen Task <i class="fas fa-rotate-left" aria-hidden="true"></i>' :
                        'Mark as Completed <i class="fas fa-check" aria-hidden="true"></i>';

                    elements.modalCompleteButton.dataset.taskId = task.id;
                }
            }

            function openTaskModal(task) {
                if (!elements.modal) {
                    return;
                }

                lastFocusedElement = document.activeElement;

                populateModal(task);

                elements.modal.hidden = false;
                elements.modal.setAttribute("aria-hidden", "false");

                document.body.classList.add("dashboard-modal-open");

                if (elements.modalClose) {
                    elements.modalClose.focus();
                }
            }

            function closeTaskModal() {
                if (!elements.modal || elements.modal.hidden) {
                    return;
                }

                elements.modal.hidden = true;
                elements.modal.setAttribute("aria-hidden", "true");

                document.body.classList.remove("dashboard-modal-open");

                if (lastFocusedElement) {
                    lastFocusedElement.focus();
                }
            }

            function setupTaskModal() {
                if (elements.modalClose) {
                    elements.modalClose.addEventListener(
                        "click",
                        closeTaskModal
                    );
                }

                if (elements.modalCloseFooter) {
                    elements.modalCloseFooter.addEventListener(
                        "click",
                        closeTaskModal
                    );
                }

                if (elements.modal) {
                    elements.modal.addEventListener("click", (event) => {
                        if (event.target === elements.modal) {
                            closeTaskModal();
                        }
                    });
                }

                if (elements.modalCompleteButton) {
                    elements.modalCompleteButton.addEventListener(
                        "click",
                        () => {
                            const taskId = Number(
                                elements.modalCompleteButton.dataset.taskId
                            );

                            const task = tasks.find(
                                (item) => item.id === taskId
                            );

                            if (!task) {
                                return;
                            }

                            const newStatus = task.status === "completed" ?
                                "not-started" :
                                "completed";

                            updateTaskStatus(taskId, newStatus);
                        }
                    );
                }

                document.addEventListener("keydown", (event) => {
                    if (event.key === "Escape") {
                        closeTaskModal();
                        closeCelebration();
                    }
                });
            }

            /* NOTIFICATIONS */

            function showToast(title, message) {
                if (!elements.toast) {
                    return;
                }

                if (toastTimeout) {
                    clearTimeout(toastTimeout);
                }

                if (elements.toastTitle) {
                    elements.toastTitle.textContent = title;
                }

                if (elements.toastMessage) {
                    elements.toastMessage.textContent = message;
                }

                elements.toast.hidden = false;

                toastTimeout = setTimeout(() => {
                    elements.toast.hidden = true;
                }, 4500);
            }

            function setupToast() {
                if (elements.toastClose) {
                    elements.toastClose.addEventListener("click", () => {
                        elements.toast.hidden = true;

                        if (toastTimeout) {
                            clearTimeout(toastTimeout);
                        }
                    });
                }
            }

            /* INDICATOR */

            function updateNotifications() {
                const count = tasks.filter(
                    (task) => task.status === "in-progress"
                ).length;

                if (!elements.notificationCount) {
                    return;
                }

                elements.notificationCount.textContent = count;
                elements.notificationCount.hidden = count === 0;
            }

            function setupNotifications() {
                if (!elements.notificationButton) {
                    return;
                }

                elements.notificationButton.addEventListener("click", () => {
                    const counts = getTaskCounts();

                    showToast(
                        "Your Internship Overview",
                        `${counts.completed} completed, ${counts.inProgress} in progress and ${counts.notStarted} not started.`
                    );
                });
            }

            /* COMPLETION CELEBRATION */

            function showCelebration() {
                if (!elements.celebration) {
                    return;
                }

                elements.celebration.hidden = false;
                elements.celebration.setAttribute("aria-hidden", "false");

                document.body.classList.add("dashboard-modal-open");

                if (elements.celebrationClose) {
                    elements.celebrationClose.focus();
                }
            }

            function closeCelebration() {
                if (!elements.celebration || elements.celebration.hidden) {
                    return;
                }

                elements.celebration.hidden = true;
                elements.celebration.setAttribute("aria-hidden", "true");

                if (!elements.modal ||
                    elements.modal.hidden
                ) {
                    document.body.classList.remove("dashboard-modal-open");
                }
            }

            function setupCelebration() {
                if (elements.celebrationClose) {
                    elements.celebrationClose.addEventListener(
                        "click",
                        closeCelebration
                    );
                }

                if (elements.celebration) {
                    elements.celebration.addEventListener("click", (event) => {
                        if (event.target === elements.celebration) {
                            closeCelebration();
                        }
                    });
                }
            }

            /* DARK AND LIGHT MODE */

            function applyTheme(theme) {
                const isDark = theme === "dark";

                document.body.classList.toggle("dashboard-dark", isDark);

                if (elements.themeToggle) {
                    elements.themeToggle.setAttribute(
                        "aria-pressed",
                        String(isDark)
                    );

                    elements.themeToggle.setAttribute(
                        "aria-label",
                        isDark ? "Switch to light mode" : "Switch to dark mode"
                    );

                    elements.themeToggle.innerHTML = isDark ?
                        '<i class="fas fa-sun" aria-hidden="true"></i><span>Light Mode</span>' :
                        '<i class="fas fa-moon" aria-hidden="true"></i><span>Dark Mode</span>';
                }

                try {
                    localStorage.setItem(THEME_STORAGE_KEY, theme);
                } catch (error) {
                    console.warn("Could not save dashboard theme:", error);
                }
            }

            function setupTheme() {
                let savedTheme = "light";

                try {
                    savedTheme =
                        localStorage.getItem(THEME_STORAGE_KEY) || "light";
                } catch (error) {
                    console.warn("Could not read dashboard theme:", error);
                }

                applyTheme(savedTheme === "dark" ? "dark" : "light");

                if (elements.themeToggle) {
                    elements.themeToggle.addEventListener("click", () => {
                        const isDark = document.body.classList.contains(
                            "dashboard-dark"
                        );

                        applyTheme(isDark ? "light" : "dark");
                    });
                }
            }

            /* MOBILE NAVIGATION */

            function setupMobileNavigation() {
                const menuToggle = document.getElementById("dashboard-menu-toggle");
                const navLinks = document.getElementById("dashboard-nav-links");

                if (!menuToggle || !navLinks) {
                    console.warn("Dashboard mobile navigation elements not found.");
                    return;
                }

                function closeNavigation() {
                    navLinks.classList.remove("active");

                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.setAttribute("aria-label", "Open navigation menu");

                    const menuIcon = menuToggle.querySelector("i");

                    if (menuIcon) {
                        menuIcon.classList.remove("fa-xmark");
                        menuIcon.classList.add("fa-bars");
                    }
                }

                menuToggle.addEventListener("click", function(event) {
                    event.stopPropagation();

                    const isOpen = navLinks.classList.toggle("active");

                    menuToggle.setAttribute("aria-expanded", String(isOpen));
                    menuToggle.setAttribute(
                        "aria-label",
                        isOpen ? "Close navigation menu" : "Open navigation menu"
                    );

                    const menuIcon = menuToggle.querySelector("i");

                    if (menuIcon) {
                        menuIcon.classList.toggle("fa-bars", !isOpen);
                        menuIcon.classList.toggle("fa-xmark", isOpen);
                    }
                });

                navLinks.querySelectorAll("a").forEach(function(link) {
                    link.addEventListener("click", closeNavigation);
                });

                document.addEventListener("click", function(event) {
                    if (!navLinks.contains(event.target) &&
                        !menuToggle.contains(event.target)
                    ) {
                        closeNavigation();
                    }
                });

                document.addEventListener("keydown", function(event) {
                    if (
                        event.key === "Escape" &&
                        navLinks.classList.contains("active")
                    ) {
                        closeNavigation();
                    }
                });

                console.log("TechBridge dashboard mobile navigation initialized.");
            }

            /* DASHBOARD SIDEBAR NAVIGATION */

            function setupSidebarNavigation() {
                const sideLinks = document.querySelectorAll(
                    ".dashboard-side-link[href^='#']"
                );

                sideLinks.forEach((link) => {
                    link.addEventListener("click", () => {
                        sideLinks.forEach((item) => {
                            item.classList.remove("active");
                        });

                        link.classList.add("active");
                    });
                });
            }

            /* TECHNOLOGY EXPLORER */

            const technologies = {
                nextjs: {
                    name: "Next.js",
                    category: "React Framework",
                    description: "Next.js is a React framework for building fast, modern web applications. It adds features such as routing, server-side rendering, static generation and API capabilities.",
                    details: [
                        "Built on React",
                        "File-based routing",
                        "Server-side rendering",
                        "Static site generation",
                        "Optimised performance"
                    ],
                    uses: "Useful for production websites, dashboards, e-commerce platforms and full-stack web applications."
                },

                vue: {
                    name: "Vue.js",
                    category: "JavaScript Framework",
                    description: "Vue.js is a progressive JavaScript framework used to build interactive user interfaces. It offers a component-based approach and a flexible development experience.",
                    details: [
                        "Component-based architecture",
                        "Reactive data binding",
                        "Single-file components",
                        "Vue Router",
                        "Pinia state management"
                    ],
                    uses: "Useful for interactive websites, single-page applications and reusable user interface components."
                },

                angular: {
                    name: "Angular",
                    category: "Web Application Framework",
                    description: "Angular is a TypeScript-based framework for building structured and scalable web applications. It provides an integrated development environment with routing, forms and dependency injection.",
                    details: [
                        "TypeScript development",
                        "Component architecture",
                        "Dependency injection",
                        "Built-in routing",
                        "Reactive forms"
                    ],
                    uses: "Useful for large-scale business applications, enterprise dashboards and complex web platforms."
                },

                backend: {
                    name: "Backend Development",
                    category: "Server-Side Development",
                    description: "Backend development powers the server-side operations of a website or application. It manages application logic, data, authentication, APIs and communication with databases.",
                    details: [
                        "Server-side programming",
                        "REST API development",
                        "Database integration",
                        "User authentication",
                        "Application security"
                    ],
                    uses: "Backend development connects the frontend interface to the data and services that make an application work."
                }
            };

            function renderTechnology(key) {
                if (!elements.technologyContent) {
                    return;
                }

                const technology = technologies[key];

                if (!technology) {
                    return;
                }

                elements.technologyContent.innerHTML = `
            <div class="dashboard-technology-panel">

                <div class="dashboard-technology-panel-header">
                    <span class="dashboard-technology-badge">
                        ${escapeHTML(technology.category)}
                    </span>

                    <h3>${escapeHTML(technology.name)}</h3>
                </div>

                <p class="dashboard-technology-description">
                    ${escapeHTML(technology.description)}
                </p>

                <div class="dashboard-technology-details">

                    <h4>Key Features</h4>

                    <ul class="dashboard-technology-list">
                        ${technology.details.map((detail) => `
                            <li>
                                <i class="fas fa-check-circle" aria-hidden="true"></i>
                                ${escapeHTML(detail)}
                            </li>
                        `).join("")}
                    </ul>

                </div>

                <div class="dashboard-technology-note">
                    <strong>Where it is used</strong>

                    <p>${escapeHTML(technology.uses)}</p>
                </div>

            </div>
        `;

        if (elements.technologyTabs) {
            const tabs = elements.technologyTabs.querySelectorAll(
                "[data-technology]"
            );

            tabs.forEach((tab) => {
                const isActive = tab.dataset.technology === key;

                tab.classList.toggle("active", isActive);

                tab.setAttribute(
                    "aria-selected",
                    String(isActive)
                );

                tab.setAttribute(
                    "tabindex",
                    isActive ? "0" : "-1"
                );
            });
        }

        activeTechnology = key;

        if (elements.technologyContent) {
            const activeTab = elements.technologyTabs?.querySelector(
                `[data-technology="${key}"]`
            );

            if (activeTab) {
                elements.technologyContent.setAttribute(
                    "aria-labelledby",
                    activeTab.id
                );
            }
        }
    }

    function setupTechnologyExplorer() {
        if (!elements.technologyTabs) {
            return;
        }

        elements.technologyTabs.addEventListener("click", (event) => {
            const tab = event.target.closest("[data-technology]");

            if (!tab) {
                return;
            }

            renderTechnology(tab.dataset.technology);
        });

        elements.technologyTabs.addEventListener("keydown", (event) => {
            const tab = event.target.closest("[data-technology]");

            if (!tab) {
                return;
            }

            const tabs = Array.from(
                elements.technologyTabs.querySelectorAll(
                    "[data-technology]"
                )
            );

            const currentIndex = tabs.indexOf(tab);

            let nextIndex = currentIndex;

            if (event.key === "ArrowRight") {
                nextIndex = (currentIndex + 1) % tabs.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
            } else if (event.key === "Home") {
                nextIndex = 0;
            } else if (event.key === "End") {
                nextIndex = tabs.length - 1;
            } else {
                return;
            }

            event.preventDefault();

            tabs[nextIndex].focus();
            renderTechnology(tabs[nextIndex].dataset.technology);
        });

        renderTechnology(activeTechnology);
    }

    /* INTERNSHIP COUNTDOWN */

    function updateCountdown() {
        if (!INTERNSHIP_END_DATE) {
            if (elements.countdownMessage) {
                elements.countdownMessage.textContent =
                    "Your internship deadline will appear here once the official end date is configured.";
            }

            if (elements.countdownDays) {
                elements.countdownDays.textContent = "--";
            }

            if (elements.countdownHours) {
                elements.countdownHours.textContent = "--";
            }

            if (elements.countdownMinutes) {
                elements.countdownMinutes.textContent = "--";
            }

            if (countdownInterval) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }

            return;
        }

        const deadline = new Date(INTERNSHIP_END_DATE).getTime();

        if (Number.isNaN(deadline)) {
            if (elements.countdownMessage) {
                elements.countdownMessage.textContent =
                    "The configured internship end date is invalid.";
            }

            return;
        }

        const difference = deadline - Date.now();

        if (difference <= 0) {
            if (elements.countdownMessage) {
                elements.countdownMessage.textContent =
                    "Your internship countdown has ended. Thank you for learning with TechBridge!";
            }

            elements.countdownDays.textContent = "0";
            elements.countdownHours.textContent = "0";
            elements.countdownMinutes.textContent = "0";

            if (countdownInterval) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }

            return;
        }

        const totalMinutes = Math.floor(
            difference / (1000 * 60)
        );

        const days = Math.floor(totalMinutes / (60 * 24));
        const hours = Math.floor((totalMinutes % 1440) / 60);
        const minutes = totalMinutes % 60;

        if (elements.countdownDays) {
            elements.countdownDays.textContent = days;
        }

        if (elements.countdownHours) {
            elements.countdownHours.textContent = hours;
        }

        if (elements.countdownMinutes) {
            elements.countdownMinutes.textContent = minutes;
        }

        if (elements.countdownMessage) {
            elements.countdownMessage.textContent =
                "Time remaining until your internship ends.";
        }
    }

    function setupCountdown() {
        updateCountdown();

        if (INTERNSHIP_END_DATE) {
            countdownInterval = setInterval(updateCountdown, 60000);
        }
    }

    /* FOOTER YEAR */

    function updateFooterYear() {
        if (elements.currentYear) {
            elements.currentYear.textContent =
                new Date().getFullYear();
        }
    }

    /* INITIALISE DASHBOARD */

    function initialiseDashboard() {
        setupMobileNavigation();
        setupProfile();
        setupSidebarNavigation();

        setupTheme();

        setupTaskFilters();
        setupTaskActions();
        setupTaskModal();
        setupContinueTask();

        setupToast();
        setupNotifications();
        setupCelebration();

        setupTechnologyExplorer();
        setupCountdown();

        updateFooterYear();

        renderTasks();
        updateProgress(false);
    }

    initialiseDashboard();
});