const express = require("express");

const app = express();

app.use((req, res, next) => {
    console.log("Application Middleware");
    next();
});

app.get("/", (req, res) => {
    res.send("Home Page");
});

app.listen(3000, () => {
    console.log("Server Started on http://localhost:3000");
});