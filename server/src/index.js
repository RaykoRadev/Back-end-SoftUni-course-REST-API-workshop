import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";

import routes from "./routers.js";
import authMiddleware from "./middleware/authMiddleware.js";

const app = express();
const url = "mongodb://localhost:27017";

try {
    mongoose.connect(url, { dbName: "rest-api-workshop" });
    console.log("Succssesfully connected to the DB!");
} catch (err) {
    console.log("Could not connect to the DB!");
}

app.use(cors());

app.use(express.json());

app.use(authMiddleware);

app.use(routes);

app.listen(3030, () => console.log("Server is listening on port 3030..."));
