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

/**
 * @api {get} /api/v1/gallery Get gallery images
 * @apiName GetGalleryImages
 * @apiGroup Gallery
 * @apiDescription Get all images displayed in the cafe gallery.
 */
galleryRouter.get("/", getGalleryImages);

/**
 * @api {put} /api/v1/gallery/:id Update gallery image
 * @apiName UpdateGalleryImage
 * @apiGroup Gallery
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiParam {Number} id Gallery image ID, from 1 to 4.
 * @apiBody {String} image_url New image URL.
 * @apiSuccess {String} message Success message.
 */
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
