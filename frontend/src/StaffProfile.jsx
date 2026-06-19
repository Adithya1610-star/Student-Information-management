import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function StaffProfile() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  if (!state) {
    navigate("/staff/login");
    return null;
  }

  useEffect(() => {
    fetch(
      `http://localhost:5000/staff/profile/${encodeURIComponent(
        state.email
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProfile(data.profile);
        }
      });
  }, [state.email]);

  if (!profile) {
    return (
      <div className="container mt-5">
        <h4>Loading staff profile...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-black">
          <h4 className="mb-0">👤 Staff Profile</h4>
        </div>

        <div className="card-body">
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Designation:</b> {profile.designation}</p>
          <p><b>Qualification:</b> {profile.qualification}</p>
          <p><b>Area of Expertise:</b> {profile.expertise}</p>
          <p><b>Department:</b> {profile.department}</p>
          <p><b>Email:</b> {profile.email}</p>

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

export default StaffProfile;
