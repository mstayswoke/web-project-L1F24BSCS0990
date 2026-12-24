import { getCurrentUser, signOut } from "./data.js";

const owner = getCurrentUser();
if (owner) {
    document.getElementById("owner-welcome").textContent = "Welcome, " + owner.name + " · " + owner.email;
    const logout = document.createElement("a");
    logout.textContent = "Log out";
    logout.href = "login.html";
    logout.addEventListener("click", signOut);
    document.querySelector("nav").append(logout);
    if (owner.role === "Admin") {
        document.querySelector(".dashboard-header p").textContent += " · Administrator";
    }
    {
        const items = owner.items || [];
        document.getElementById("item-count").textContent = items.length;
        document.getElementById("tag-count").textContent = items.filter(item => ["Safe", "Scan Reported"].includes(item.status)).length;
        document.getElementById("pending-count").textContent = items.filter(item => item.status !== "Safe").length;
        const table = document.getElementById("belongings");
        table.replaceChildren();
        items.forEach(item => {
            const row = table.insertRow();
            [item.name, item.code, item.category, item.status].forEach(value => row.insertCell().textContent = value);
            const a = document.createElement("a");
            a.href = "recover.html";
            a.textContent = "View Recovery Page";
            a.className = "table-link";
            row.insertCell().append(a);
        });
        if (!items.length) {
            const cell = table.insertRow().insertCell();
            cell.colSpan = 5;
            cell.textContent = "No registered belongings yet.";
        }
        document.getElementById("finder-messages").hidden = owner.id !== 2;
    }
}
