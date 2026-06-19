import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function StudentAcademics() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const studentEmail = state?.studentEmail;

  const [semester, setSemester] = useState(1);
  const [subjects, setSubjects] = useState([]);

  // 🔒 Protect page
  useEffect(() => {
    if (!studentEmail) {
      navigate("/");
    }
  }, [studentEmail, navigate]);

  // 🔹 Fetch marks from DB
  useEffect(() => {
    fetch(
      `http://localhost:5000/student/academics/${encodeURIComponent(
        studentEmail
      )}/${semester}`
    )
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setSubjects(data.subjects);
        } else {
          setSubjects([]);
        }
      });
  }, [studentEmail, semester]);

  return (
    <div className="container mt-5 text-dark">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">🎓 Academic Details</h4>
        </div>

        <div className="card-body">
          <p>
            <b>Student:</b> {studentEmail}
          </p>

          {/* Semester Select */}
          <div className="mb-3">
            <label className="form-label fw-bold">Select Semester</label>
            <select
              className="form-select"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
              <option value="6">Semester 6</option>
              <option value="7">Semester 7</option>
              <option value="8">Semester 8</option>
            </select>
          </div>

          {/* Table */}
          {subjects.length === 0 ? (
            <p className="text-muted mt-4">No data available</p>
          ) : (
            <div className="table-responsive mt-4">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>Subject</th>
                    <th>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((s, i) => (
                    <tr key={i}>
                      <td>{s.subject}</td>
                      <td className="fw-bold">{s.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <button
            className="btn btn-secondary mt-3"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentAcademics;
  