import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container mt-4">

          <h2>Dashboard</h2>

          <div className="row mt-4">

            <div className="col-md-3">
              <div className="card bg-primary text-white">
                <div className="card-body text-center">
                  <h5>Total Students</h5>
                  <h2>150</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card bg-success text-white">
                <div className="card-body text-center">
                  <h5>Paid Students</h5>
                  <h2>120</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card bg-warning">
                <div className="card-body text-center">
                  <h5>Pending Fees</h5>
                  <h2>30</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card bg-danger text-white">
                <div className="card-body text-center">
                  <h5>Monthly Income</h5>
                  <h2>₹5,25,000</h2>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;