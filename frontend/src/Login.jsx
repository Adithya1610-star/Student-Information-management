import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ setLoggedIn, setStudentName, setStudentEmail }) {
  const navigate = useNavigate();

  // Student state
  const [studentEmail, setSEmail] = useState("");
  const [studentPassword, setSPassword] = useState("");

  // Staff state
  const [staffEmail, setStaffEmail] = useState("");
  const [staffPassword, setStaffPassword] = useState("");

  // Student login
  const handleStudentLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: studentEmail,
        password: studentPassword,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setLoggedIn(true);
      setStudentName(data.name);
      setStudentEmail(data.email);
      navigate("/dashboard");
    } else {
      alert("Invalid student login");
    }
  };

  // Staff login
  const handleStaffLogin = async () => {
    const res = await fetch("http://localhost:5000/staff/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: staffEmail,
        password: staffPassword,
      }),
    });

    const data = await res.json();

    if (data.success) {
      navigate("/staff/dashboard", { state: data });
    } else {
      alert("Invalid staff login");
    }
  };

  return (
  <div className="container-fluid vh-100 d-flex justify-content-center align-items-center ">
    <div className="d-flex justify-content-center align-items-center gap-5">

      {/* STUDENT LOGIN */}
      <div className="card shadow-lg p-4" style={{ width: "340px" }}>
        <h4 className="text-center text-primary mb-4">
          🎓 Student Login
        </h4>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Student Email"
          onChange={(e) => setSEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-4"
          placeholder="Password"
          onChange={(e) => setSPassword(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleStudentLogin}
        >
          Login
        </button>
      </div>

      {/* STAFF LOGIN */}
      <div className="card shadow-lg p-4" style={{ width: "340px" }}>
        <h4 className="text-center text-success mb-4">
          👨‍🏫 Staff Login
        </h4>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Staff Email"
          onChange={(e) => setStaffEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-4"
          placeholder="Password"
          onChange={(e) => setStaffPassword(e.target.value)}
        />

        <button
          className="btn btn-success w-100"
          onClick={handleStaffLogin}
        >
          Login
        </button>
      </div>

    </div>
  </div>
);

  
}

export default Login;
