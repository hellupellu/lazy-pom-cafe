import {
  listGalleryImages,
  updateGalleryImage,
} from "../models/gallery-model.js";

/** Get all gallery images. */
const getGalleryImages = async (req, res, next) => {
  try {
    res.json(await listGalleryImages());
  } catch (error) {
    next(error);
  }
};

/** Update a gallery image. */
const putGalleryImage = async (req, res, next) => {
  try {
    const result = await updateGalleryImage(req.params.id, req.body.image_url);

    if (!result) {
      const error = new Error("Gallery image not found.");
      error.status = 404;
      return next(error);
    }

    res.json({ message: "Gallery image updated." });
  } catch (error) {
    next(error);
  }
};

export { getGalleryImages, putGalleryImage };
