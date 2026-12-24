import React, { useState } from "react";

export default function UserTable({ users, feedback, onEdit }) {
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");
    const [access, setAccess] = useState("");

    const query = search.trim().toLowerCase();
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query);
        return matchesSearch && (!role || user.role === role) &&
            (!access || user.access === access);
    });

    return (
        <section className="dashboard-section">
            <div className="section-heading">
                <div>
                    <h3>User management</h3>
                    <p className="chart-note">View accounts and update profile details, roles or access.</p>
                </div>
                <span className="result-count">{filteredUsers.length} users shown</span>
            </div>
            <div className="filters">
                <label>Search users
                    <input type="search" placeholder="Name or email" value={search}
                        onChange={event => setSearch(event.target.value)} />
                </label>
                <label>Role
                    <select value={role} onChange={event => setRole(event.target.value)}>
                        <option value="">All roles</option><option>Admin</option><option>Owner</option>
                    </select>
                </label>
                <label>Access
                    <select value={access} onChange={event => setAccess(event.target.value)}>
                        <option value="">All access</option><option>Active</option><option>Blocked</option>
                    </select>
                </label>
            </div>
            <p className="feedback" role="status">{feedback}</p>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr><th>User</th><th>Role</th><th>Access</th><th>Reports</th><th>Joined</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => (
                            <tr key={user.id}>
                                <td>
                                    <span className="user-name">{user.name}</span>
                                    <span className="user-email">{user.email}</span>
                                    <span className="user-source">{user.demo ? "Demo data" : "Registered user"}</span>
                                </td>
                                <td>{user.role}</td>
                                <td><span className={"status-badge " + (user.access === "Active" ? "safe" : "pending")}>{user.access}</span></td>
                                <td>{user.reports}</td>
                                <td>{user.joined}</td>
                                <td><button className="action-button" onClick={() => onEdit(user)}>Edit</button></td>
                            </tr>
                        ))}
                        {filteredUsers.length === 0 && (
                            <tr><td colSpan="6">No users match your filters.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
