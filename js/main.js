
/* ========================================
   1. SHARED JAVASCRIPT
   Navigation Menu and Theme Preference
======================================== */

// Get navigation elements
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const themeToggle = document.getElementById("theme-toggle");

// ========================================
// 2. MOBILE NAVIGATION MENU
// ========================================

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        // Update accessibility attribute
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        // Change menu icon
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}

// ========================================
// 3. DARK MODE / LIGHT MODE
// ========================================

if (themeToggle) {

    // Retrieve previously saved theme preference
    const savedTheme = localStorage.getItem("mj-portfolio-theme");

    // Apply dark mode if previously selected
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    // Toggle between dark mode and light mode
    themeToggle.addEventListener("click", () => {

        // Switch theme
        document.body.classList.toggle("dark");

        // Save selected theme preference
        localStorage.setItem(
            "mj-portfolio-theme",
            document.body.classList.contains("dark") ? "dark" : "light"
        );
    });
}
