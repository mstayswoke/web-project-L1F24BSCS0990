import React, { useEffect, useRef, useState } from "react";

// Vite bundles these local images, so the directory works without an image service.
const photos = import.meta.glob("./avatar-*.jpg", { eager: true, import: "default" });

function Avatar({ user }) {
    const photo = user.demo && photos["./avatar-" + user.id + ".jpg"];
    const initials = user.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("");
    return photo ? <img className="avatar" src={photo} alt="" /> :
        <span className="avatar initials" aria-hidden="true">{initials}</span>;
}

function Profile({ user, onClose, onEdit }) {
    const dialog = useRef(null);
    useEffect(() => { dialog.current.showModal(); }, []);
    const details = {
        Email: user.email, Location: user.location, Phone: user.phone,
        Role: user.role, Access: user.access, Joined: user.joined, Reports: user.reports,
        Source: user.demo ? "Demo account" : "Registered user"
    };
    return (
        <dialog ref={dialog} onCancel={onClose} aria-label="User profile">
            <div className="section-heading"><h3>{user.name}</h3>
                <button className="secondary-button" onClick={onClose}>Close</button>
            </div>
            <dl>{Object.entries(details).map(([label, value]) =>
                <div className="detail" key={label}><dt>{label}</dt><dd>{value === 0 ? 0 : value || "Not provided"}</dd></div>
            )}</dl>
            <h4>Registered items</h4>
            {user.items?.length ? <ul>{user.items.map((item, i) =>
                <li key={i}>{item.name} · {item.status}</li>)}</ul> : <p>No items registered.</p>}
            <button className="action-button" onClick={() => { onClose(); onEdit(user); }}>Edit user</button>
        </dialog>
    );
}

export default function UserCard({ user, onEdit }) {
    const [open, setOpen] = useState(false);
    return (
        <article className="person">
            <div className="person-meta"><span>{user.role}</span>
                <span className={user.access === "Active" ? "enabled" : "disabled"}>● {user.access}</span>
            </div>
            <Avatar user={user} />
            <h4>{user.name}</h4>
            <span className="user-email">{user.email}</span>
            <div className="contacts">
                <div>{user.location || "Location not provided"}</div>
                <div>{user.phone || "Phone not provided"}</div>
            </div>
            <div className="person-actions">
                <button className="action-button" onClick={() => setOpen(true)}>View Profile</button>
                <button className="secondary-button" onClick={() => onEdit(user)}>Edit User</button>
            </div>
            {open && <Profile user={user} onClose={() => setOpen(false)} onEdit={onEdit} />}
        </article>
    );
}
