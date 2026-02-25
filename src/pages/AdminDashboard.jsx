import Navbar from "../components/Navbar";

export default function AdminDashboard() {
    const username = localStorage.getItem("username");

    return (
        <>
            <Navbar />

            <div className="dashboard">
                <div className="welcome">
                    Welcome, {username || "User"} 👋
                </div>

                <div className="grid">

                    <div className="card">
                        <span className="badge inprogress">In Progress</span>
                        <h3>Group Project</h3>
                        <p>3 / 5 students submitted</p>
                        <button>Review</button>
                    </div>

                    <div className="card">
                        <span className="badge completed">Completed</span>
                        <h3>Mini Assignment</h3>
                        <p>Reviewed</p>
                    </div>

                </div>
            </div>
        </>
    );
}