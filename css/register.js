const form = document.getElementById("registerForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = {
        name: form.name.value,
        surname: form.surname.value,
        email: form.email.value,
        password: form.password.value,
    };

    if (user.password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
    }

    localStorage.setItem("userData", JSON.stringify(user));
    alert("Registered Successfully!");
    window.location = "login.html";
});
