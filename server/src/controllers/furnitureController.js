import { Router } from "express";
import furnitureService from "../services/furnitureService.js";
import { error } from "../utils/errorHandler.js";
// import error from "../utils/errorHandler.js";

const furnitureConstroller = Router();

furnitureConstroller.get("/", async (req, res) => {
    try {
        const items = await furnitureService.getAll();

        res.status(200).json(items);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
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

furnitureConstroller.get("/:itemId", async (req, res) => {
    const itemId = req.params.itemId;

    try {
        const item = await furnitureService.getOne(itemId);

        res.status(200).json(item);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
});

furnitureConstroller.put("/:itemId", async (req, res) => {
    const itemId = req.params.itemId;
    const itemData = req.body;
    try {
        const item = await furnitureService.edit(itemId, itemData);

        res.status(200).json(item);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
});

furnitureConstroller.delete("/:itemId", async (req, res) => {
    const itemId = req.params.itemId;
    const userId = req.user._id;

    try {
        const item = await furnitureService.delete(userId, itemId);

        res.status(204).json(item);
    } catch (err) {
        res.status(400).json({ message: error(err) });
    }
});

export default furnitureConstroller;
