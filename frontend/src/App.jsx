import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

// Student pages
import Login from "./Login";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import StudentAcademics from "./StudentAcademics";
import StudentAttendance from "./StudentAttendance";
import ApplyOD from "./ApplyOD";
import ApplyLeave from "./ApplyLeave";
import Achievements from "./Achievements";

// Staff pages
import StaffLogin from "./StaffLogin";
import StaffDashboard from "./StaffDashboard";
import StaffProfile from "./StaffProfile";
import ManageStudents from "./ManageStudents";
import StaffAttendance from "./StaffAttendance";
import ApproveOD from "./ApproveOD";
import ApproveLeave from "./ApproveLeave";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");

  return (
    <BrowserRouter>
      <Routes>

        {/* ---------- STUDENT ROUTES ---------- */}

        {/* Student Login */}
        <Route
          path="/"
          element={
            <Login
              setLoggedIn={setLoggedIn}
              setStudentName={setStudentName}
              setStudentEmail={setStudentEmail}
            />
          }
        />

        {/* Student Dashboard */}
        <Route
          path="/dashboard"
          element={
            <Dashboard
              setLoggedIn={setLoggedIn}
              studentName={studentName}
              studentEmail={studentEmail}
            />
          }
        />

        {/* Student Profile */}
        <Route path="/profile/:email" element={<Profile />} />

        {/* Student Modules */}
        <Route path="/student/academics" element={<StudentAcademics />} />
        <Route path="/student/attendance" element={<StudentAttendance />} />
        <Route path="/student/apply-od" element={<ApplyOD />} />
        <Route path="/student/apply-leave" element={<ApplyLeave />} />
        <Route path="/student/achievements" element={<Achievements />} />

        {/* ---------- STAFF ROUTES ---------- */}

        {/* Staff Login */}
        <Route path="/staff/login" element={<StaffLogin />} />

        {/* Staff Dashboard */}
        <Route path="/staff/dashboard" element={<StaffDashboard />} />

        {/* Staff Modules */}
        <Route path="/staff/profile" element={<StaffProfile />} />
        <Route path="/staff/manage-students" element={<ManageStudents />} />
        <Route path="/staff/attendance" element={<StaffAttendance />} />
        <Route path="/staff/approve-od" element={<ApproveOD />} />
        <Route path="/staff/approve-leave" element={<ApproveLeave />} />
        

      </Routes>
    </BrowserRouter>
  );
}

export default App;
