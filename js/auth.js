const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("error");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    
    errorMsg.textContent = "";

    
    if (!username || !password) {
        errorMsg.textContent = "Please fill in both username and password.";
        errorMsg.style.color = "red";
        return;
    }

    
    if (username.length < 3) {
        errorMsg.textContent = "Username must be at least 3 characters.";
        return;
    }

    
    window.location.href = "dashboard.html";
});
