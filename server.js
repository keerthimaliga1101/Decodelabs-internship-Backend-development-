const express = require("express");
const mysql = require("mysql2");
const app = express();
app.use(express.json());
const PORT = 5000;
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root123",
    database: "student_db"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});
app.get("/", (req, res) => {
    res.send("Hello, Backend!");
});

app.get("/about", (req, res) => {
    res.send("This is the about page of my server for project 1");
});

app.get("/student", (req, res) => {
    res.json({
        id: 1,
        name: "Keerthi",
        department: "AI & DS"
    });
});

app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});

app.post("/student", (req, res) => {
    const { name, department } = req.body;

    if (!name || !department) {
        return res.status(400).json({
            error: "Name and Department are required"
        });
    }

    res.status(201).json({
        message: "Student added successfully!",
        student: req.body
    });
});

app.post("/students", (req, res) => {
    const { name, department } = req.body;

    if (!name || !department) {
        return res.status(400).json({
            error: "Name and Department are required"
        });
    }

    const sql = "INSERT INTO students (name, department) VALUES (?, ?)";

    db.query(sql, [name, department], (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(201).json({
            message: "Student added successfully!",
            id: result.insertId
        });
    });
});
app.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { name, department } = req.body;

    const sql = "UPDATE students SET name = ?, department = ? WHERE id = ?";

    db.query(sql, [name, department, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Student updated successfully"
        });
    });
});
app.delete("/students/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Student deleted successfully"
        });
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found",
        path: req.originalUrl
    });
});
app.get("/test", (req, res) => {
    res.send("TEST ROUTE WORKING");
});
console.log("THIS IS THE LATEST SERVER.JS");
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});




