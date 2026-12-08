import {
  listAllProducts,
  findProductById,
  addProduct,
  modifyProduct,
  removeProduct,
  setProductVisibility,
} from "../models/product-model.js";

/** Handle database errors that are related to products.
 * @param {Error} error - The error object thrown by the database operation.
 * @param {Function} next - The next middleware function in the Express.js route.
 */
const handleDatabaseError = (error, next) => {
  if (error.code === "ER_NO_REFERENCED_ROW_2") {
    error.status = 400;
    error.message = "Unknown allergen ID.";
  }
  if (error.code === "ER_ROW_IS_REFERENCED_2") {
    error.status = 409;
    error.message = "Cannot delete product with existing orders.";
  }
  next(error);
};

/** Get all visible products for customers. */
const getProducts = async (req, res, next) => {
  try {
    res.json(await listAllProducts());
  } catch (error) {
    next(error);
  }
};

/** Get one product by its ID. */
const getProductById = async (req, res, next) => {
  try {
    const product = await findProductById(req.params.id);
    if (!product) {
      const error = new Error("Product not found");
      error.status = 404;
      return next(error);
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

/** Upload an image for a product. */
const postProductImage = (req, res, next) => {
  if (!req.file) {
    const error = new Error("Please select an image.");
    error.status = 400;
    return next(error);
  }

  res.status(201).json({
    message: "Image uploaded.",
    image_url: `/api/v1/uploads/${req.file.filename}`,
  });
};

/** Add a new product. */
const postProduct = async (req, res, next) => {
  try {
    const result = await addProduct(req.body);
    res.status(201).json({ message: "New product added.", ...result });
  } catch (error) {
    handleDatabaseError(error, next);
  }
};

/** Update an existing product. */
const putProduct = async (req, res, next) => {
  try {
    const result = await modifyProduct(req.params.id, req.body);
    if (!result) {
      const error = new Error("Product not found");
      error.status = 404;
      return next(error);
    }
    res.json({ message: "Product updated." });
  } catch (error) {
    handleDatabaseError(error, next);
  }
};

/** Delete a product. */
const deleteProduct = async (req, res, next) => {
  try {
    const result = await removeProduct(req.params.id);
    if (!result) {
      const error = new Error("Product not found");
      error.status = 404;
      return next(error);
    }
    res.json({ message: "Product deleted." });
  } catch (error) {
    handleDatabaseError(error, next);
  }
};

/** Get all products for admin, including hidden ones. */
const getAdminProducts = async (req, res, next) => {
  try {
    res.json(await listAllProducts(true));
  } catch (error) {
    next(error);
  }
};

/** Change the visibility of a product. */
const patchProductVisibility = async (req, res, next) => {
  try {
    const result = await setProductVisibility(
      req.params.id,
      req.body.is_visible,
    );

    if (!result) {
      const error = new Error("Product not found");
      error.status = 404;
      return next(error);
    }

    res.json({ message: "Product visibility updated." });
  } catch (error) {
    next(error);
  }
};

export {
  getProducts,
  getProductById,
  postProduct,
  putProduct,
  deleteProduct,
  postProductImage,
  getAdminProducts,
  patchProductVisibility,
};
