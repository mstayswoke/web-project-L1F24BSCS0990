import React from "react";

function RegistrationChart({ users }) {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
        months.push({
            key,
            label: date.toLocaleString("en", { month: "short" }),
            count: users.filter(user => user.joined.startsWith(key)).length
        });
    }
    const maximum = Math.max(1, ...months.map(month => month.count));

    return (
        <section className="dashboard-section">
            <h3>User registrations</h3>
            <p className="chart-note">New accounts in the last six calendar months</p>
            <div className="bar-chart" aria-label="Registration bar chart">
                {months.map(month => (
                    <div className="bar-column" key={month.key}>
                        <div className="bar-track">
                            <div className="bar" style={{ height: (month.count / maximum * 82) + "%" }}>
                                <span className="bar-value">{month.count}</span>
                            </div>
                        </div>
                        <span>{month.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

function AccessChart({ users }) {
    const active = users.filter(user => user.access === "Active").length;
    const blocked = users.length - active;
    const percent = users.length ? active / users.length * 100 : 0;
    const background = "conic-gradient(var(--color-sage) 0% " + percent + "%, var(--color-terracotta) " + percent + "% 100%)";

    return (
        <section className="dashboard-section">
            <h3>Account access</h3>
            <p className="chart-note">Current active and blocked users</p>
            <div className="donut-wrap">
                <div className="donut" style={{ background }} role="img" aria-label={active + " active and " + blocked + " blocked accounts"}>
                    <div><strong>{users.length}</strong><span>Accounts</span></div>
                </div>
                <div className="legend">
                    <p><span className="dot"></span>Active <strong>{active}</strong></p>
                    <p><span className="dot blocked-dot"></span>Blocked <strong>{blocked}</strong></p>
                </div>
            </div>
        </section>
    );
}

export function DashboardCharts({ users }) {
    return (
        <div className="charts-grid">
            <RegistrationChart users={users} />
            <AccessChart users={users} />
        </div>
    );
}
