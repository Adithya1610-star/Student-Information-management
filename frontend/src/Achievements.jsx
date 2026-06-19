import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Achievements() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const studentEmail = state?.studentEmail;

  const [achievements, setAchievements] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    organizer: "",
    eventDate: "",
    prize: "",
  });

  // 🔒 Protect page
  useEffect(() => {
    if (!studentEmail) {
      navigate("/");
      return;
    }

    fetchAchievements();
  }, [studentEmail, navigate]);

  // 🔹 Fetch achievements
  const fetchAchievements = () => {
    fetch(`http://localhost:5000/student/achievements/${studentEmail}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAchievements(data.achievements);
        }
      });
  };

  // 🔹 Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const d = new Date(form.eventDate);

    fetch("http://localhost:5000/student/add-achievement", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentEmail,
        organizer: form.organizer,
        eventDate: form.eventDate,
        month: d.getMonth() + 1,
        year: d.getFullYear(),
        prize: form.prize,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setShowForm(false);
          setForm({ organizer: "", eventDate: "", prize: "" });
          fetchAchievements();
        }
      });
  };

  return (
    <div className="container mt-4 text-dark">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">🏆 My Achievements</h4>
        </div>

        <div className="card-body">
          <button
            className="btn btn-success mb-3"
            onClick={() => setShowForm(!showForm)}
          >
            ➕ Add Achievement
          </button>

          {/* ADD FORM */}
          {showForm && (
            <form onSubmit={handleSubmit} className="border rounded p-3 mb-4">
              <div className="mb-3">
                <label className="form-label fw-bold">Organizer</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={form.organizer}
                  onChange={(e) =>
                    setForm({ ...form, organizer: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Event Date</label>
                <input
                  type="date"
                  className="form-control"
                  required
                  value={form.eventDate}
                  onChange={(e) =>
                    setForm({ ...form, eventDate: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Prize</label>
                <select
                  className="form-select"
                  required
                  value={form.prize}
                  onChange={(e) =>
                    setForm({ ...form, prize: e.target.value })
                  }
                >
                  <option value="">Select Prize</option>
                  <option value="1st">1st</option>
                  <option value="2nd">2nd</option>
                  <option value="3rd">3rd</option>
                  <option value="Participation">Participation</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary">
                Save Achievement
              </button>
            </form>
          )}

          {/* TABLE */}
          {achievements.length === 0 ? (
            <p className="text-muted">No achievements added</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>Organizer</th>
                    <th>Date</th>
                    <th>Month</th>
                    <th>Year</th>
                    <th>Prize</th>
                  </tr>
                </thead>
                <tbody>
                  {achievements.map((a) => (
                    <tr key={a.id}>
                      <td>{a.organizer}</td>
                      <td>{a.event_date}</td>
                      <td>{a.month}</td>
                      <td>{a.year}</td>
                      <td>{a.prize}</td>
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

export default Achievements;
