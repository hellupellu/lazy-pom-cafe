import promisePool from "../utils/database.js";

/** Find a user by their email address.
 * @param {string} email - The email address of the user to find.
 * @returns {Promise<Object|boolean>} - Returns the user object if found, otherwise returns false.
 */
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

/** Add a new user.
 * @param {string} name - The name of the user.
 * @param {string} email - The email address of the user.
 * @param {string} hashedPassword - The hashed password of the user.
 * @returns {Promise<number>} - Returns the ID of the newly added user.
 */
const addUser = async (name, email, hashedPassword) => {
  const [result] = await promisePool.execute(
    "INSERT INTO Users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hashedPassword],
  );

  return result.insertId;
};

/** Find a user by their ID.
 * @param {number} id - The ID of the user to find.
 * @returns {Promise<Object>} - Returns the user object if found.
 */
const findUserById = async (id) => {
  const [rows] = await promisePool.execute(
    "SELECT user_id, name, email, phone_number, role FROM Users WHERE user_id = ?",
    [id],
  );

  return rows[0];
};

/** Update a user's information.
 * @param {number} id - The ID of the user to update.
 * @param {string} name - The updated name of the user.
 * @param {string} email - The updated email address of the user.
 * @param {string} phone_number - The updated phone number of the user.
 * @returns {Promise<Object>} - Returns the updated user object.
 */
const updateUser = async (id, name, email, phone_number) => {
  await promisePool.execute(
    "UPDATE Users SET name = ?, email = ?, phone_number = ? WHERE user_id = ?",
    [name, email, phone_number || null, id],
  );

  return await findUserById(id);
};

export { findUserByEmail, addUser, findUserById, updateUser };
