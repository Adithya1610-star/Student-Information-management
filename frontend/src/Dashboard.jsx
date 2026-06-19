import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard({ setLoggedIn, studentName, studentEmail }) {
  const navigate = useNavigate();

  return (
    <div className="container py-5 bg-white min-vh-100">

      {/* HEADER */}
      <h2 className="text-center text-dark mb-5">
        Welcome, <b>{studentName}</b> 🎓
      </h2>

      {/* DASHBOARD CARDS */}
      <div className="row g-4 justify-content-center">

        {/* PROFILE */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card shadow-sm text-center p-4 h-100 cursor-pointer"
            onClick={() => navigate(`/profile/${studentEmail}`)}
          >
            <h5>👤 Profile Details</h5>
          </div>
        </div>

        {/* ACADEMICS */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card shadow-sm text-center p-4 h-100 cursor-pointer"
            onClick={() =>
              navigate("/student/academics", {
                state: { studentEmail },
              })
            }
          >
            <h5>🎓 Academic Details</h5>
          </div>
        </div>

        {/* ATTENDANCE */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card shadow-sm text-center p-4 h-100 cursor-pointer"
            onClick={() =>
              navigate("/student/attendance", {
                state: { studentEmail },
              })
            }
          >
            <h5>📊 Attendance</h5>
          </div>
        </div>

        {/* APPLY OD */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card shadow-sm text-center p-4 h-100 cursor-pointer"
            onClick={() =>
              navigate("/student/apply-od", {
                state: { studentEmail },
              })
            }
          >
            <h5>📝 Apply OD</h5>
          </div>
        </div>

        {/* APPLY LEAVE */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card shadow-sm text-center p-4 h-100 cursor-pointer"
            onClick={() =>
              navigate("/student/apply-leave", {
                state: { studentEmail },
              })
            }
          >
            <h5>📝 Apply Leave</h5>
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card shadow-sm text-center p-4 h-100 cursor-pointer"
            onClick={() =>
              navigate("/student/achievements", {
                state: { studentEmail },
              })
            }
          >
            <h5>🏆 Achievements</h5>
          </div>
        </div>

      </div>

      {/* LOGOUT */}
      <div className="text-center mt-5">
        <button
          className="btn btn-danger px-4"
          onClick={() => {
            setLoggedIn(false);
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
