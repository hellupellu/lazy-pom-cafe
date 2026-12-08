import { listAllergens } from "../models/allergen-model.js";

/** Get all allergens. */
const getAllergens = async (req, res, next) => {
  try {
    res.json(await listAllergens());
  } catch (error) {
    next(error);
  }
};

export { getAllergens };
