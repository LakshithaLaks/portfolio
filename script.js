// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navLinks a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

    });

});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (name.length < 2) {

        showMessage("Please enter a valid name.", "error");

        return;

    }


    if (!emailPattern.test(email)) {

        showMessage("Please enter a valid email address.", "error");

        return;

    }


    if (message.length < 10) {

        showMessage("Message must contain at least 10 characters.", "error");

        return;

    }


    showMessage(
        "Thank you! Your form has been validated successfully.",
        "success"
    );

    contactForm.reset();

});


function showMessage(message, type) {

    formMessage.textContent = message;

    formMessage.className = type;

}