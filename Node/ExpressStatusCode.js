const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.status(200).send("Home Page");
});

app.get("/about", (req, res) => {
    res.status(200).send("About Page");
});

app.get("/contact", (req, res) => {
    res.status(200).send("Contact Page");
});

// 404 for all other routes
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});
 
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});