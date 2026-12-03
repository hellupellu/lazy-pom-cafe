import promisePool, { closePool } from "./database.js";

const tables = [
  "Users",
  "Products",
  "Allergens",
  "ProductAllergens",
  "Orders",
  "OrderItems",
];

try {
  for (const table of tables) {
    const [rows] = await promisePool.query(
      `SELECT COUNT(*) AS count FROM ${table}`,
    );
    console.log(`${table}: ${rows[0].count} rows`);
  }
  console.log("Database connection OK");
} catch (error) {
  console.error("Database check failed:", error.message);
  process.exitCode = 1;
} finally {
  await closePool();
}
