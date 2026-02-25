import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();

    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    const initials = username
        ? username.split(" ").map(w => w[0]).join("").toUpperCase()
        : "U";

    return (
        <div className="navbar">
            <h3>Student Project Manager</h3>

            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <div className="avatar">{initials}</div>

                <div>
                    <div style={{ fontSize: "14px" }}>{username}</div>
                    <div style={{ fontSize: "11px", opacity: .7 }}>{role}</div>
                </div>

                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
            </div>
        </div>
    );
}