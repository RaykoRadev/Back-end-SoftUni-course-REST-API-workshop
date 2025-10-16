import { Schema, model } from "mongoose";

const userSchema = new Schema({
    email: { type: String, required: [true, "User email is required!"] },
    password: {
        type: String,
        required: [true, "User password is required!"],
        minLength: [6, "Password is to short!"],
    },
});

const User = model("User", userSchema);

export default User;
