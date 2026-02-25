import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");

    const login = (role) => {
        if (!username.trim()) {
            alert("Please enter username");
            return;
        }

        localStorage.setItem("username", username);
        localStorage.setItem("role", role);

        role === "student" ? navigate("/student") : navigate("/admin");
    };

    return (
        <div className="container">
            <h2>Student Project Manager</h2>

            <input
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input type="password" placeholder="Password" />

            <button onClick={() => login("Student")}>Student Login</button>
            <button onClick={() => login("Teacher")}>Teacher Login</button>
        </div>
    );
}