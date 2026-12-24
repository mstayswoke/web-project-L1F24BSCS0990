import React, { useState } from "react";

import UserCard from "./UserCard.jsx";

export default function UserTable({ users, feedback, onEdit }) {
    const [cards, setCards] = useState(true);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");
    const [access, setAccess] = useState("");

    const query = search.trim().toLowerCase();
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) || (user.location || "").toLowerCase().includes(query);
        return matchesSearch && (!role || user.role === role) &&
            (!access || user.access === access);
    });

    return (
        <section className="directory">
            <div className="section-heading">
                <div>
                    <h3>User directory</h3>
                    <p className="chart-note">{filteredUsers.length} of {users.length} accounts</p>
                </div>
                <div className="switcher">
                    <button aria-pressed={cards} onClick={() => setCards(true)}>Cards</button>
                    <button aria-pressed={!cards} onClick={() => setCards(false)}>Table</button>
                </div>
            </div>
            <div className="filters">
                <label>Search users
                    <input type="search" placeholder="Name, email or city" value={search}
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
            {cards ? <div className="people-grid">
                {filteredUsers.map(user => <UserCard key={user.id} user={user} onEdit={onEdit} />)}
                {!filteredUsers.length && <p>No users match your filters.</p>}
            </div> : <div className="table-wrapper">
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
            </div>}
        </section>
    );
}
