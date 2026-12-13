
// 1. Display the current year automatically
const year = new Date().getFullYear();

document.querySelector("footer p").innerHTML =
    `&copy; ${year} Joseph Orbora. All rights reserved.`;


// 2. Create a welcome message
const contactSection = document.querySelector("#contact");

contactSection.addEventListener("click", function () {
    console.log("Welcome! Thank you for visiting Joseph Orbora's portfolio.");
});


// 3. Add a simple welcome message in the browser console
console.log("Portfolio loaded successfully!");
console.log("Welcome to Joseph Orbora's professional portfolio.");


// Highlight the current page in the navigation
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});
