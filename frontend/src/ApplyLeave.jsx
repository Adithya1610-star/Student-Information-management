import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ApplyLeave() {
  const location = useLocation();
  const navigate = useNavigate();

  const studentEmail = location.state?.studentEmail;

  const [reason, setReason] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [message, setMessage] = useState("");

  // 🔒 Protect page
  useEffect(() => {
    if (!studentEmail) {
      navigate("/");
    }
  }, [studentEmail, navigate]);

  const applyLeave = async () => {
    if (!reason || !fromDate || !toDate) {
      alert("Please fill all fields");
      return;
    }

    const res = await fetch("http://localhost:5000/student/apply-leave", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentEmail,
        reason,
        fromDate,
        toDate,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setMessage("✅ Leave applied successfully");
      setReason("");
      setFromDate("");
      setToDate("");
    } else {
      setMessage("❌ Failed to apply leave");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5 text-dark">
      <div
        className="card shadow-lg w-100"
        style={{ maxWidth: "520px" }}
      >
        <div className="card-header bg-warning text-dark text-center">
          <h4 className="mb-0">📝 Apply Leave</h4>
        </div>

        <div className="card-body px-4 py-4">
          <p className="mb-3">
            <b>Student:</b> {studentEmail}
          </p>

          {/* Reason */}
          <div className="mb-3">
            <label className="form-label fw-bold">Reason</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter leave reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>

          {/* Dates */}
          <div className="row">
            <div className="col-6 mb-3">
              <label className="form-label fw-bold">From Date</label>
              <input
                type="date"
                className="form-control"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div className="col-6 mb-3">
              <label className="form-label fw-bold">To Date</label>
              <input
                type="date"
                className="form-control"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
          </div>

          {/* Message */}
          {message && (
            <div className="alert alert-info mt-3 mb-0">
              {message}
            </div>
          )}

          {/* Buttons */}
          <div className="d-flex justify-content-between mt-4">
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>

            <button
              className="btn btn-warning px-4"
              onClick={applyLeave}
            >
              Submit Leave
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplyLeave;
