import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h3 className="text-center">🏨 Hostel</h3>

      <hr />

      <Link className="nav-link text-white" to="/dashboard">
        📊 Dashboard
      </Link>

      <Link className="nav-link text-white" to="/students">
        👨‍🎓 Students
      </Link>

      <Link className="nav-link text-white" to="/payments">
  💰 Payments
      </Link>

      <Link className="nav-link text-white" to="/reports">
        📈 Reports
      </Link>

    </div>
  );
}

export default Sidebar;