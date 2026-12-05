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

const addUser = async (name, email, hashedPassword) => {
  const [result] = await promisePool.execute(
    "INSERT INTO Users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
  );

  return result.insertId;
};

const findUserById = async (id) => {
  const [rows] = await promisePool.execute(
    "SELECT user_id, name, email, phone_number, role FROM Users WHERE user_id = ?",
    [id],
  );

  return rows[0];
};

const updateUser = async (id, name, email, phone_number) => {
  await promisePool.execute(
    "UPDATE Users SET name = ?, email = ?, phone_number = ? WHERE user_id = ?",
    [name, email, phone_number || null, id],
  );

  return await findUserById(id);
};

export { findUserByEmail, addUser, findUserById, updateUser };
