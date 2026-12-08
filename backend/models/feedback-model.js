import promisePool from "../utils/database.js";

/** Save customer feedback.
 * @param {Object} feedbackData - The feedback data containing name, email, and message.
 * @returns {Promise<Object>} - Returns the newly created feedback's ID.
 */
const createFeedback = async ({ name, email, message }) => {
  const [result] = await promisePool.execute(
    `INSERT INTO Feedbacks (name, email, message)
     VALUES (?, ?, ?)`,
    [name, email, message],
  );

  return { feedbackId: result.insertId };
};

/** Get all customer feedback. */
const listFeedbacks = async () => {
  const [feedbacks] = await promisePool.query(
    `SELECT feedback_id, name, email, message, created_at
     FROM Feedbacks
     ORDER BY created_at DESC, feedback_id DESC`,
  );

  return feedbacks;
};

export { createFeedback, listFeedbacks };
