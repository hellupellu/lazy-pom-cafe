import express from "express";
import { getAllergens } from "../controllers/allergen-controller.js";

const allergenRouter = express.Router();

allergenRouter.route("/").get(getAllergens);

export default allergenRouter;
