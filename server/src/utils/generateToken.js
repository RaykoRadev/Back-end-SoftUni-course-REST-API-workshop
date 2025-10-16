import jwt from "jsonwebtoken";

export default function generateToken(user) {
    const payload = {
        email: user.email,
        _id: user.id,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "2h",
    });

    return token;
}
