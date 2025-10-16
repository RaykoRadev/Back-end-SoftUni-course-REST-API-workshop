import User from "../model/User.js";

export default {
    async register(userData) {
        return User.create(userData);
    },
};
