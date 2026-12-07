import express from "express";
import { body, param } from "express-validator";
import {
  getGalleryImages,
  putGalleryImage,
} from "../controllers/gallery-controller.js";
import {
  authenticateToken,
  requireAdmin,
} from "../middlewares/authentication.js";
import { validationErrors } from "../middlewares/error-handlers.js";

const galleryRouter = express.Router();

galleryRouter.get("/", getGalleryImages);

galleryRouter.put(
  "/:id",
  authenticateToken,
  requireAdmin,
  param("id").isInt({ min: 1, max: 4 }).toInt(),
  body("image_url").trim().notEmpty().isLength({ max: 255 }),
  validationErrors,
  putGalleryImage,
);

export default galleryRouter;
