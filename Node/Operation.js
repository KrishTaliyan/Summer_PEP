const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Tom" },
  { id: 2, name: "John" }
];


app.get("/students", (req, res) => {
  res.send(students);
});


app.post("/students", (req, res) => {
  students.push(req.body);
  res.send("Student Added");
});


app.put("/students/:id", (req, res) => {
  let id = req.params.id;

  students.forEach((student) => {
    if (student.id == id) {
      student.name = req.body.name;
    }
  });

  res.send("Student Updated");
});

// PATCH
app.patch("/students/:id", (req, res) => {
  let id = req.params.id;

  students.forEach((student) => {
    if (student.id == id && req.body.name) {
      student.name = req.body.name;
    }
  });

  res.send("Student Patched");
});

// DELETE
app.delete("/students/:id", (req, res) => {
  let id = req.params.id;

  students = students.filter(student => student.id != id);

  res.send("Student Deleted");
});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});