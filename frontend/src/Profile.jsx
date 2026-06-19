import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Profile() {
  const { email } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/profile/${decodeURIComponent(email)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProfile(data.profile);
        }
      });
  }, [email]);

  if (!profile) {
    return (
      <div className="container mt-5 text-dark">
        <h4>Loading profile...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5 text-dark">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">👤 Student Profile</h4>
        </div>

        <div className="card-body">
          <p><b>Name:</b> {profile.name}</p>
          <p><b>Class:</b> {profile.class_year}</p>
          <p><b>Register No:</b> {profile.reg_no}</p>
          <p><b>Roll No:</b> {profile.roll_no}</p>
          <p><b>Email:</b> {profile.email}</p>
          <p><b>Admission:</b> {profile.admission_mode}</p>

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

export default Profile;
