import React, { useState, useEffect, useRef } from "react";

export default function EditUser({ user, isOwnAccount, onSave, onClose }) {
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [location, setLocation] = useState(user.location || "");
    const [phone, setPhone] = useState(user.phone || "");
    const [role, setRole] = useState(user.role);
    const [access, setAccess] = useState(user.access);
    const [error, setError] = useState("");
    const dialog = useRef(null);

    useEffect(() => {
        dialog.current.showModal();
    }, []);

    function handleSubmit(event) {
        event.preventDefault();
        if (name.trim().length < 3) {
            setError("Enter a name with at least three characters.");
            return;
        }
        if (phone.trim() && !/^[+()0-9 .-]+$/.test(phone.trim())) {
            setError("Use digits, spaces, parentheses, + or - for the phone number.");
            return;
        }
        const message = onSave({ location: location.trim(), phone: phone.trim(), name: name.trim(), email: email.trim().toLowerCase(), role, access });
        if (message) setError(message);
    }

    return (
        <dialog ref={dialog} onCancel={onClose} aria-labelledby="edit-title">
            <form onSubmit={handleSubmit}>
                <div className="section-heading">
                    <h3 id="edit-title">Edit user</h3>
                    <button type="button" onClick={onClose} className="secondary-button" aria-label="Close">✕</button>
                </div>
                <p className="chart-note">Account #{user.id}</p>
                <label>Full name
                    <input value={name} onChange={event => setName(event.target.value)} required minLength={3} maxLength={50} />
                </label>
                <label>Email address
                    <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
                </label>
                <label>Location
                    <input value={location} maxLength={70} placeholder="City, country" onChange={event => setLocation(event.target.value)} />
                </label>
                <label>Phone
                    <input type="tel" value={phone} maxLength={25} onChange={event => setPhone(event.target.value)} />
                </label>
                <label>Role
                    <select value={role} disabled={isOwnAccount} onChange={event => setRole(event.target.value)}>
                        <option>Owner</option><option>Admin</option>
                    </select>
                </label>
                <label>Access
                    <select value={access} disabled={isOwnAccount} onChange={event => setAccess(event.target.value)}>
                        <option>Active</option><option>Blocked</option>
                    </select>
                </label>
                <p className="chart-note">{isOwnAccount ? "You cannot change your own admin role or access." : "Blocked accounts cannot sign in."}</p>
                <p role="alert" className="error-text">{error}</p>
                <div className="dialog-actions">
                    <button type="button" onClick={onClose} className="secondary-button">Cancel</button>
                    <button type="submit" className="action-button">Save changes</button>
                </div>
            </form>
        </dialog>
    );
}
