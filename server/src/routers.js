import { Router } from "express";
import furnitureConstroller from "./controllers/furnitureController.js";
import userController from "./controllers/userController.js";

const routes = Router();

routes.use("/data/catalog", furnitureConstroller);
routes.use("/users", userController);

export default routes;
