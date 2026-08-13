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