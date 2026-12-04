
// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

// Close menu after clicking a navigation link

document.querySelectorAll("#navLinks a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// ===================================
// DYNAMIC COPYRIGHT YEAR
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ===================================
// DESTINATION SEARCH
// ===================================

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const destination =
        document.getElementById("destinationInput").value.trim();

    const date =
        document.getElementById("dateInput").value;

    const travelers =
        document.getElementById("travelerInput").value;

    const message =
        document.getElementById("searchMessage");

    if (!destination) {

        message.textContent =
            "Please enter a destination to search.";

        return;

    }

    message.textContent =
        `Great choice! Your search: ${destination}` +
        `${date ? " · " + date : ""}` +
        ` · ${travelers}. Our trip planner will help you explore options.`;

});


// ===================================
// NEWSLETTER SUBSCRIPTION
// ===================================

const newsletterForm =
    document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email =
        document.getElementById("emailInput");

    const message =
        document.getElementById("newsletterMessage");

    if (!email.checkValidity()) {

        email.reportValidity();

        return;

    }

    message.textContent =
        "Thanks for subscribing! Newsletter delivery will be available when an email service is connected.";

    email.value = "";

});

// this is comment in js 