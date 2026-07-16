const express = require("express");

const app = express();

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

app.listen(3000, () => {
    console.log("Server started on port 3000");
});