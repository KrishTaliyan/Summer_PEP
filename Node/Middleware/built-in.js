const express = require("express");

const app = express();

app.use(express.json());

app.post("/student", (req, res) => {
    res.send(req.body);
});

app.listen(3000, () => {
    console.log("Server Started");
});