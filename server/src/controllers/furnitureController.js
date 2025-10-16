import { Router } from "express";
import furnitureService from "../services/furnitureService.js";
import error from "../utils/errorHandler.js";

const furnitureConstroller = Router();

furnitureConstroller.get("/", async (req, res) => {
    res.status(200).json([]);
});

furnitureConstroller.post("/", async (req, res) => {
    const data = req.body;
    const _ownerId = req.user._id;
    try {
        const item = furnitureService.create({ ...data, _ownerId });

        res.status(201).json(item);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
});

export default furnitureConstroller;
