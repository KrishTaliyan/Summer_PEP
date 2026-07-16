const express = require("express");

const app = express();

app.get("/", (req, res, next) => {
    next(new Error("Something went wrong"));
});

app.use((err, req, res, next) => {
    res.send(err.message);
});

app.listen(3000, () => {
    console.log("Server Started");
});