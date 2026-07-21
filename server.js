const express = require("express");
const app = express();
app.use(express.json());
const PORT = 5000;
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
app.post("/students", (req, res) => {

    const { name, department } = req.body;

    if (!name || !department) {
        return res.status(400).json({
            error: "Name and Department are required"
        });
    }

    res.status(201).json({
        message: "Student added successfully",
        student: req.body
    });

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});




