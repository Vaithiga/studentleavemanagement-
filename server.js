const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const connection = mysql.createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: 'Vai*5thi$ga18',   // put your MySQL password if any
  database: 'studentleavemanagement'
});

connection.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL Database");
  }
});


// ================= STUDENT APPLY =================

app.post('/apply-leave', (req, res) => {
  const { student_name, register_number, category, leave_date, reason } = req.body;

  const sql = `
    INSERT INTO leave_requests 
    (student_name, register_number, category, leave_date, reason, status)
    VALUES (?, ?, ?, ?, ?, 'Pending')
  `;

  connection.query(sql,
    [student_name, register_number, category, leave_date, reason],
    (err) => {
      if (err) {
        console.log(err);
        res.send("Error");
      } else {
        res.send("Leave Applied Successfully");
      }
    }
  );
});


// ================= ADMIN LOGIN =================

app.post('/admin-login', (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM admins WHERE username=? AND password=?";
  connection.query(sql, [username, password], (err, result) => {
    if (err) {
      console.log(err);
      res.json({ success: false });
    } else if (result.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});


// ================= VIEW REQUESTS =================

app.get('/leave-requests/:category', (req, res) => {
  const category = req.params.category;

  const sql = "SELECT * FROM leave_requests WHERE category=?";
  connection.query(sql, [category], (err, result) => {
    if (err) {
      console.log(err);
      res.json([]);
    } else {
      res.json(result);
    }
  });
});


// ================= UPDATE STATUS =================

app.put('/update-status/:id', (req, res) => {
  const id = req.params.id;
  const status = req.body.status;

  const sql = "UPDATE leave_requests SET status=? WHERE id=?";
  connection.query(sql, [status, id], (err) => {
    if (err) {
      console.log(err);
      res.send("Error updating status");
    } else {
      res.send("Status Updated Successfully");
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
