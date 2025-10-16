import { Router } from "express";
import furnitureConstroller from "./controllers/furnitureController.js";

const routes = Router();

routes.use("/data/catalog", furnitureConstroller);

export default routes;
