import promisePool from "../utils/database.js";

const listGalleryImages = async () => {
  const [rows] = await promisePool.query(
    "SELECT * FROM GalleryImages ORDER BY image_id",
  );

  return rows;
};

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
