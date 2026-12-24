// Shared browser data for the FoundIt classroom prototype.
const USERS_KEY = "foundit-users-v3";
const SESSION_KEY = "foundit-session-v3";
// Names, contacts and belongings below are fictional classroom examples.
const profiles = [
    ["FoundIt Admin", "admin", "Lahore", 5, []],
    ["Ali Khan", "ali", "Islamabad", 4, [
        ["KeyBack Leather Keychain", "FI-KEY-8821", "Keys", "Scan Reported"],
        ["Vintage Leather Wallet", "FI-WLT-4019", "Personal Items", "Safe"],
        ["Sony Earbuds Case", "FI-AUD-1044", "Electronics", "Safe"]
    ]],
    ["Sara Ahmed", "sara", "Karachi", 3, [
        ["Campus ID", "FI-ID-2041", "Documents", "Lost"],
        ["Canvas tote", "FI-BAG-8120", "Bags", "Safe"]
    ]],
    ["Hamza Malik", "hamza", "Multan", 2, [["Car keys", "FI-KEY-0201", "Keys", "Found"]]],
    ["Ayesha Noor", "ayesha", "Lahore", 1, [
        ["Headphones", "FI-AUD-1182", "Electronics", "Safe"],
        ["Laptop bag", "FI-BAG-4912", "Bags", "Lost"],
        ["Watch", "FI-ACC-2251", "Accessories", "Safe"],
        ["Locker key", "FI-KEY-6113", "Keys", "Safe"]
    ]],
    ["Omar Farooq", "omar", "Peshawar", 0, [
        ["USB drive", "FI-USB-7302", "Electronics", "Safe"],
        ["Notebook", "FI-DOC-3440", "Documents", "Safe"]
    ]],
    ["Hira Abbas", "hira", "Faisalabad", 1, [["Card holder", "FI-ID-7303", "Accessories", "Found"]]],
    ["Zain Ali", "zain", "Rawalpindi", 0, [["Backpack", "FI-BAG-6612", "Bags", "Safe"]]]
];

const demoUsers = profiles.map(([name, handle, city, monthsAgo, rows], index) => {
    const today = new Date();
    const date = new Date(today.getFullYear(), today.getMonth() - monthsAgo, 1);
    const items = rows.map(([name, code, category, status]) => ({name, code, category, status}));
    return {
        id: index + 1, name, email: handle + "@foundit.test", location: city + ", Pakistan",
        phone: "+92 300 000 000" + (index + 1), demo: true,
        role: index === 0 ? "Admin" : "Owner", access: index === 3 ? "Blocked" : "Active",
        joined: date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-01",
        items, reports: items.length
    };
});

export function getUsers() {
    const saved = localStorage.getItem(USERS_KEY);
    if (!saved) {
        saveUsers(demoUsers);
        return demoUsers;
    }
    const users = JSON.parse(saved);
    // Upgrade earlier six-account installations once, keeping admin edits and custom items.
    if (localStorage.getItem("foundit-directory-version") !== "1") {
        for (const sample of demoUsers) {
            const user = users.find(record => record.id === sample.id && record.demo);
            if (user) {
                user.phone ??= sample.phone;
                user.location ??= sample.location;
                const existing = user.items || [];
                const missing = sample.items.filter(item => !existing.some(row => row.code === item.code));
                user.items = [...missing, ...existing];
                user.reports = Math.max(user.reports, user.items.length);
            } else if (sample.id > 6 && !users.some(record => record.email === sample.email || record.id === sample.id)) {
                users.push(sample);
            }
        }
        saveUsers(users);
        localStorage.setItem("foundit-directory-version", "1");
    }
    return users;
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
