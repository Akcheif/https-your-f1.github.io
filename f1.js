// Dummy login credentials
const USERNAME = "admin";
const PASSWORD = "1234";

// Login function
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === USERNAME && pass === PASSWORD) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText = "Invalid Credentials";
    }
}

// Check login
function checkLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

// Load F1 drivers
function loadDrivers() {
    let drivers = [
        {name: "Max Verstappen", team: "Red Bull"},
        {name: "Lewis Hamilton", team: "Mercedes"},
        {name: "Charles Leclerc", team: "Ferrari"},
        {name: "Lando Norris", team: "McLaren"}
    ];

    let container = document.getElementById("drivers");
    container.innerHTML = "";

    drivers.forEach(driver => {
        let div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <h3>${driver.name}</h3>
            <p>${driver.team}</p>
            <button onclick="goToDriver('${driver.name}')">View Profile</button>
        `;

        container.appendChild(div);
    });
}
function goToDriver(name) {
    if (name === "Max Verstappen") {
        window.location.href = "max.html";
    } 
    else if (name === "Lewis Hamilton") {
        window.location.href = "lewis.html";
    } 
    else if (name === "Charles Leclerc") {
        window.location.href = "charles.html";
    }
    else if (name === "Lando Norris") {
        window.location.href = "lando.html";
    }
}