const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

app.post("/student", (req, res) => {
    res.send(req.body);
});

app.listen(3000, () => {
    console.log("Server Started");
});