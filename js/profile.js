const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const inputs = document.querySelectorAll("#profileForm input");
const displayName = document.getElementById("displayName");
const nameInput = document.getElementById("name");

let originalValues = {};

editBtn.addEventListener("click", () => {
    
    inputs.forEach(input => {
        originalValues[input.id] = input.value;
        input.disabled = false;
        input.style.background = "#ffffff";
        input.style.borderColor = "var(--primary)";
    });

    editBtn.style.display = "none";
    saveBtn.style.display = "inline-block";
    cancelBtn.style.display = "inline-block";
});

cancelBtn.addEventListener("click", () => {
    
    inputs.forEach(input => {
        input.value = originalValues[input.id];
        input.disabled = true;
        input.style.background = "#f9fafb";
        input.style.borderColor = "#d1d5db";
    });

    editBtn.style.display = "inline-block";
    saveBtn.style.display = "none";
    cancelBtn.style.display = "none";
});

saveBtn.addEventListener("click", () => {
    
    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = "var(--danger)";
        }
    });

    if (!isValid) {
        if (window.showAlert) window.showAlert("Please fill in all fields", "error");
        return;
    }

    
    inputs.forEach(input => {
        input.disabled = true;
        input.style.background = "#f9fafb";
        input.style.borderColor = "#d1d5db";
    });

    
    displayName.textContent = nameInput.value;

    editBtn.style.display = "inline-block";
    saveBtn.style.display = "none";
    cancelBtn.style.display = "none";

    if (window.showAlert) window.showAlert("Profile updated successfully!");
});
