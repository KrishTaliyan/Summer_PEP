const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {

        const token = req.cookies.token;//to take out token from cookies middleware do this 

        if (!token) {
            return res.status(401).json({
                message: "Please Login First",
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET // everything will check here only 
        );

        req.user = decoded; //samae payload will come if evrything is fine in token

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid Token",
        });
    }
};

module.exports = authMiddleware;