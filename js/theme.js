const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") {
    body.classList.add("dark");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        if (body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });
}

if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target) && sidebar.classList.contains("show")) {
                sidebar.classList.remove("show");
            }
        }
    });
}


const path = window.location.pathname;
const page = path.split("/").pop() || "index.html";
const links = document.querySelectorAll(".sidebar a");

links.forEach(link => {
    if (link.getAttribute("href") === page) {
        link.classList.add("active");
    }
});


function showAlert(message, type = "success") {
    const alert = document.createElement("div");
    alert.className = `alert ${type}`;
    alert.textContent = message;

    document.body.appendChild(alert);

    setTimeout(() => alert.classList.add("show"), 10);

   
    setTimeout(() => {
        alert.classList.remove("show");
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}


window.showAlert = showAlert;
