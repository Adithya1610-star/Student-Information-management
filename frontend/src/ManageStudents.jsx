import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ManageStudents() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!state || !state.department) {
      navigate("/staff/login");
    }
  }, [state, navigate]);

  useEffect(() => {
    if (state?.department) {
      fetch(
        `http://localhost:5000/staff/students/${encodeURIComponent(
          state.department
        )}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setStudents(data.students);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [state]);

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading students...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 mt-4">

      {/* HEADER */}
      <div className="text-center mb-4">
        <h1 className="fw-bold display-6 text-primary">
          👥 Manage Students
        </h1>
        <h5 className="text-dark">
          {state?.department}
        </h5>
        <p className="text-muted">
          List of students under your department
        </p>
      </div>

      {/* STUDENT LIST */}
      {students.length === 0 ? (
        <div className="alert alert-warning text-center">
          No students found
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {students.map((stu, index) => (
            <div className="col" key={index}>
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body">
                  <h6 className="fw-bold text-primary mb-2">
                    {stu.name}
                  </h6>
                  <p className="mb-1 small">
                    <strong>Email:</strong> {stu.email}
                  </p>
                  <p className="mb-0 small text-muted">
                    {stu.department}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BACK BUTTON */}
      <div className="text-center mt-5">
        <button
          className="btn btn-secondary px-4"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
    </div>
  );
}

export default ManageStudents;