import { Router } from "express";

const userController = Router();

userController.post("/register", (res, req) => {});

userController.post("/login", (res, req) => {});

userController.get("/logout", (res, req) => {});

export default userController;
