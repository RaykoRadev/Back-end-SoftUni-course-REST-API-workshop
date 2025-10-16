import User from "../model/User.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";

export default {
    async register(userData) {
        try {
            const hashedPassword = await bcrypt.hash(userData.password, 12);

            const user = await User.create({
                ...userData,
                password: hashedPassword,
            });

            return {
                email: user.email,
                accessToken: generateToken(user),
                _id: user.id,
            };
        } catch (err) {
            console.log(err.message);
            res.status(400).json({ error: err.message });
        }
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

            return {
                email: user.email,
                accessToken: generateToken(user),
                _id: user.id,
            };
        } catch (err) {
            console.log(err.message);
            res.status(400).json({ error: err.message });
        }
    },
};
