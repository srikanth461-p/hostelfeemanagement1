import { useEffect, useState } from "react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Students() {
  const [students, setStudents] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [student, setStudent] = useState({
    full_name: "",
    father_name: "",
    phone: "",
    email: "",
    gender: "Male",
    address: "",
    room_number: "",
    joining_date: "",
    monthly_fee: "",
    payment_status: "Pending",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get("students/");
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("students/", student);

      alert("Student Added Successfully");

      setStudent({
        full_name: "",
        father_name: "",
        phone: "",
        email: "",
        gender: "Male",
        address: "",
        room_number: "",
        joining_date: "",
        monthly_fee: "",
        payment_status: "Pending",
      });

      setShowForm(false);

      fetchStudents();

    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(JSON.stringify(error.response.data));
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container mt-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <h2>👨‍🎓 Student Management</h2>

            <button
              className="btn btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? "✖ Close" : "➕ Add Student"}
            </button>

          </div>

          {/* ADD STUDENT FORM */}

          {showForm && (
            <div className="card shadow mb-4">

              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Add New Student</h5>
              </div>

              <div className="card-body">

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label>Full Name</label>

                      <input
                        type="text"
                        className="form-control"
                        name="full_name"
                        value={student.full_name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Father Name</label>

                      <input
                        type="text"
                        className="form-control"
                        name="father_name"
                        value={student.father_name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Phone</label>

                      <input
                        type="text"
                        className="form-control"
                        name="phone"
                        value={student.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Email</label>

                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={student.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Gender</label>

                      <select
                        className="form-control"
                        name="gender"
                        value={student.gender}
                        onChange={handleChange}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Room Number</label>

                      <input
                        type="text"
                        className="form-control"
                        name="room_number"
                        value={student.room_number}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Joining Date</label>

                      <input
                        type="date"
                        className="form-control"
                        name="joining_date"
                        value={student.joining_date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Monthly Fee</label>

                      <input
                        type="number"
                        className="form-control"
                        name="monthly_fee"
                        value={student.monthly_fee}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Payment Status</label>

                      <select
                        className="form-control"
                        name="payment_status"
                        value={student.payment_status}
                        onChange={handleChange}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label>Address</label>

                      <textarea
                        className="form-control"
                        name="address"
                        value={student.address}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-success"
                  >
                    💾 Save Student
                  </button>

                </form>

              </div>

            </div>
          )}

          {/* STUDENT TABLE */}

          <div className="card shadow">

            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">Student List</h5>
            </div>

            <div className="card-body">

              <div className="table-responsive">

                <table className="table table-bordered table-striped">

                  <thead className="table-dark">

                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Room</th>
                      <th>Monthly Fee</th>
                      <th>Status</th>
                    </tr>

                  </thead>

                  <tbody>

                    {students.length > 0 ? (

                      students.map((item) => (

                        <tr key={item.id}>

                          <td>{item.id}</td>
                          <td>{item.full_name}</td>
                          <td>{item.phone}</td>
                          <td>{item.room_number}</td>
                          <td>₹{item.monthly_fee}</td>

                          <td>
                            <span
                              className={
                                item.payment_status === "Paid"
                                  ? "badge bg-success"
                                  : "badge bg-warning text-dark"
                              }
                            >
                              {item.payment_status}
                            </span>
                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="6" className="text-center">
                          No students found
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Students;