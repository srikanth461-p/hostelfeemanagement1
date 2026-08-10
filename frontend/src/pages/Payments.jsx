import { useState } from "react";
import api from "../services/api";

function Payments() {

  const [payment, setPayment] = useState({
    student: "",
    month: "",
    year: "",
    amount: "",
    due_date: "",
    payment_date: "",
    payment_status: "Paid",
    payment_method: "Cash",
    transaction_id: "",
    receipt_number: "",
    remarks: "",
  });

  const handleChange = (e) => {
    setPayment({
      ...payment,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("payments/", payment);

      alert("Payment Saved Successfully");

      console.log(response.data);

      setPayment({
        student: "",
        month: "",
        year: "",
        amount: "",
        due_date: "",
        payment_date: "",
        payment_status: "Paid",
        payment_method: "Cash",
        transaction_id: "",
        receipt_number: "",
        remarks: "",
      });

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
    <div className="container mt-5">

      <h2>Payment Form</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Student ID</label>
          <input
            type="number"
            className="form-control"
            name="student"
            value={payment.student}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Month</label>
          <input
            type="number"
            className="form-control"
            name="month"
            value={payment.month}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Year</label>
          <input
            type="number"
            className="form-control"
            name="year"
            value={payment.year}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Amount</label>
          <input
            type="number"
            className="form-control"
            name="amount"
            value={payment.amount}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Due Date</label>
          <input
            type="date"
            className="form-control"
            name="due_date"
            value={payment.due_date}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Payment Date</label>
          <input
            type="date"
            className="form-control"
            name="payment_date"
            value={payment.payment_date}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Payment Method</label>
          <select
            className="form-control"
            name="payment_method"
            value={payment.payment_method}
            onChange={handleChange}
          >
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>
            <option>Online</option>
          </select>
        </div>

        <button className="btn btn-success">
          Save Payment
        </button>

      </form>

    </div>
  );
}

export default Payments;