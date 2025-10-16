import { Router } from "express";
import userService from "../services/userService.js";
import { error } from "../utils/errorHandler.js";

const userController = Router();

userController.post("/register", async (req, res) => {
    const userData = req.body;

    try {
        const user = await userService.register(userData);

        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
});

userController.post("/login", async (req, res) => {
    const userData = req.body;

    try {
        const result = await userService.login(userData);

        res.json(result);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
});

userController.get("/logout", (req, res) => {
    res.status(204).json({ ok: true });
});

export default userController;
