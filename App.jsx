import React, { useState, useEffect } from "react";
import { getUsers, saveUsers, getCurrentUser, signOut } from "../data.js";
import { DashboardCharts } from "./DashboardCharts.jsx";
import UserTable from "./UserTable.jsx";
import EditUser from "./EditUser.jsx";

function StatCard({ label, value, highlight = false }) {
    return (
        <div className={"stat-card" + (highlight ? " highlight" : "")}>
            <span className="stat-number">{value}</span>
            <span className="stat-label">{label}</span>
        </div>
    );
}

function App() {
    const [page, setPage] = useState("User Management");
    const [users, setUsers] = useState(getUsers);
    const [currentUser, setCurrentUser] = useState(getCurrentUser);
    const [editingUser, setEditingUser] = useState(null);
    const [feedback, setFeedback] = useState("");

    useEffect(() => {
        function refreshData() {
            setUsers(getUsers());
            setCurrentUser(getCurrentUser());
        }
        window.addEventListener("storage", refreshData);
        return () => window.removeEventListener("storage", refreshData);
    }, []);

    const isAdmin = currentUser?.role === "Admin";
    const activeUsers = users.filter(user => user.access === "Active").length;
    const blockedUsers = users.length - activeUsers;
    const reports = users.reduce((total, user) => total + user.reports, 0);

    function updateUser(updates) {
        const admin = getCurrentUser();
        if (!admin || admin.role !== "Admin") return "Admin access required.";

        // Read the latest saved values, so another tab's additions are retained.
        const latestUsers = getUsers();
        const selected = latestUsers.find(user => user.id === editingUser.id);
        if (!selected) return "This account no longer exists.";
        if (latestUsers.some(user => user.id !== selected.id && user.email.toLowerCase() === updates.email)) {
            return "Another user already uses this email.";
        }

        const updatedUsers = latestUsers.map(user => {
            if (user.id !== selected.id) return user;
            // Administrators cannot demote or block their own account.
            const protectedFields = user.id === admin.id
                ? { role: user.role, access: user.access } : {};
            return { ...user, ...updates, ...protectedFields };
        });

        saveUsers(updatedUsers);
        setUsers(updatedUsers);
        setCurrentUser(getCurrentUser());
        setEditingUser(null);
        setFeedback("Changes saved for " + updates.name + ".");
        return "";
    }

    function logOut() {
        signOut();
        setCurrentUser(null);
    }

    if (!isAdmin) {
        return <main className="admin-main"><section className="dashboard-section">
            <h3>Admin access required</h3>
            <p>Sign in with an active administrator account.</p>
            <a href="login.html" className="action-button">Go to login</a>
        </section></main>;
    }

    const pages = ["Dashboard", "User Management", "Registered Items", "Recovery Reports", "Analytics"];
    const items = users.flatMap(user => (user.items || []).map(item => ({ ...item, owner: user.name })));
    const recovery = items.filter(item => item.status !== "Safe");
    const directory = page === "User Management";
    const overview = page === "Dashboard";
    const rows = page === "Recovery Reports" ? recovery : items;

    return (
        <div className="workspace">
            <aside>
                <a className="brand" href="index.html">FoundIt<span>!</span></a>
                <p className="side-label">Administration</p>
                <nav aria-label="Admin navigation">
                    {pages.map(label => <button key={label} aria-current={page === label ? "page" : undefined}
                        onClick={() => { setPage(label); setFeedback(""); }}>{label}</button>)}
                </nav>
                <div className="side-bottom">
                    <strong>{currentUser.name}</strong>
                    <a href="dashboard.html">Owner dashboard</a>
                    <a href="login.html" onClick={logOut}>Log out</a>
                </div>
            </aside>
            <main className="admin-main">
                <div className="page-title">
                    <h2>{page}</h2>
                    <a href="index.html">Back to site</a>
                </div>
                {overview && <section className="stats-grid" aria-label="Dashboard statistics">
                    <StatCard label="Total users" value={users.length} />
                    <StatCard label="Active accounts" value={activeUsers} />
                    <StatCard label="Blocked accounts" value={blockedUsers} highlight />
                    <StatCard label="Item reports" value={reports} />
                </section>}
                {(overview || page === "Analytics") && <DashboardCharts users={users} />}
                {(directory || overview) && <UserTable users={users} feedback={feedback} onEdit={setEditingUser} />}
                {(page === "Registered Items" || page === "Recovery Reports") &&
                    <section className="dashboard-section">
                        <p className="chart-note">{rows.length} {page === "Recovery Reports" ? "lost, found or scan-reported items" : "registered items"}</p>
                        <div className="table-wrapper"><table>
                            <thead><tr>{["Item", "FoundIt ID", "Owner", "Category", "Status"].map(label =>
                                <th key={label}>{label}</th>)}</tr></thead>
                            <tbody>{rows.map((item, i) => <tr key={i}>
                                <td>{item.name}</td><td>{item.code}</td><td>{item.owner}</td>
                                <td>{item.category}</td><td>{item.status}</td>
                            </tr>)}</tbody>
                        </table></div>
                        {!rows.length && <p>No matching items.</p>}
                    </section>}
                {editingUser && <EditUser user={editingUser} isOwnAccount={editingUser.id === currentUser.id}
                    onSave={updateUser} onClose={() => setEditingUser(null)} />}
            </main>
        </div>
    );
}

export default App;
