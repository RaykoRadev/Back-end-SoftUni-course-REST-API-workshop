import { Router } from "express";

const furnitureConstroller = Router();

furnitureConstroller.get("/", async (req, res) => {
    res.status(200).json([]);
});

export default furnitureConstroller;
