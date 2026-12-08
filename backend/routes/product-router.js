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

/**
 * @api {get} /api/v1/products/admin Get all products for admin
 * @apiName GetAdminProducts
 * @apiGroup Products
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiDescription Get all products, including hidden products.
 */
productRouter.get("/admin", authenticateToken, requireAdmin, getAdminProducts);

/**
 * @api {patch} /api/v1/products/:id/visibility Change product visibility
 * @apiName ChangeProductVisibility
 * @apiGroup Products
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiParam {Number} id Product ID.
 * @apiBody {Boolean} is_visible New visibility status.
 * @apiSuccess {String} message Success message.
 */
productRouter.patch(
  "/:id/visibility",
  authenticateToken,
  requireAdmin,
  idRule,
  body("is_visible").isBoolean().toBoolean(),
  validationErrors,
  patchProductVisibility,
);

/**
 * @api {get} /api/v1/products Get visible products
 * @apiName GetProducts
 * @apiGroup Products
 * @apiDescription Get all visible products with allergen information.
 */
/**
 * @api {post} /api/v1/products Add a product
 * @apiName AddProduct
 * @apiGroup Products
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiBody {String} name Product name.
 * @apiBody {Number} price Product price.
 * @apiBody {String} menu_type Product menu type.
 * @apiBody {String} category Product category.
 * @apiBody {Number} [original_price] Original price for deals.
 * @apiBody {String} [description] Product description.
 * @apiBody {String} [dietary_info] Dietary information.
 * @apiBody {String} [image_url] Product image URL.
 * @apiBody {Number[]} [allergens] Allergen IDs.
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Number} product_id New product ID.
 */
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

/**
 * @api {post} /api/v1/products/upload Upload a product image
 * @apiName UploadProductImage
 * @apiGroup Products
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiBody {File} image JPG, PNG or WebP image, maximum 5 MB.
 * @apiSuccess {String} message Success message.
 * @apiSuccess {String} image_url Uploaded image URL.
 */
productRouter.post(
  "/upload",
  authenticateToken,
  requireAdmin,
  upload.single("image"),
  postProductImage,
);

/**
 * @api {get} /api/v1/products/:id Get a product
 * @apiName GetProductById
 * @apiGroup Products
 * @apiParam {Number} id Product ID.
 * @apiDescription Get one visible product by its ID.
 */
/**
 * @api {put} /api/v1/products/:id Update a product
 * @apiName UpdateProduct
 * @apiGroup Products
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiParam {Number} id Product ID.
 * @apiBody {String} name Product name.
 * @apiBody {Number} price Product price.
 * @apiBody {String} menu_type Product menu type.
 * @apiBody {String} category Product category.
 * @apiBody {Number} [original_price] Original price for deals.
 * @apiBody {String} [description] Product description.
 * @apiBody {String} [dietary_info] Dietary information.
 * @apiBody {String} [image_url] Product image URL.
 * @apiBody {Number[]} [allergens] Allergen IDs.
 * @apiSuccess {String} message Success message.
 */
/**
 * @api {delete} /api/v1/products/:id Delete a product
 * @apiName DeleteProduct
 * @apiGroup Products
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiParam {Number} id Product ID.
 * @apiSuccess {String} message Success message.
 */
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
