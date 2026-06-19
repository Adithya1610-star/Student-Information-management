  import { useEffect, useState } from "react";
  import { useNavigate, useLocation } from "react-router-dom";

  function StudentAttendance() {
    const navigate = useNavigate();
    const location = useLocation();

    // ✅ READ FROM ROUTER STATE
    const studentEmail = location.state?.studentEmail;

    const [year, setYear] = useState(new Date().getFullYear());
    const [summary, setSummary] = useState({});

    // 🔒 Protect page
    useEffect(() => {
      if (!studentEmail) {
        navigate("/");
      }
    }, [studentEmail, navigate]);

    // 🔹 Fetch attendance from DB
    useEffect(() => {
      if (!studentEmail) return;

      fetch(
        `http://localhost:5000/student/attendance/summary/${encodeURIComponent(
          studentEmail
        )}/${year}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setSummary(data.summary);
          } else {
            setSummary({});
          }
        })
        .catch(() => setSummary({}));
    }, [studentEmail, year]);

    const months = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ];

    return (
      <div className="container mt-5 text-dark">
        <div className="card shadow-lg">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">📊 Attendance Summary</h4>
          </div>

          <div className="card-body">
            <p>
              <b>Student:</b> {studentEmail}
            </p>

            {/* Year Select */}
            <div className="mb-3 col-md-3">
              <label className="form-label fw-bold">Select Year</label>
              <select
                className="form-select"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="2024">2024</option>
                <option value="2025">2025</option>
              </select>
            </div>

            {/* Attendance Table */}
            <div className="table-responsive mt-4">
              <table className="table table-bordered table-striped align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Month</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Total Days</th>
                    <th>Percentage</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {months.map((m, index) => {
                    const data = summary[index + 1];

                    return (
                      <tr key={index}>
                        <td className="fw-bold">{m}</td>

                        {data ? (
                          <>
                            <td>{data.present}</td>
                            <td>{data.absent}</td>
                            <td>{data.total}</td>
                            <td>{data.percentage}%</td>
                            <td
                              className={`fw-bold ${
                                data.percentage < 80
                                  ? "text-danger"
                                  : "text-success"
                              }`}
                            >
                              {data.percentage < 80 ? "Below 80%" : "OK"}
                            </td>
                          </>
                        ) : (
                          <td colSpan="5" className="text-muted text-center">
                            Not updated
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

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

  export default StudentAttendance;
