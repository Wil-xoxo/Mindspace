// Welcome message
console.log("Welcome to MindSpace!");

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("nav ul");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("show-menu");
    });
}

// Contact form
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you for contacting MindSpace!");

        contactForm.reset();
    });
}
