import promisePool from "../utils/database.js";

/** Get all gallery images. */
const listGalleryImages = async () => {
  const [rows] = await promisePool.query(
    "SELECT * FROM GalleryImages ORDER BY image_id",
  );

  return rows;
};

/** Update a gallery image.
 * @param {number} id - The ID of the gallery image to update.
 * @param {string} imageUrl - The new URL of the gallery image.
 * @returns {Promise<Object|boolean>} - Returns a success message if updated, otherwise returns false.
 */
const updateGalleryImage = async (id, imageUrl) => {
  const [result] = await promisePool.execute(
    "UPDATE GalleryImages SET image_url = ? WHERE image_id = ?",
    [imageUrl, id],
  );

  if (result.affectedRows === 0) {
    return false;
  }

  return { message: "success" };
};

export { listGalleryImages, updateGalleryImage };
