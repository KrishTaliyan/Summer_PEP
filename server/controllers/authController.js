const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if(password.length<6){
            return res.status(400).json({
                message: "Password 6 character kai hone chaiya "
            });
        }
        const exist = await User.findOne({ email });

        if (exist) {
            return res.status(400).json({
                message: "User Already Exists",
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hash,
        });

        res.status(201).json({
            message: "Signup Successful",
            user,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};


exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found",
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({
                message: "Wrong Password",
            });
        }

        const token = jwt.sign(
            {
                id: user._id,  //only user name not password 
            },
            process.env.JWT_SECRET, //secret key jo backend .env mein hain
            {
                expiresIn: "7d", // 7 din tak valid 
            }
        );

        res.cookie("token", token, { // to save in cookie 
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 day 
        });

        res.status(200).json({
            message: "Login Successful",
            token,
            user,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};


exports.getMe = async (req, res) => {
    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found",
            });
        }

        res.status(200).json(user);

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};