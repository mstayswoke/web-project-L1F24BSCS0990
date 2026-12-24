import { getUsers, saveUsers, signIn, hashPassword } from "./data.js";

const form = document.getElementById("registration-form");
const feedback = document.getElementById("reg-feedback");
form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const users = getUsers();
    const email = form.elements.email.value.trim().toLowerCase();
    if (users.some(user => user.email.toLowerCase() === email)) {
        feedback.textContent = "This email is already registered. Please sign in.";
        return;
    }
    if (!window.crypto.subtle) {
        feedback.textContent = "Please run FoundIt using a local web server or HTTPS.";
        return;
    }
    const now = new Date();
    const joined = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    const user = {
        id: Date.now(),
        name: form.elements.fullname.value.trim(),
        email: email,
        passwordHash: await hashPassword(form.elements.password.value),
        role: "Owner",
        access: "Active",
        joined: joined,
        reports: 1,
        demo: false,
        items: [{
            name: form.elements.itemname.value,
            code: "FI-" + Date.now().toString().slice(-7),
            category: form.elements.category.selectedOptions[0].textContent,
            status: form.elements.itemtype.value === "lost" ? "Lost" : "Found"
        }]
    };
    saveUsers([...users, user]);
    signIn(user);
    feedback.textContent = "Report saved and account created. Redirecting...";
    setTimeout(() => location.href = "dashboard.html", 600);
});
