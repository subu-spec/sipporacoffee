
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    menuToggle.textContent = isExpanded ? "✕" : "☰";

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// =========================
// COFFEE MENU FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");

const coffeeCards = document.querySelectorAll(".coffee-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button

        this.classList.add("active");

        // Get selected category

        const selectedFilter = this.getAttribute("data-filter");

        // Filter coffee cards

        coffeeCards.forEach(card => {

            const category = card.getAttribute("data-category");

            if (
                selectedFilter === "all" ||
                selectedFilter === category
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});
