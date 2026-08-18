// ================= DAY / NIGHT MODE =================

const themeButton = document.querySelector(".theme-button");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    // Change icon
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀";
    } else {
        themeButton.textContent = "☾";
    }

});

// =====================================================
// SIGNATURE DISHES
// =====================================================

const featureData = {

    sharing: {
        title: "Made for Sharing",
        items: [
            "Chilli Parotta",
            "Vazhai Ilai Parotta — Chicken",
            "Vazhai Ilai Parotta — Mutton",
            "Vazhai Ilai Parotta — Naatukozhi",
            "Kongu Special Kari Dosa — Chicken",
            "Kongu Special Kari Dosa — Mutton",
            "Chicken Murthaba"
        ]
    },

    kongu: {
        title: "Kongu-Style Dishes",
        items: [
            "Naatukozhi Pallipalayam Fry",
            "Naatukozhi Pallipalayam Gravy",
            "Naatukozhi Nallampatty Fry",
            "Naatukozhi Nallampatty Gravy",
            "Naatukozhi Chinthamani Fry",
            "Naatukozhi Chinthamani Gravy"
        ]
    },

    "south-indian": {
        title: "South Indian Favourites",
        items: [
            "Ghee Roast",
            "Idli",
            "Veg Meal",
            "Chicken 777",
            "Chicken 555"
        ]
    }

};


const featureButtons =
    document.querySelectorAll(".table-tag");

const featurePanel =
    document.getElementById("feature-dishes");

const featureTitle =
    document.getElementById("feature-title");

const featureItems =
    document.getElementById("feature-items");

const closeFeature =
    document.getElementById("close-feature");


featureButtons.forEach(button => {

    button.addEventListener("click", function () {

        const feature =
            this.dataset.feature;

        const data =
            featureData[feature];

        if (!data) return;


        // If the same button is clicked again,
        // close the panel.

        if (
            this.classList.contains("active") &&
            featurePanel.classList.contains("show")
        ) {

            featurePanel.classList.remove("show");
            this.classList.remove("active");

            return;
        }


        // Remove active state from all buttons

        featureButtons.forEach(btn => {
            btn.classList.remove("active");
        });


        // Activate selected button

        this.classList.add("active");


        // Set title

        featureTitle.textContent =
            data.title;


        // Clear previous items

        featureItems.innerHTML = "";


        // Create dish items

        data.items.forEach((item, index) => {

            const dish =
                document.createElement("div");

            dish.className =
                "feature-dish";

            dish.innerHTML = `

                <span class="feature-dish-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="feature-dish-name">
                    ${item}
                </span>

            `;

            featureItems.appendChild(dish);

        });


        // Show panel

        featurePanel.classList.add("show");

    });

});


closeFeature.addEventListener("click", function () {

    featurePanel.classList.remove("show");

    featureButtons.forEach(button => {
        button.classList.remove("active");
    });

});


/* =====================================================
   FLOATING MENU NAVIGATOR
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const floatingMenu =
        document.querySelector(".floating-menu");

    const floatingButton =
        document.getElementById("floating-menu-button");

    const floatingPanel =
        document.getElementById("floating-menu-panel");

    const closeButton =
        document.getElementById("floating-menu-close");

    const searchButton =
        document.getElementById("floating-search-button");

    const floatingCategories =
        document.getElementById(
            "floating-category-buttons"
        );

    const originalCategories =
        document.getElementById(
            "category-buttons"
        );

    const originalSearch =
        document.getElementById(
            "menu-search"
        );


    /* ================================================
       OPEN / CLOSE MENU
       ================================================ */

    if (floatingButton) {

        floatingButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                floatingMenu.classList.toggle(
                    "active"
                );

            }
        );

    }


    /* ================================================
       CLOSE BUTTON
       ================================================ */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function () {

                floatingMenu.classList.remove(
                    "active"
                );

            }
        );

    }


    /* ================================================
       CREATE CATEGORY SHORTCUTS
       ================================================ */

    function createFloatingCategories() {

        if (
            !originalCategories ||
            !floatingCategories
        ) {
            return;
        }


        const categoryButtons =
            originalCategories.querySelectorAll(
                "button"
            );


        categoryButtons.forEach(
            function (originalButton) {

                const floatingButton =
                    document.createElement(
                        "button"
                    );


                floatingButton.className =
                    "floating-category-button";


                floatingButton.textContent =
                    originalButton.textContent.trim();


                floatingButton.addEventListener(
                    "click",
                    function () {

                        /*
                         * Trigger the original
                         * category button.
                         */

                        originalButton.click();


                        /*
                         * Close floating menu.
                         */

                        floatingMenu.classList.remove(
                            "active"
                        );


                        /*
                         * Small delay allows the
                         * existing menu.js scroll
                         * behaviour to complete.
                         */

                        setTimeout(
                            function () {

                                const menuSection =
                                    document.getElementById(
                                        "menu"
                                    );

                                if (menuSection) {

                                    /*
                                     * Keep customer
                                     * inside the menu.
                                     */

                                    const offset =
                                        90;

                                    const position =
                                        menuSection.getBoundingClientRect().top
                                        +
                                        window.scrollY
                                        -
                                        offset;

                                    window.scrollTo({
                                        top: position,
                                        behavior: "smooth"
                                    });

                                }

                            },
                            100
                        );

                    }
                );


                floatingCategories.appendChild(
                    floatingButton
                );

            }
        );

    }


    createFloatingCategories();


    /* ================================================
       SEARCH
       ================================================ */

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            function () {

                floatingMenu.classList.remove(
                    "active"
                );


                if (originalSearch) {

                    const menuSection =
                        document.getElementById(
                            "menu"
                        );


                    if (menuSection) {

                        menuSection.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }


                    setTimeout(
                        function () {

                            originalSearch.focus();

                        },
                        500
                    );

                }

            }
        );

    }


    /* ================================================
       CLICK OUTSIDE → CLOSE
       ================================================ */

    document.addEventListener(
        "click",
        function (event) {

            if (
                floatingMenu &&
                !floatingMenu.contains(event.target)
            ) {

                floatingMenu.classList.remove(
                    "active"
                );

            }

        }
    );

});

/* =====================================================
   MENU HEADER — OPEN / CLOSE
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuSection = document.getElementById("menu");
    const menuHeader = document.getElementById("menu-header-trigger");
    const openButton = document.getElementById("open-menu-button");

    if (!menuSection || !menuHeader || !openButton) {
        return;
    }

    const buttonText = openButton.querySelector("span");
    const buttonArrow = openButton.querySelector("strong");

    function updateMenuButton() {

        const isOpen = menuSection.classList.contains("menu-open");

        if (isOpen) {
            buttonText.textContent = "CLOSE FULL MENU";
            buttonArrow.textContent = "↓";
        } else {
            buttonText.textContent = "EXPLORE FULL MENU";
            buttonArrow.textContent = "↓";
        }
    }

    function toggleDetailedMenu() {

        menuSection.classList.toggle("menu-open");

        updateMenuButton();
    }

    /*
     * Clicking the menu header
     */
    menuHeader.addEventListener("click", function (event) {

        /*
         * PDF link should work normally
         */
        if (event.target.closest(".pdf-link")) {
            return;
        }

        toggleDetailedMenu();

    });

    /*
     * Explore Full Menu button
     */
    openButton.addEventListener("click", function (event) {

        event.stopPropagation();

        toggleDetailedMenu();

    });

    /*
     * Set initial button state
     */
    updateMenuButton();

});