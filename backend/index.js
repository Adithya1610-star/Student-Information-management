const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "YOUR_DB_USER",
  password: "YOUR_DB_PASSWORD",
  database: "sims",
});

db.connect((err) => {
  if (err) {
    console.error("DB Connection Failed ❌", err);
  } else {
    console.log("DB Connected ✅");
  }
});

/* =====================================================
   STUDENT LOGIN
===================================================== */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT name, email FROM students WHERE email=? AND password=?";
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json({ success: false });

    if (result.length > 0) {
      res.json({
        success: true,
        name: result[0].name,
        email: result[0].email,
      });
    } else {
      res.json({ success: false });
    }
  });
});

/* =====================================================
   STUDENT PROFILE
===================================================== */
app.get("/profile/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  const sql = "SELECT * FROM student_profile WHERE student_email=?";
  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ success: false });

    if (result.length > 0) {
      res.json({ success: true, profile: result[0] });
    } else {
      res.json({ success: false });
    }
  });
});

/* =====================================================
   STAFF LOGIN (ONLY ONE — IMPORTANT)
===================================================== */
app.post("/staff/login", (req, res) => {
  const { email, password } = req.body;

  const sql = `
    SELECT s.name, s.email, p.department
    FROM staff s
    JOIN staff_profile p ON s.email = p.staff_email
    WHERE s.email = ? AND s.password = ?
  `;

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }

    if (result.length > 0) {
      res.json({
        success: true,
        name: result[0].name,
        email: result[0].email,
        department: result[0].department,
      });
    } else {
      res.json({ success: false });
    }
  });
});

/* =====================================================
   STAFF PROFILE
===================================================== */
app.get("/staff/profile/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  const sql = "SELECT * FROM staff_profile WHERE staff_email=?";
  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ success: false });

    if (result.length > 0) {
      res.json({ success: true, profile: result[0] });
    } else {
      res.json({ success: false });
    }
  });
});

/* =====================================================
   STAFF → MANAGE STUDENTS (DEPARTMENT-WISE)
===================================================== */
app.get("/staff/students/:department", (req, res) => {
  const department = decodeURIComponent(req.params.department);

  const sql = `
    SELECT name, email, department
    FROM students
    WHERE department = ?
  `;

  db.query(sql, [department], (err, result) => {
    if (err) return res.status(500).json({ success: false });

    res.json({
      success: true,
      students: result,
    });
  });
});



app.post("/staff/attendance", (req, res) => {
  const { student_email, department, date, status } = req.body;

  if (!status || !["Present", "Absent", "Holiday"].includes(status)) {
    return res.status(400).json({ 
      success: false, 
      message: "Invalid attendance status" 
    });
  }

  const d = new Date(date);
  const month = d.getMonth() + 1;
  const year = d.getFullYear();

  const sql = `
    INSERT INTO attendance
    (student_email, department, date, status, month, year)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [student_email, department, date, status, month, year],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false });
      }
      res.json({ success: true });
    }
  );
});


app.get("/student/attendance/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  const sql = `
    SELECT date, status
    FROM attendance
    WHERE student_email=?
    ORDER BY date
  `;

  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ success: false });
    res.json({ success: true, attendance: result });
  });
});

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sims@gmail.com",
    pass: "123", 
  },
});
app.get("/test-mail", (req, res) => {
  const mailOptions = {
    from: "sims@gmail.com",
    to: "student@drngpit.ac.in",
    subject: "✅ Attendance Mail Test",
    text: "This is a test mail from SIMS project.",
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.error(err);
      return res.send("Mail failed ❌");
    }
    res.send("Mail sent successfully ✅");
  });
});


app.post("/attendance/save", (req, res) => {
  const { student_email, days, month, year } = req.body;

  days.forEach((d) => {
    if (!d.status) return;   // ✅ Skip empty values

    if (!["Present", "Absent", "Holiday"].includes(d.status)) return; // ✅ Safety

    db.query(
      `INSERT INTO attendance 
       (student_email, date, status, month, year)
       VALUES (?, ?, ?, ?, ?)`,
      [student_email, d.date, d.status, month, year],
      (err) => {
        if (err) console.error(err);
      }
    );
  });

  res.json({ success: true });
});


app.post("/attendance/calculate", (req, res) => {
  const { student_email, month, year } = req.body;

  // count working days
  const totalSql = `
    SELECT COUNT(*) AS total
    FROM attendance
    WHERE student_email=? AND month=? AND year=? AND status!='Holiday'
  `;

  // count present days
  const presentSql = `
    SELECT COUNT(*) AS present
    FROM attendance
    WHERE student_email=? AND month=? AND year=? AND status='Present'
  `;

  db.query(totalSql, [student_email, month, year], (err, totalRes) => {
    if (err) return res.status(500).json({ success: false });

    db.query(presentSql, [student_email, month, year], (err, presentRes) => {
      if (err) return res.status(500).json({ success: false });

      const totalDays = totalRes[0].total;
      const presentDays = presentRes[0].present;
      const percentage =
        totalDays === 0 ? 0 : (presentDays / totalDays) * 100;

      // save summary
      db.query(
        `INSERT INTO attendance_summary
         (student_email, month, year, total_days, present_days, percentage)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          student_email,
          month,
          year,
          totalDays,
          presentDays,
          percentage.toFixed(2),
        ]
      );

      // 🔴 SEND MAIL IF BELOW 80%
      if (percentage < 80) {
        transporter.sendMail({
          from: "sims@gmail.com",
          to: student_email,
          subject: "⚠ Attendance Warning",
          text: `
Dear Student,

Your attendance for ${month}/${year} is ${percentage.toFixed(2)}%.

This is below the required 80%.
Please improve your attendance.

Regards,
CSE Department
`,
        });
      }

      res.json({
        success: true,
        percentage: percentage.toFixed(2),
      });
    });
  });
});


