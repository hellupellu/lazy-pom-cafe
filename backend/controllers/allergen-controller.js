import { listAllergens } from "../models/allergen-model.js";

const getAllergens = async (req, res, next) => {
  try {
    res.json(await listAllergens());
  } catch (error) {
    next(error);
  }
};

export { getAllergens };
