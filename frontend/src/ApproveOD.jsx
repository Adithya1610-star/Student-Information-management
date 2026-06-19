import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ApproveOD() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  const [requests, setRequests] = useState([]);

  // 🔒 Protect page + fetch requests
  useEffect(() => {
    if (!state || !state.department) {
      navigate("/staff/login");
      return;
    }

    fetch(`http://localhost:5000/staff/od-requests/${state.department}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setRequests(data.requests);
      });
  }, [state, navigate]);

  // ✅ APPROVE / REJECT HANDLER
  const handleAction = (id, status, student_email) => {
    fetch("http://localhost:5000/staff/od/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, student_email })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert(`OD ${status} successfully`);
          setRequests(prev => prev.filter(r => r.id !== id));
        }
      });
  };

  if (!state) return null;

  return (
    <div className="container mt-5 text-dark">
      <h2 className="mb-4">✅ OD Requests</h2>

      {requests.length === 0 && (
        <p className="text-muted">No pending OD requests</p>
      )}

      {requests.map(r => (
        <div
          key={r.id}
          className="card shadow-sm mb-3"
          style={{ maxWidth: "500px" }}
        >
          <div className="card-body">
            <p><b>Name:</b> {r.student_name}</p>
            <p><b>Email:</b> {r.student_email}</p>
            <p><b>Reason:</b> {r.reason}</p>
            <p>
              <b>Duration:</b> {r.from_date} → {r.to_date}
            </p>
            <p>
              <b>Status:</b>{" "}
              <span className="fw-bold">{r.status}</span>
            </p>

            {/* ACTION BUTTONS */}
            <div className="d-flex gap-2 mt-3">
              <button
                className="btn btn-success btn-sm"
                onClick={() =>
                  handleAction(r.id, "Approved", r.student_email)
                }
              >
                Approve
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() =>
                  handleAction(r.id, "Rejected", r.student_email)
                }
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ApproveOD;