app.get("/attendance/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  db.query(
    "SELECT * FROM attendance WHERE student_email=?",
    [email],
    (err, result) => {
      if (err) return res.status(500).json({ success: false });
      res.json(result);
    }
  );
});

app.get("/attendance/calculate/:email/:month/:year", (req, res) => {
  const email = decodeURIComponent(req.params.email);
  const month = Number(req.params.month);
  const year = Number(req.params.year);

  const sql = `
    SELECT status
    FROM attendance
    WHERE student_email = ?
    AND month = ?
    AND year = ?
  `;

  db.query(sql, [email, month, year], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }

    if (rows.length === 0) {
      return res.json({ success: false, message: "No attendance data" });
    }

    let present = 0;
    let workingDays = 0;

    rows.forEach(r => {
      if (r.status !== "Holiday") {
        workingDays++;
        if (r.status === "Present") present++;
      }
    });

    const percentage = (present / workingDays) * 100;

    // 🔴 SEND MAIL IF BELOW 80
    if (percentage < 80) {
      sendAttendanceMail(email, percentage, month, year);
    }

    res.json({
      success: true,
      present,
      workingDays,
      percentage: percentage.toFixed(2)
    });
  });
});


function sendAttendanceMail(email, percentage, month, year) {
  const mailOptions = {
    from: "sims@gmail.com",
    to: email,
    subject: "⚠ Attendance Alert",
    text: `
Dear Student,

Your attendance for ${month}/${year} is ${percentage.toFixed(2)}%.

⚠ Attendance is below 80%.
Please contact your class advisor.

– SIMS Portal
`
  };

  transporter.sendMail(mailOptions, (err) => {
    if (err) {
      console.error("❌ Mail Error:", err);
    } else {
      console.log("✅ Attendance mail sent to", email);
    }
  });
}


app.get("/student/attendance/summary/:email/:year", (req, res) => {
  const email = decodeURIComponent(req.params.email);
  const year = req.params.year;

  const sql = `
    SELECT 
      month,
      SUM(status = 'Present') AS present_days,
      SUM(status = 'Absent') AS absent_days,
      SUM(status IN ('Present','Absent')) AS working_days
    FROM attendance
    WHERE student_email = ?
      AND year = ?
    GROUP BY month
  `;

  db.query(sql, [email, year], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }

    const summary = {};
    result.forEach((r) => {
      const percentage =
        r.working_days > 0
          ? ((r.present_days / r.working_days) * 100).toFixed(2)
          : 0;

      summary[r.month] = {
        present: r.present_days,
        absent: r.absent_days,
        total: r.working_days,
        percentage,
      };
    });

    res.json({ success: true, summary });
  });
});


app.get("/student/academics/:email/:semester", (req, res) => {
  const email = decodeURIComponent(req.params.email);
  const semester = req.params.semester;

  const sql = `
    SELECT subject, grade
    FROM student_academics
    WHERE student_email = ? AND semester = ?
  `;

  db.query(sql, [email, semester], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }

    res.json({
      success: true,
      subjects: result
    });
  });
});


app.post("/student/apply-od", (req, res) => {
  const { studentEmail, studentName, reason, fromDate, toDate } = req.body;

  // 🔹 Fetch department from students table
  db.query(
    "SELECT department FROM students WHERE email = ?",
    [studentEmail],
    (err, result) => {
      if (err || result.length === 0) {
        console.error("Student not found");
        return res.status(500).json({ success: false });
      }

      const department = result[0].department;

      db.query(
        `
        INSERT INTO od_requests
        (student_email, student_name, department, reason, from_date, to_date, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Pending')
        `,
        [studentEmail, studentName, department, reason, fromDate, toDate],
        (err2) => {
          if (err2) {
            console.error(err2);
            return res.status(500).json({ success: false });
          }
          res.json({ success: true });
        }
      );
    }
  );
});




