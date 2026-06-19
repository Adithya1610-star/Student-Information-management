import { useLocation, useNavigate } from "react-router-dom";

function StaffDashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/staff/login");
    return null;
  }

  return (
    <div className="container mt-4 text-dark">
      <div className="text-center mb-4">
        <h2 className="fw-bold">
          Welcome, {state.name} 👨‍🏫
        </h2>
        <p className="text-muted">{state.department} Department</p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* PROFILE */}
        <div className="col-md-4 col-sm-6">
          <div
            className="card shadow h-100 text-center staff-card"
            role="button"
            onClick={() => navigate("/staff/profile", { state })}
          >
            <div className="card-body">
              <h5 className="card-title">👤 Profile</h5>
              <p className="card-text text-muted">
                View staff profile details
              </p>
            </div>
          </div>
        </div>

        {/* MANAGE STUDENTS */}
        <div className="col-md-4 col-sm-6">
          <div
            className="card shadow h-100 text-center staff-card"
            role="button"
            onClick={() =>
              navigate("/staff/manage-students", {
                state: {
                  name: state.name,
                  email: state.email,
                  department: state.department,
                },
              })
            }
          >
            <div className="card-body">
              <h5 className="card-title">👥 Manage Students</h5>
              <p className="card-text text-muted">
                View & manage department students
              </p>
            </div>
          </div>
        </div>

        {/* PUT ATTENDANCE */}
        <div className="col-md-4 col-sm-6">
          <div
            className="card shadow h-100 text-center staff-card"
            role="button"
            onClick={() => navigate("/staff/attendance", { state })}
          >
            <div className="card-body">
              <h5 className="card-title">📊 Put Attendance</h5>
              <p className="card-text text-muted">
                Mark monthly attendance
              </p>
            </div>
          </div>
        </div>

        {/* APPROVE OD */}
        <div className="col-md-4 col-sm-6">
          <div
            className="card shadow h-100 text-center staff-card"
            role="button"
            onClick={() => navigate("/staff/approve-od", { state })}
          >
            <div className="card-body">
              <h5 className="card-title">✅ Approve OD</h5>
              <p className="card-text text-muted">
                Review OD requests
              </p>
            </div>
          </div>
        </div>

        {/* APPROVE LEAVE */}
        <div className="col-md-4 col-sm-6">
          <div
            className="card shadow h-100 text-center staff-card"
            role="button"
            onClick={() => navigate("/staff/approve-leave", { state })}
          >
            <div className="card-body">
              <h5 className="card-title">📝 Approve Leave</h5>
              <p className="card-text text-muted">
                Review leave applications
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StaffDashboard;
