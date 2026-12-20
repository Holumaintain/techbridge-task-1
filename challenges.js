/* =========================================================
   TECHBRIDGE CHALLENGE HUB
   File: challenges.js
   Features:
   - Mobile navigation
   - Track filtering
   - Difficulty filtering
   - Challenge search
   - Dynamic result count
   - Challenge details modal
   - Reset filters
   - Accessibility and keyboard support
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =====================================================
       1. MOBILE NAVIGATION
    ===================================================== */

  const menuToggle = document.getElementById("challenge-menu-toggle");
  const navLinks = document.getElementById("challenge-nav-links");

  if (menuToggle && navLinks) {
    const menuIcon = menuToggle.querySelector("i");

    const closeNavigation = () => {
      navLinks.classList.remove("active");
      navLinks.classList.remove("open");

      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");

      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");
      }
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

      if (isExpanded) {
        closeNavigation();
      } else {
        navLinks.classList.add("active");
        navLinks.classList.add("open");

        menuToggle.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        if (menuIcon) {
          menuIcon.classList.remove("fa-bars");
          menuIcon.classList.remove("fa-times");
          menuIcon.classList.add("fa-xmark");
        }
      }
    });

    // Close navigation after selecting a link.
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });

    // Close navigation when clicking outside it.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu =
        navLinks.contains(event.target) || menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeNavigation();
      }
    });

    // Close navigation when the screen returns to desktop size.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeNavigation();
      }
    });
  }

  /* =====================================================
       2. COPYRIGHT YEAR
    ===================================================== */

  const currentYear = document.getElementById("challenge-current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* =====================================================
       3. CHALLENGE DATA
    ===================================================== */

  const challengeData = {
    sales: {
      title: "Sales Performance Analysis",
      track: "Data Analytics",
      difficulty: "Beginner",
      time: "3–5 Hours",

      objective:
        "Analyze a sample sales dataset to understand business performance. Identify revenue trends, compare monthly sales, discover top-performing products, and highlight areas where the business can improve.",

      skills: [
        "Basic data analysis",
        "Data cleaning and organization",
        "Spreadsheet formulas",
        "Sorting and filtering data",
        "Basic charts and data visualization",
        "Interpreting business information",
      ],

      tools: ["Microsoft Excel", "Google Sheets", "CSV Dataset"],

      deliverable:
        "Produce a cleaned sales dataset and a short report containing monthly sales comparisons, top-performing products, revenue trends, and your findings.",

      result:
        "A structured sales performance report that communicates important business insights and helps explain how the company is performing.",
    },

    customer: {
      title: "Customer Behaviour Analysis",
      track: "Data Analytics",
      difficulty: "Intermediate",
      time: "5–7 Hours",

      objective:
        "Examine a customer dataset to understand purchasing behaviour, customer preferences, and customer segments. Identify patterns that can help a business improve its products and customer experience.",

      skills: [
        "Data cleaning and preparation",
        "Customer segmentation",
        "Exploratory data analysis",
        "Working with spreadsheet functions",
        "Data visualization",
        "Drawing conclusions from data",
      ],

      tools: [
        "Microsoft Excel",
        "Google Sheets",
        "Power BI",
        "Sample Customer Dataset",
      ],

      deliverable:
        "Prepare a customer analysis report showing customer segments, purchasing patterns, important trends, and recommendations based on your findings.",

      result:
        "A customer insights report that explains customer behaviour and presents useful recommendations for improving business decisions.",
    },

    dashboard: {
      title: "Business Insights Dashboard",
      track: "Data Analytics",
      difficulty: "Advanced",
      time: "6–8 Hours",

      objective:
        "Create a business performance dashboard using a sample dataset. Present important business indicators in a clear and interactive way so that users can understand the company's performance.",

      skills: [
        "Data preparation and cleaning",
        "Data visualization",
        "Understanding key performance indicators",
        "Building charts and graphs",
        "Dashboard design",
        "Communicating data insights",
      ],

      tools: [
        "Microsoft Excel",
        "Power BI",
        "Tableau",
        "Sample Business Dataset",
      ],

      deliverable:
        "Build a business dashboard containing relevant charts, performance indicators, comparisons, and a short explanation of the insights presented.",

      result:
        "A professional business dashboard that communicates key performance indicators and makes important business trends easier to understand.",
    },

    landing: {
      title: "Responsive Landing Page",
      track: "Web Development",
      difficulty: "Beginner",
      time: "3–5 Hours",

      objective:
        "Design and develop a modern landing page for a fictional business. The page should introduce the business, communicate its services, and guide visitors towards taking action.",

      skills: [
        "HTML5 page structure",
        "CSS3 styling",
        "Flexbox and CSS Grid basics",
        "Responsive web design",
        "Basic navigation",
        "Web layout and typography",
      ],

      tools: ["HTML5", "CSS3", "Visual Studio Code", "Web Browser"],

      deliverable:
        "Create a complete landing page with a navigation bar, hero section, service or feature section, call-to-action area, and footer.",

      result:
        "A clean and responsive business landing page that displays correctly on desktop, tablet, and mobile devices.",
    },

    portfolio: {
      title: "Personal Portfolio Website",
      track: "Web Development",
      difficulty: "Intermediate",
      time: "5–7 Hours",

      objective:
        "Build a personal portfolio website that introduces you professionally and showcases your technical skills, completed projects, experience, and contact information.",

      skills: [
        "HTML5 semantic elements",
        "CSS3 layout and styling",
        "Responsive design",
        "Navigation and page sections",
        "Basic JavaScript interaction",
        "Content organization and presentation",
      ],

      tools: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Visual Studio Code",
        "Git and GitHub",
      ],

      deliverable:
        "Develop a responsive portfolio containing an introduction, about section, skills, project showcase, experience or education section, and contact information.",

      result:
        "A professional personal portfolio website that presents your abilities, demonstrates your work, and can be shared with potential employers or clients.",
    },

    taskmanager: {
      title: "Interactive Task Manager",
      track: "Web Development",
      difficulty: "Advanced",
      time: "6–8 Hours",

      objective:
        "Develop an interactive task management application that allows users to organize daily activities. Users should be able to create tasks, mark them as completed, and delete tasks when they are no longer needed.",

      skills: [
        "JavaScript fundamentals",
        "DOM manipulation",
        "Event handling",
        "Working with arrays and objects",
        "Local Storage",
        "Basic user interface design",
      ],

      tools: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Visual Studio Code",
        "Web Browser",
      ],

      deliverable:
        "Build a working task manager with an input field, add-task functionality, task completion controls, delete buttons, and Local Storage support so tasks remain available after refreshing the page.",

      result:
        "A functional task management application that demonstrates practical JavaScript skills and provides a simple way to organize daily activities.",
    },
  };

  /* =====================================================
       4. GET CHALLENGE PAGE ELEMENTS
    ===================================================== */

  const challengeCards = Array.from(
    document.querySelectorAll(".challenge-card")
  );

  const searchInput = document.getElementById("challenge-search");
  const clearSearchButton = document.getElementById("challenge-clear-search");

  const trackFilterContainer = document.getElementById(
    "challenge-track-filters"
  );

  const difficultyFilterContainer = document.getElementById(
    "challenge-difficulty-filters"
  );

  const resultCount = document.getElementById("challenge-result-count");

  const visibleCount = document.getElementById("challenge-visible-count");

  const resetButton = document.getElementById("challenge-reset-filters");

  const emptyState = document.getElementById("challenge-empty-state");

  const emptyResetButton = document.getElementById("challenge-empty-reset");

  /* =====================================================
       5. FILTER STATE
    ===================================================== */

  let selectedTrack = "all";
  let selectedDifficulty = "all";

  /* =====================================================
       6. UPDATE FILTER BUTTON STATES
    ===================================================== */

  function updateFilterButtons(container, attribute, selectedValue) {
    if (!container) return;

    const buttons = container.querySelectorAll(`button[data-${attribute}]`);

    buttons.forEach((button) => {
      const isActive = button.dataset[attribute] === selectedValue;

      button.classList.toggle("active", isActive);

      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  /* =====================================================
       7. CHALLENGE FILTERING AND SEARCH
    ===================================================== */

  function filterChallenges() {
    const searchTerm = searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";

    let displayedChallenges = 0;

    challengeCards.forEach((card) => {
      const cardTrack = card.dataset.track || "";
      const cardDifficulty = card.dataset.difficulty || "";

      const cardTitle = card.querySelector("h3")?.textContent || "";

      const cardDescription =
        card.querySelector(".challenge-card-description")?.textContent || "";

      const searchableContent = [
        cardTitle,
        cardDescription,
        card.dataset.search || "",
        cardTrack,
        cardDifficulty,
      ]
        .join(" ")
        .toLowerCase();

      const matchesTrack =
        selectedTrack === "all" || cardTrack === selectedTrack;

      const matchesDifficulty =
        selectedDifficulty === "all" || cardDifficulty === selectedDifficulty;

      const matchesSearch = searchableContent.includes(searchTerm);

      const shouldDisplay = matchesTrack && matchesDifficulty && matchesSearch;

      card.hidden = !shouldDisplay;

      if (shouldDisplay) {
        displayedChallenges++;
      }
    });

    // Update both result counters.
    if (resultCount) {
      resultCount.textContent = displayedChallenges;
    }

    if (visibleCount) {
      visibleCount.textContent = displayedChallenges;
    }

    // Display or hide the no-results message.
    if (emptyState) {
      emptyState.hidden = displayedChallenges !== 0;
    }

    // Hide the grid when there are no matching results.
    const challengeGrid = document.getElementById("challenge-grid");

    if (challengeGrid) {
      challengeGrid.hidden = displayedChallenges === 0;
    }

    // Keep the clear-search button updated.
    if (clearSearchButton) {
      clearSearchButton.classList.toggle("visible", searchTerm.length > 0);
    }
  }

  /* =====================================================
       8. TRACK FILTER EVENTS
    ===================================================== */

  if (trackFilterContainer) {
    trackFilterContainer.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-track]");

      if (!button || !trackFilterContainer.contains(button)) {
        return;
      }

      selectedTrack = button.dataset.track;

      updateFilterButtons(trackFilterContainer, "track", selectedTrack);

      filterChallenges();
    });
  }

  /* =====================================================
       9. DIFFICULTY FILTER EVENTS
    ===================================================== */

  if (difficultyFilterContainer) {
    difficultyFilterContainer.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-difficulty]");

      if (!button || !difficultyFilterContainer.contains(button)) {
        return;
      }

      selectedDifficulty = button.dataset.difficulty;

      updateFilterButtons(
        difficultyFilterContainer,
        "difficulty",
        selectedDifficulty
      );

      filterChallenges();
    });
  }

  /* =====================================================
       10. SEARCH EVENTS
    ===================================================== */

  if (searchInput) {
    searchInput.addEventListener("input", filterChallenges);
  }

  if (clearSearchButton) {
    clearSearchButton.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }

      filterChallenges();
    });
  }

  /* =====================================================
       11. RESET FILTERS
    ===================================================== */

  function resetFilters() {
    selectedTrack = "all";
    selectedDifficulty = "all";

    if (searchInput) {
      searchInput.value = "";
    }

    updateFilterButtons(trackFilterContainer, "track", selectedTrack);

    updateFilterButtons(
      difficultyFilterContainer,
      "difficulty",
      selectedDifficulty
    );

    filterChallenges();
  }

  if (resetButton) {
    resetButton.addEventListener("click", resetFilters);
  }

  if (emptyResetButton) {
    emptyResetButton.addEventListener("click", resetFilters);
  }

  /* =====================================================
       12. CHALLENGE DETAILS MODAL ELEMENTS
    ===================================================== */

  const challengeModal = document.getElementById("challenge-modal");

  const modalContent = challengeModal?.querySelector(
    ".challenge-modal-content"
  );

  const modalCloseButton = document.getElementById("challenge-modal-close");

  const modalDoneButton = document.getElementById("challenge-modal-done");

  const modalTitle = document.getElementById("challenge-modal-title");

  const modalTrack = document.getElementById("challenge-modal-track");

  const modalDifficulty = document.getElementById("challenge-modal-difficulty");

  const modalTime = document.getElementById("challenge-modal-time");

  const modalObjective = document.getElementById("challenge-modal-objective");

  const modalSkills = document.getElementById("challenge-modal-skills");

  const modalTools = document.getElementById("challenge-modal-tools");

  const modalDeliverable = document.getElementById(
    "challenge-modal-deliverable"
  );

  const modalResult = document.getElementById("challenge-modal-result");

  let previouslyFocusedElement = null;

  /* =====================================================
       13. POPULATE CHALLENGE MODAL
    ===================================================== */

  function populateChallengeModal(challenge) {
    if (!challenge) return;

    if (modalTitle) {
      modalTitle.textContent = challenge.title;
    }

    if (modalTrack) {
      modalTrack.textContent = challenge.track;
    }

    if (modalDifficulty) {
      modalDifficulty.textContent = challenge.difficulty;

      modalDifficulty.className = "";

      modalDifficulty.classList.add(
        `challenge-modal-${challenge.difficulty.toLowerCase()}`
      );
    }

    if (modalTime) {
      const clockIcon = modalTime.querySelector("i");

      modalTime.replaceChildren();

      if (clockIcon) {
        modalTime.appendChild(clockIcon);
      }

      modalTime.appendChild(document.createTextNode(` ${challenge.time}`));
    }

    if (modalObjective) {
      modalObjective.textContent = challenge.objective;
    }

    // Populate skills as list items.
    if (modalSkills) {
      modalSkills.replaceChildren();

      challenge.skills.forEach((skill) => {
        const listItem = document.createElement("li");
        listItem.textContent = skill;

        modalSkills.appendChild(listItem);
      });
    }

    // Populate tools as individual tags.
    if (modalTools) {
      modalTools.replaceChildren();

      challenge.tools.forEach((tool) => {
        const toolTag = document.createElement("span");
        toolTag.className = "challenge-tool-tag";
        toolTag.textContent = tool;

        modalTools.appendChild(toolTag);
      });
    }

    if (modalDeliverable) {
      modalDeliverable.textContent = challenge.deliverable;
    }

    if (modalResult) {
      modalResult.textContent = challenge.result;
    }
  }

  /* =====================================================
       14. OPEN CHALLENGE MODAL
    ===================================================== */

  function openChallengeModal(challengeId, triggerButton) {
    if (!challengeModal || !modalContent) return;

    const challenge = challengeData[challengeId];

    if (!challenge) {
      console.warn(`Challenge information not found for: ${challengeId}`);

      return;
    }

    previouslyFocusedElement = triggerButton || document.activeElement;

    populateChallengeModal(challenge);

    challengeModal.hidden = false;
    challengeModal.classList.add("active");

    challengeModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("challenge-modal-open");

    // Move keyboard focus into the modal.
    window.requestAnimationFrame(() => {
      modalCloseButton?.focus();
    });
  }

  /* =====================================================
       15. CLOSE CHALLENGE MODAL
    ===================================================== */

  function closeChallengeModal() {
    if (!challengeModal || challengeModal.hidden) return;

    challengeModal.classList.remove("active");

    challengeModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("challenge-modal-open");

    challengeModal.hidden = true;

    // Return focus to the button that opened the modal.
    if (
      previouslyFocusedElement &&
      typeof previouslyFocusedElement.focus === "function"
    ) {
      previouslyFocusedElement.focus();
    }

    previouslyFocusedElement = null;
  }

  /* =====================================================
       16. VIEW CHALLENGE BUTTON EVENTS
    ===================================================== */

  document.querySelectorAll(".challenge-view-button").forEach((button) => {
    button.addEventListener("click", () => {
      const challengeId = button.dataset.challenge;

      openChallengeModal(challengeId, button);
    });
  });

  /* =====================================================
       17. MODAL CLOSE BUTTONS
    ===================================================== */

  if (modalCloseButton) {
    modalCloseButton.addEventListener("click", closeChallengeModal);
  }

  if (modalDoneButton) {
    modalDoneButton.addEventListener("click", closeChallengeModal);
  }

  /* =====================================================
       18. CLOSE MODAL WHEN OVERLAY IS CLICKED
    ===================================================== */

  if (challengeModal) {
    const modalOverlay = challengeModal.querySelector("[data-close-modal]");

    if (modalOverlay) {
      modalOverlay.addEventListener("click", closeChallengeModal);
    }
  }

  /* =====================================================
       19. KEYBOARD ACCESSIBILITY
    ===================================================== */

  document.addEventListener("keydown", (event) => {
    // Close modal using Escape.
    if (event.key === "Escape" && challengeModal && !challengeModal.hidden) {
      closeChallengeModal();
      return;
    }

    // Keep keyboard focus inside the open modal.
    if (
      event.key === "Tab" &&
      challengeModal &&
      !challengeModal.hidden &&
      modalContent
    ) {
      const focusableElements = Array.from(
        modalContent.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => {
        return element.getClientRects().length > 0;
      });

      if (focusableElements.length === 0) {
        event.preventDefault();
        modalContent.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  });

  /* =====================================================
       20. INITIAL PAGE STATE
    ===================================================== */

  resetFilters();

  console.log("TechBridge Challenge Hub initialized successfully.");
});
