import promisePool from "../utils/database.js";

const findUserByEmail = async (email) => {
  const [rows] = await promisePool.execute(
    "SELECT * FROM Users WHERE email = ?",
    [email],
  );
  if (rows.length === 0) {
    return false;
  }
  return rows[0];
};

export { findUserByEmail };
