// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Theme Toggle + Hero Text Animation
const themeToggleButton = document.getElementById("themeToggle");
const heroName = document.getElementById("heroName");
const heroTagline = document.getElementById("heroTagline");

// Track if currently typing
let typing = false;

themeToggleButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (!typing) {
        typing = true;
        typeText(heroName, "Hi, I'm Abdul Hadi Khan", 100).then(() => {
            return typeText(heroTagline, "Aspiring Web Developer | Designer | Creator", 50);
        }).finally(() => {
            typing = false;
        });
    }
});

// Typewriter function with fade-out and promises
function typeText(element, text, delay) {
    return new Promise((resolve) => {
        element.style.opacity = 0; // fade out
        setTimeout(() => {
            element.textContent = "";
            element.style.opacity = 1; // fade in

            let i = 0;
            const interval = setInterval(() => {
                element.textContent += text.charAt(i);
                i++;
                if (i >= text.length) {
                    clearInterval(interval);
                    resolve();
                }
            }, delay);
        }, 300); // match fade duration
    });
}
