const express = require("express");

const app = express();
const router = express.Router();

router.use((req, res, next) => {
    console.log("Router Middleware");
    next();
});

router.get("/", (req, res) => {
    res.send("Student Page");
});

app.use("/student", router);

app.listen(3000, () => {
    console.log("Server Started");
});