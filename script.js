// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const user = { name, email, password };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration successful!");
        window.location.href = "login.html";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && email === storedUser.email && password === storedUser.password) {
            localStorage.setItem("loggedInUser", JSON.stringify(storedUser));
            window.location.href = "profile.html";
        } else {
            alert("Invalid email or password!");
        }
    });
}


// PROFILE PAGE
const profileDetails = document.getElementById("profileDetails");

if (profileDetails) {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
        window.location.href = "login.html";
    } else {
        profileDetails.innerHTML = `
            <p><strong>Name:</strong> ${loggedInUser.name}</p>
            <p><strong>Email:</strong> ${loggedInUser.email}</p>
        `;
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}