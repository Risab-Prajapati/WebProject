feather.replace();

function isStrongPassword(password) {
    const reg = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return reg.test(password);
}

function isNotNumericOnly(text) {
    return isNaN(text) || /[a-zA-Z]/.test(text);
}

document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!isNotNumericOnly(name)) {
        alert("Full Name cannot be only numbers.");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!isStrongPassword(password)) {
        alert("Password must be at least 8 characters long and include letters, numbers, and symbols.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    alert("Registration successful!");
});