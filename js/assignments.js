const assignments = [
    { id: 1, subject: "Web Development", title: "Build a Portfolio", dueDate: "2026-02-15", status: "Pending" },
    { id: 2, subject: "Data Structures", title: "Linked List Impl", dueDate: "2026-02-10", status: "Late" },
    { id: 3, subject: "Database Systems", title: "SQL Queries", dueDate: "2026-01-20", status: "Submitted" },
    { id: 4, subject: "Software Eng.", title: "UML Diagrams", dueDate: "2026-03-01", status: "Pending" }
];

const assignmentList = document.getElementById("assignmentList");
const tabs = document.querySelectorAll(".tab-btn");

function renderAssignments(filter = "all") {
    assignmentList.innerHTML = "";

    const filtered = filter === "all" ? assignments : assignments.filter(a => a.status === filter);

    if (filtered.length === 0) {
        assignmentList.innerHTML = `<p class="empty">No assignments found.</p>`;
        return;
    }

    filtered.forEach(a => {
        const card = document.createElement("div");
        card.className = "card";

        let statusClass = "pending";
        if (a.status === "Submitted") statusClass = "status success"; 
        

        const isSubmitted = a.status === "Submitted";
        const btnDisabled = isSubmitted ? "disabled" : "";
        const btnText = isSubmitted ? "Submitted" : "Submit Assignment";
        const btnClass = isSubmitted ? "btn" : "btn success";
        const btnStyle = isSubmitted ? "background:#9ca3af; cursor:not-allowed;" : "";

        let statusColor = "#f59e0b"; 
        if (a.status === "Late") statusColor = "#ef4444";
        if (a.status === "Submitted") statusColor = "#22c55e";

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:start;">
                <div>
                    <span style="font-size:12px; color:#6b7280; text-transform:uppercase; letter-spacing:1px;">${a.subject}</span>
                    <h3 style="margin:5px 0 10px;">${a.title}</h3>
                </div>
                <span class="status" style="background:${statusColor}20; color:${statusColor};">
                    ${a.status}
                </span>
            </div>
            
            <p style="margin:0 0 20px; color:#4b5563; font-size:14px;"><strong>Due:</strong> ${a.dueDate}</p>
            
            <button class="${btnClass}" style="width:100%; ${btnStyle}" 
                onclick="submitAssignment(${a.id})" ${btnDisabled}>
                ${btnText}
            </button>
        `;

        assignmentList.appendChild(card);
    });
}

function filterAssignments(status) {
    
    tabs.forEach(tab => {
        if (tab.textContent === status || (status === 'all' && tab.textContent === 'All')) {
            tab.classList.add("active");
        } else {
            tab.classList.remove("active");
        }
    });

    renderAssignments(status);
}

function submitAssignment(id) {
    const assignment = assignments.find(a => a.id === id);
    if (assignment) {
        
        assignment.status = "Submitted";

        
        if (window.showAlert) {
            window.showAlert(`Successfully submitted: ${assignment.title}`);
        } else {
            alert(`Submitted: ${assignment.title}`);
        }

        
        const activeTab = document.querySelector(".tab-btn.active").textContent;
        renderAssignments(activeTab === "All" ? "all" : activeTab);
    }
}


renderAssignments();
