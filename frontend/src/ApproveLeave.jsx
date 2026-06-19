import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ApproveLeave() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  const [requests, setRequests] = useState([]);

  // 🔒 Protect page
  useEffect(() => {
    if (!state || !state.department) {
      navigate("/staff/login");
      return;
    }

    fetch(`http://localhost:5000/staff/leave-requests/${state.department}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setRequests(data.requests);
      });
  }, [state, navigate]);

  const updateStatus = async (id, status, student_email) => {
    await fetch("http://localhost:5000/staff/leave/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, student_email }),
    });

    setRequests(requests.filter((r) => r.id !== id));
  };

  if (!state) return null;

  return (
    <div className="container mt-4 text-dark">
      <h3 className="fw-bold text-center mb-4">
        📝 Leave Requests – {state.department}
      </h3>

      {requests.length === 0 && (
        <p className="text-center text-muted">
          No pending leave requests
        </p>
      )}

      <div className="row g-4">
        {requests.map((r) => (
          <div className="col-md-6" key={r.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">
                  👤 {r.student_name}
                </h5>

                <p className="card-text">
                  <b>Reason:</b> {r.reason}
                </p>

                <p className="card-text">
                  <b>Duration:</b> {r.from_date} → {r.to_date}
                </p>

                <p className="card-text">
                  <b>Status:</b>{" "}
                  <span className="badge bg-warning text-dark">
                    {r.status}
                  </span>
                </p>

                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      updateStatus(r.id, "Approved", r.student_email)
                    }
                  >
                    ✅ Approve
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      updateStatus(r.id, "Rejected", r.student_email)
                    }
                  >
                    ❌ Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}

export default ApproveLeave;
