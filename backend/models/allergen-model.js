import promisePool from "../utils/database.js";

/** Get all allergens. */
const listAllergens = async () => {
  const [rows] = await promisePool.query(
    "SELECT allergen_id, name FROM Allergens ORDER BY name",
  );
  return rows;
};

export { listAllergens };
