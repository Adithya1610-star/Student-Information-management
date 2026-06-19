import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function StaffAttendance() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [days, setDays] = useState([]);

  // 🔒 Protect route
  useEffect(() => {
    if (!state || !state.department) {
      navigate("/staff/login");
    }
  }, [state, navigate]);

  // 🔹 Fetch students
  useEffect(() => {
    if (state?.department) {
      fetch(
        `http://localhost:5000/staff/students/${encodeURIComponent(
          state.department
        )}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.success) setStudents(data.students);
        });
    }
  }, [state]);

  // 🔹 Generate days
  useEffect(() => {
    if (month && year) {
      const m = Number(month);
      const y = Number(year);
      const totalDays = new Date(y, m, 0).getDate();

      const GOVT_HOLIDAYS = [
        `${y}-01-26`,
        `${y}-08-15`,
        `${y}-10-02`,
        `${y}-12-25`,
      ];

      const generated = [];
      for (let d = 1; d <= totalDays; d++) {
        const dateObj = new Date(y, m - 1, d);
        const dateStr = dateObj.toISOString().split("T")[0];

        generated.push({
          date: dateStr,
          status:
            dateObj.getDay() === 0 || GOVT_HOLIDAYS.includes(dateStr)
              ? "Holiday"
              : "",
        });
      }
      setDays(generated);
    }
  }, [month, year]);

  const markStatus = (index, status) => {
    const updated = [...days];
    updated[index].status = status;
    setDays(updated);
  };

  const submitAttendance = async () => {
    await fetch("http://localhost:5000/attendance/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_email: selectedStudent.email,
        days,
        month,
        year,
      }),
    });

    await fetch(
      `http://localhost:5000/attendance/calculate/${selectedStudent.email}/${month}/${year}`
    );

    alert("✅ Attendance saved & calculated");
    setSelectedStudent(null);
    setMonth("");
    setYear("");
    setDays([]);
  };

  return (
    <div className="container mt-4 text-dark">
      <h3 className="fw-bold text-center mb-4">
        📊 Put Attendance – {state?.department}
      </h3>

      {/* STUDENT LIST */}
      {!selectedStudent && (
        <div className="row g-4">
          {students.map((stu, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div
                className="card shadow-sm text-center h-100"
                role="button"
                onClick={() => setSelectedStudent(stu)}
              >
                <div className="card-body">
                  <h5 className="card-title">{stu.name}</h5>
                  <p className="card-text text-muted">{stu.email}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ATTENDANCE SECTION */}
      {selectedStudent && (
        <>
          <div className="card shadow mt-4">
            <div className="card-body">
              <h5 className="fw-bold">
                Student: {selectedStudent.name}
              </h5>

              <div className="row g-3 mt-2">
                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                  >
                    <option value="">Select Month</option>
                    {[...Array(12)].map((_, i) => (
                      <option key={i} value={i + 1}>
                        {new Date(0, i).toLocaleString("default", {
                          month: "long",
                        })}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                  >
                    <option value="">Select Year</option>
                    <option>2024</option>
                    <option>2025</option>
                    <option>2026</option>
                  </select>
                </div>
              </div>

              {/* DAYS */}
              {days.length > 0 && (
                <div className="mt-4">
                  {days.map((day, index) => (
                    <div
                      key={index}
                      className="d-flex align-items-center mb-2"
                    >
                      <span className="me-3">{day.date}</span>

                      {day.status === "Holiday" ? (
                        <span className="badge bg-secondary">
                          Holiday
                        </span>
                      ) : (
                        <>
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() =>
                              markStatus(index, "Present")
                            }
                          >
                            Present
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              markStatus(index, "Absent")
                            }
                          >
                            Absent
                          </button>
                        </>
                      )}
                    </div>
                  ))}

                  <button
                    className="btn btn-primary mt-3"
                    onClick={submitAttendance}
                  >
                    Submit Month Attendance
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}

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

export default StaffAttendance;
