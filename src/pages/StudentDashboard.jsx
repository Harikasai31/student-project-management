import Navbar from "../components/Navbar";

export default function StudentDashboard() {
    const username = localStorage.getItem("username");

    return (
        <>
            <Navbar />

            <div className="dashboard">
                <div className="welcome">
                    Welcome back, {username || "User"} 👋
                </div>

                <div className="grid">

                    <div className="card">
                        <span className="badge inprogress">In Progress</span>
                        <h3>Frontend Module</h3>

                        <div className="progress">
                            <div className="progress-bar"></div>
                        </div>

                        <input type="file" />
                        <button>Submit</button>
                    </div>

                    <div className="card">
                        <span className="badge completed">Completed</span>
                        <h3>Documentation</h3>
                        <p>Already submitted</p>
                    </div>

                </div>
            </div>
        </>
    );
}