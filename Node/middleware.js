const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());


app.use(express.json());

app.use((req, res, next) => {
    console.log("Middleware Ban gya");
    next();
});

const students = [
    { id: 1, name: "tom", course: "mern" },
    { id: 2, name: "tom", course: "mern" },
    { id: 3, name: "john", course: "node" },
    { id: 4, name: "alice", course: "python" }
];

app.get("/student/:name/course/:course", (req, res) => {

    const student = students.find(
        s =>
            s.name === req.params.name &&
            s.course === req.params.course
    );

    if (student) {
        res.send(student);
    } else {
        res.send("Student not found");
    }
});

app.post("/student", (req, res) => {
    console.log(req.body);
    students.push(req.body);

    res.send("Student Added Successfully");
});

app.put("/student/:id", (req, res) => {
    res.send("PUT Request");
});

app.patch("/student/:id", (req, res) => {
    res.send("PATCH Request");
});

app.delete("/student/:id", (req, res) => {
    res.send("DELETE Request");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});