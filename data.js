// Shared browser data for the FoundIt classroom prototype.
const USERS_KEY = "foundit-users-v3";
const SESSION_KEY = "foundit-session-v3";
const demoUsers = [
    {id: 1, name: "FoundIt Admin", email: "admin@foundit.test", role: "Admin", access: "Active", reports: 0, joined: "2026-07-12", demo: true},
    {id: 2, name: "Ali Khan", email: "ali@foundit.test", role: "Owner", access: "Active", reports: 3, joined: "2026-08-05", demo: true, items: [
        {name: "KeyBack Leather Keychain", code: "FI-KEY-8821", category: "Keys", status: "Scan Reported"},
        {name: "Vintage Leather Wallet", code: "FI-WLT-4019", category: "Personal Items", status: "Safe"},
        {name: "Sony Earbuds Case", code: "FI-AUD-1044", category: "Electronics", status: "Safe"}
    ]},
    {id: 3, name: "Sara Ahmed", email: "sara@foundit.test", role: "Owner", access: "Active", reports: 2, joined: "2026-09-16", demo: true},
    {id: 4, name: "Hamza Malik", email: "hamza@foundit.test", role: "Owner", access: "Blocked", reports: 1, joined: "2026-10-09", demo: true},
    {id: 5, name: "Ayesha Noor", email: "ayesha@foundit.test", role: "Owner", access: "Active", reports: 4, joined: "2026-11-21", demo: true},
    {id: 6, name: "Omar Farooq", email: "omar@foundit.test", role: "Owner", access: "Active", reports: 2, joined: "2026-12-02", demo: true}
];
export function getUsers() {
    if (!localStorage.getItem(USERS_KEY)) saveUsers(demoUsers);
    return JSON.parse(localStorage.getItem(USERS_KEY));
}
export function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
export function getCurrentUser() {
    const id = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    return getUsers().find(user => String(user.id) === id && user.access === "Active") || null;
}
export function signIn(user, remember = false) {
    signOut();
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, String(user.id));
}
export function signOut() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
}
export async function hashPassword(password) {
    const bytes = new TextEncoder().encode(password);
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, "0")).join("");
}
