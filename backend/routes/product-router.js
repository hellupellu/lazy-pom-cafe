import express from "express";
import { upload } from "../utils/upload.js";
import { body, param } from "express-validator";
import {
  getProducts,
  getProductById,
  postProduct,
  putProduct,
  deleteProduct,
  postProductImage,
  getAdminProducts,
  patchProductVisibility,
} from "../controllers/product-controller.js";
import {
  authenticateToken,
  requireAdmin,
} from "../middlewares/authentication.js";
import { validationErrors } from "../middlewares/error-handlers.js";

const productRouter = express.Router();

const MENU_TYPES = ["regular", "daily", "weekly_special"];
const CATEGORIES = ["food", "drink", "dog_treat"];

const idRule = param("id").isInt({ min: 1 }).toInt();

const productRules = [
  body("name").trim().notEmpty().isLength({ max: 100 }),
  body("description").optional({ values: "falsy" }).trim(),
  body("price").isFloat({ min: 0, max: 9999.99 }),
  body("original_price")
    .optional({ values: "null" })
    .isFloat({ min: 0, max: 9999.99 }),
  body("menu_type").isIn(MENU_TYPES),
  body("category").isIn(CATEGORIES),
  body("dietary_info")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 255 }),
  body("image_url").optional({ values: "falsy" }).trim().isLength({ max: 255 }),
  body("allergens").optional().isArray(),
  body("allergens.*").isInt({ min: 1 }).toInt(),
];

productRouter.get("/admin", authenticateToken, requireAdmin, getAdminProducts);

productRouter.patch(
  "/:id/visibility",
  authenticateToken,
  requireAdmin,
  idRule,
  body("is_visible").isBoolean().toBoolean(),
  validationErrors,
  patchProductVisibility,
);

productRouter
  .route("/")
  .get(getProducts)
  .post(
    authenticateToken,
    requireAdmin,
    ...productRules,
    validationErrors,
    postProduct,
  );

productRouter.post(
  "/upload",
  authenticateToken,
  requireAdmin,
  upload.single("image"),
  postProductImage,
);

productRouter
  .route("/:id")
  .get(idRule, validationErrors, getProductById)
  .put(
    authenticateToken,
    requireAdmin,
    idRule,
    ...productRules,
    validationErrors,
    putProduct,
  )
  .delete(
    authenticateToken,
    requireAdmin,
    idRule,
    validationErrors,
    deleteProduct,
  );

export default productRouter;
