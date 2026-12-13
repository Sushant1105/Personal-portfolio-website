
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});

// Close mobile menu after clicking a link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Dark and Light Theme
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    if(document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "☾";
        localStorage.setItem("theme", "light");
    } else {
        themeToggle.textContent = "☀";
        localStorage.setItem("theme", "dark");
    }

});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || subject === "" || message === "") {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    const portfolioEmail = "your-email@example.com";

    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    formMessage.textContent = "Opening your email application...";

    window.location.href =
        "mailto:" + portfolioEmail +
        "?subject=" + mailSubject +
        "&body=" + mailBody;

});

// Dynamic Copyright Year
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();
