import jwt from "jsonwebtoken";

import error from "../utils/errorHandler.js";

export default function authMiddleware(req, res, next) {
    const token = req.header("X-Authorization");

    if (!token) {
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
        req.user = decoded;
        return next();
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
}
