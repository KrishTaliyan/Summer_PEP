const express = require('express'); //framework express import krna kai liya , easy to make server
const mongoose = require('mongoose'); // mongodb se connect krna kai liya 
const cors = require('cors'); // allow krta hain different origin prr communicate krna mein securely.
const dotenv = require('dotenv'); //use to load .env.
const cookieparser = require("cookie-parser"); //use to read cookies 
dotenv.config();
const app = express(); //start krna kai liya express ko.
app.use(express.json()); //middleware convert json data to js object.
app.use(cookieparser()); // read all incoming request cookies
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true // giving permision to store cookies
}));
mongoose.connect(process.env.MONGO_URL) // connect mongodb
.then(()=>console.log("Mongo Connected"))
.catch(err=>console.log(err));

app.use("/api/auth",require("./routes/authRoutes")); // to connect frontend request with route.

app.listen(5000,()=>{
    console.log("Server Running"); // to start the server.
});

