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

    return (
        <>
            <header>
                <div className="brand-group">
                    <h1 id="logo">FoundIt<span>!</span></h1>
                    <p className="tagline">Because every lost item deserves a way back.</p>
                </div>
                <nav>
                    <a href="index.html">Home</a>
                    <a href="dashboard.html">Owner Dashboard</a>
                    <a href="admin-dashboard.html" className="active">Admin</a>
                    <a href="login.html" onClick={logOut}>{currentUser ? "Log out" : "Login"}</a>
                </nav>
            </header>

            <main className="admin-main">
                {!isAdmin ? (
                    <section className="dashboard-section">
                        <h3>Admin access required</h3>
                        <p>Sign in using an active administrator account to manage FoundIt users.</p>
                        <a className="add-button" href="login.html">Go to login</a>
                    </section>
                ) : (
                    <>
                        <section className="dashboard-header">
                            <div>
                                <p className="eyebrow">FOUNDIT / ADMINISTRATION</p>
                                <h2>Admin Dashboard</h2>
                                <p>Welcome, {currentUser.name}. Here is your recovery platform overview.</p>
                            </div>
                            <span className="demo-label">Classroom demo · Local data</span>
                        </section>

                        <section className="stats-grid" aria-label="Dashboard statistics">
                            <StatCard label="Total users" value={users.length} />
                            <StatCard label="Active accounts" value={activeUsers} />
                            <StatCard label="Blocked accounts" value={blockedUsers} highlight />
                            <StatCard label="Item reports" value={reports} />
                        </section>

                        <DashboardCharts users={users} />
                        <UserTable users={users} feedback={feedback} onEdit={setEditingUser} />
                        {editingUser && (
                            <EditUser user={editingUser}
                                isOwnAccount={editingUser.id === currentUser.id}
                                onSave={updateUser}
                                onClose={() => setEditingUser(null)}
                            />
                        )}
                    </>
                )}
            </main>
            <footer><p>&copy; 2026 FoundIt. Built to bring belongings back.</p></footer>
        </>
    );
}

export default App;
