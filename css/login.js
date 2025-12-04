const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("userData"));
    const email = loginForm.email.value;
    const pass = loginForm.password.value;

    if (!user) return alert("No users registered!");

    if (email === user.email && pass === user.password) {
        alert("Login success!");
        window.location = "index.html";
    } else {
        alert("Wrong email or password");
    }
});
