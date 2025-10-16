import { Router } from "express";
import userService from "../services/userService.js";

const userController = Router();

userController.post("/register", async (req, res) => {
    const userData = req.body;
    const user = await userService.register(userData);

    res.status(201).json({});
});

userController.post("/login", (req, res) => {});

userController.get("/logout", (req, res) => {
    res.status(204).json({ ok: true });
});

export default userController;
