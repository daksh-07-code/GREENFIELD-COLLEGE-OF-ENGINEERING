// ===============================
// CONTACT FORM VALIDATION
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    // If page has no form, do nothing
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // stop page refresh

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Name validation
        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        // Email validation (simple)
        if (email === "" || !email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        // Message validation
        if (message === "") {
            alert("Please enter your message.");
            return;
        }

        // Success
        alert("Message sent successfully!");

        // Clear form
        form.reset();
    });

});
