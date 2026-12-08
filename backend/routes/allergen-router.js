import express from "express";
import { getAllergens } from "../controllers/allergen-controller.js";

const allergenRouter = express.Router();

/**
 * @api {get} /api/v1/allergens Get all allergens
 * @apiName GetAllergens
 * @apiGroup Allergens
 * @apiDescription Get all available allergens with their IDs and names.
 */
allergenRouter.route("/").get(getAllergens);

export default allergenRouter;
