const form = document.getElementById("newsletter-form");
const emailInput = document.getElementById("email");

const signupCard = document.getElementById("signup-card");
const successCard = document.getElementById("success-card");

const userEmail = document.getElementById("user-email");
const dismissBtn = document.getElementById("dismiss-btn");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailValue = emailInput.value.trim();

    if (emailValue === "") {
        alert("Please enter an email address");
        return;
    }

    // show success screen
    signupCard.classList.add("hidden");
    successCard.classList.remove("hidden");

    // display user email
    userEmail.textContent = emailValue;
});

dismissBtn.addEventListener("click", function () {
    successCard.classList.add("hidden");
    signupCard.classList.remove("hidden");

    emailInput.value = "";
});