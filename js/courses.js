const courses = [
    { title: "Web Development", instructor: "Mr. Smith", progress: 60, status: "Active", image: "💻" },
    { title: "Data Structures", instructor: "Ms. Johnson", progress: 100, status: "Completed", image: "📊" },
    { title: "Database Systems", instructor: "Dr. Brown", progress: 45, status: "Active", image: "🗄️" },
    { title: "Software Eng.", instructor: "Prof. Davis", progress: 80, status: "Active", image: "⚙️" }
];

const courseList = document.getElementById("courseList");

courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";

    const statusColor = course.status === "Completed" ? "var(--secondary)" : "var(--primary)";
    const statusBg = course.status === "Completed" ? "#dcfce7" : "#e0e7ff";
    const statusTextColor = course.status === "Completed" ? "#166534" : "#3730a3";

    card.innerHTML = `
        <div style="font-size:40px; margin-bottom:10px;">${course.image}</div>
        <h3 style="margin:0 0 5px;">${course.title}</h3>
        <p style="color:#6b7280; font-size:14px; margin:0 0 15px;">Instr. ${course.instructor}</p>
        
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="background:${statusBg}; color:${statusTextColor}; padding:4px 8px; border-radius:4px; font-size:12px; font-weight:bold;">
                ${course.status}
            </span>
            <span style="font-size:13px; font-weight:bold; color:#4b5563;">${course.progress}%</span>
        </div>
        
        <div style="background:#e5e7eb; height:6px; border-radius:3px; margin-top:10px; overflow:hidden;">
            <div style="background:${statusColor}; height:100%; width:${course.progress}%;"></div>
        </div>
    `;

    courseList.appendChild(card);
});
