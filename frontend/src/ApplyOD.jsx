import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function ApplyOD() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [reason, setReason] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  if (!state || !state.studentEmail) {
    navigate("/");
    return null;
  }

  const submitOD = async () => {
    const res = await fetch("http://localhost:5000/student/apply-od", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentEmail: state.studentEmail,
        studentName: state.studentName,
        department: state.department || "CSE",
        reason,
        fromDate,
        toDate
      })
    });

    const data = await res.json();

    if (data.success) {
      alert("OD Applied Successfully ✅");
      navigate(-1);
    } else {
      alert("Failed to apply OD ❌");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5 text-dark">
      <div
        className="card shadow-lg w-100"
        style={{ maxWidth: "520px" }}
      >
        <div className="card-header bg-primary text-white text-center">
          <h4 className="mb-0">📝 Apply On-Duty</h4>
        </div>

        <div className="card-body px-4 py-4">
          {/* Reason */}
          <div className="mb-3">
            <label className="form-label fw-bold">Reason</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Enter OD reason"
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

          {/* Buttons */}
          <div className="d-flex justify-content-between mt-4">
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>

            <button
              className="btn btn-success px-4"
              onClick={submitOD}
            >
              Submit OD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplyOD;
