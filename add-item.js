import { getCurrentUser, getUsers, saveUsers } from "./data.js";

const addForm = document.getElementById("add-item-form");
const itemId = "FI-" + Date.now().toString().slice(-9);
document.getElementById("assigned-id").value = itemId;
addForm.addEventListener("submit", event => {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) {
        location.href = "login.html";
        return;
    }
    const users = getUsers();
    const account = users.find(record => record.id === user.id);
    account.items = account.items || [];
    account.items.push({
        name: document.getElementById("item-title").value.trim(),
        code: itemId,
        category: document.getElementById("item-category").selectedOptions[0].textContent,
        status: "Safe"
    });
    account.reports++;
    saveUsers(users);
    location.href = "dashboard.html";
});
