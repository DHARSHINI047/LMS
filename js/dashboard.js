const stats = [
    { title: "Total Courses", value: 6, icon: "📚", color: "#4f46e5" },
    { title: "Assignments Due", value: 3, icon: "📝", color: "#f59e0b" },
    { title: "Attendance", value: "92%", icon: "📅", color: "#22c55e" },
    { title: "GPA", value: "8.7", icon: "🎓", color: "#ec4899" }
];

const cardsContainer = document.getElementById("cards");

cardsContainer.className = "grid";

stats.forEach(stat => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.borderLeft = `5px solid ${stat.color}`;

    card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
                <h3 style="margin:0; font-size:14px; color:#6b7280;">${stat.title}</h3>
                <h2 style="margin:5px 0 0; font-size:24px;">${stat.value}</h2>
            </div>
            <div style="font-size:30px;">${stat.icon}</div>
        </div>
    `;

    cardsContainer.appendChild(card);
});
