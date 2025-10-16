import User from "../model/User.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";
import error from "../utils/errorHandler.js";

export default {
    async register(userData) {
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
    },

    async login(userData) {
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
    },
};
