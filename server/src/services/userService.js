import User from "../model/User.js";
import bcrypt from "bcrypt";

export default {
    async register(userData) {
        const hashedPassword = await bcrypt.hash(userData.password, 12);

        return User.create({ ...userData, password: hashedPassword });
    },
};
