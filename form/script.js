const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (username.length < 3) {
        message.style.color = "red";
        message.textContent = "Username must have at least 3 characters.";
        return;
    }

    if (password.length < 8 || !/[0-9]/.test(password)) {
        message.style.color = "red";
        message.textContent = "Password must have 8 characters and at least 1 number.";
        return;
    }

    if (password !== confirmPassword) {
        message.style.color = "red";
        message.textContent = "Passwords do not match.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Account registered successfully!";

    form.reset();
});