app.get("/student/od/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  db.query(
   "SELECT * FROM od_requests WHERE student_email=? ORDER BY applied_at DESC",
    [email],
    (err, result) => {
      if (err) return res.status(500).json({ success: false });
      res.json({ success: true, requests: result });
    }
  );
});

app.get("/staff/od-requests/:department", (req, res) => {
  const department = req.params.department;

  db.query(
    "SELECT * FROM od_requests WHERE department=? AND status='Pending'",
    [department],
    (err, result) => {
      if (err) return res.status(500).json({ success: false });
      res.json({ success: true, requests: result });
    }
  );
});




app.post("/staff/od/action", (req, res) => {
  const { id, status, student_email } = req.body;

  db.query(
    "UPDATE od_requests SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false });
      }

      // ✅ SEND MAIL TO STUDENT
      transporter.sendMail(
        {
          from: "sims@gmail.com",
          to: student_email,   // ✅ NOW IT IS DEFINED
          subject: "OD Application Status",
          text: `Your OD request has been ${status}.`
        },
        (mailErr) => {
          if (mailErr) {
            console.error("Mail error:", mailErr);
          }
        }
      );

      res.json({ success: true });
    }
  );
});



app.post("/student/apply-od", (req, res) => {
  const { studentEmail, studentName, reason, fromDate, toDate } = req.body;

  // 🔹 get department from students table
  db.query(
    "SELECT department FROM students WHERE email = ?",
    [studentEmail],
    (err, result) => {
      if (err || result.length === 0) {
        return res.status(500).json({ success: false });
      }

      const department = result[0].department;

      db.query(
        `
        INSERT INTO od_requests
        (student_email, student_name, department, reason, from_date, to_date, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Pending')
        `,
        [studentEmail, studentName, department, reason, fromDate, toDate],
        (err2) => {
          if (err2) {
            console.error(err2);
            return res.status(500).json({ success: false });
          }
          res.json({ success: true });
        }
      );
    }
  );
});

app.post("/student/apply-leave", (req, res) => {
  const { studentEmail, reason, fromDate, toDate } = req.body;

  db.query(
    "SELECT department, name FROM students WHERE email=?",
    [studentEmail],
    (err, result) => {
      if (err || result.length === 0) {
        return res.json({ success: false });
      }

      const { department, name } = result[0];

      db.query(
        `
        INSERT INTO leave_requests
        (student_email, student_name, department, reason, from_date, to_date, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Pending')
        `,
        [studentEmail, name, department, reason, fromDate, toDate],
        (err2) => {
          if (err2) return res.json({ success: false });
          res.json({ success: true });
        }
      );
    }
  );
});


app.get("/student/leave/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  db.query(
    "SELECT * FROM leave_requests WHERE student_email=? ORDER BY applied_at DESC",
    [email],
    (err, result) => {
      if (err) return res.status(500).json({ success: false });
      res.json({ success: true, requests: result });
    }
  );
});

app.get("/staff/leave-requests/:department", (req, res) => {
  const department = req.params.department;

  db.query(
    "SELECT * FROM leave_requests WHERE department=? AND status='Pending'",
    [department],
    (err, result) => {
      if (err) return res.json({ success: false });
      res.json({ success: true, requests: result });
    }
  );
});


app.post("/staff/leave/action", (req, res) => {
  const { id, status, student_email } = req.body;

  db.query(
    "UPDATE leave_requests SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err) return res.json({ success: false });

      transporter.sendMail({
        from: "sims@gmail.com",
        to: student_email,
        subject: "Leave Application Status",
        text: `Your leave request has been ${status}.`,
      });

      res.json({ success: true });
    }
  );
});

app.post("/student/achievement", (req, res) => {
  const { studentEmail, organizer, eventDate, month, year, prize } = req.body;

  const sql = `
    INSERT INTO student_achievements
    (student_email, organizer, event_date, month, year, prize)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [studentEmail, organizer, eventDate, month, year, prize],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false });
      }
      res.json({ success: true });
    }
  );
});

//
app.get("/student/achievements/:email", (req, res) => {
  const email = decodeURIComponent(req.params.email);

  db.query(
    "SELECT * FROM student_achievements WHERE student_email=? ORDER BY event_date DESC",
    [email],
    (err, result) => {
      if (err) return res.status(500).json({ success: false });
      res.json({ success: true, achievements: result });
    }
  );
});



app.post("/student/add-achievement", (req, res) => {
  const { studentEmail, organizer, eventDate, month, year, prize } = req.body;

  db.query(
    `
    INSERT INTO student_achievements
    (student_email, organizer, event_date, month, year, prize)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [studentEmail, organizer, eventDate, month, year, prize],
    (err) => {
      if (err) return res.status(500).json({ success: false });
      res.json({ success: true });
    }
  );
});





app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
