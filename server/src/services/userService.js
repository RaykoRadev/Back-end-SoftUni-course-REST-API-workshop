import User from "../model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export default {
    async register(userData) {
        const hashedPassword = await bcrypt.hash(userData.password, 12);

        return User.create({ ...userData, password: hashedPassword });
    },

    async login(userData) {
        try {
            const user = await User.findOne({ email: userData.email });

            if (!user) {
                throw new Error("Invalid user or password!");
            }

            const isPassMatch = await bcrypt.compare(
                userData.password,
                user.password
            );

            if (!isPassMatch) {
                throw new Error("Invalid user or password!");
            }

            const payload = {
                email: user.email,
                _id: user.id,
            };

            const token = jwt.sign(payload, process.env.JWT_SECRET);

            return { email: user.email, accessToken: token, _id: user.id };
        } catch (err) {
            console.log(err.message);
            res.status(400).json({ error: err.message });
        }
    },
};
