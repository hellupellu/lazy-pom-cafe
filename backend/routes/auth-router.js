import express from "express";
import { body } from "express-validator";
import {
  postLogin,
  postRegister,
  getMe,
  putMe,
} from "../controllers/auth-controller.js";
import { authenticateToken } from "../middlewares/authentication.js";
import { validationErrors } from "../middlewares/error-handlers.js";

const authRouter = express.Router();

/**
 * @api {post} /api/v1/auth/login Log in
 * @apiName Login
 * @apiGroup Authentication
 * @apiBody {String} email User email address.
 * @apiBody {String} password User password.
 * @apiSuccess {String} token Authentication token.
 * @apiSuccess {Object} user Logged in user information.
 */
authRouter
  .route("/login")
  .post(
    body("email").trim().isEmail(),
    body("password").isString().notEmpty(),
    validationErrors,
    postLogin,
  );

/**
 * @api {post} /api/v1/auth/register Register a customer
 * @apiName Register
 * @apiGroup Authentication
 * @apiBody {String} name Customer name.
 * @apiBody {String} email Customer email address.
 * @apiBody {String} password Password with at least 8 characters.
 * @apiSuccess {String} message Registration result.
 * @apiSuccess {Number} user_id New user ID.
 */
authRouter
  .route("/register")
  .post(
    body("name").trim().notEmpty(),
    body("email").trim().isEmail(),
    body("password").isLength({ min: 8 }),
    validationErrors,
    postRegister,
  );

/**
 * @api {get} /api/v1/auth/me Get user profile
 * @apiName GetMe
 * @apiGroup Authentication
 * @apiPermission authenticated
 * @apiHeader {String} Authorization Bearer token.
 * @apiSuccess {Object} user User profile information.
 */

/**
 * @api {put} /api/v1/auth/me Update user profile
 * @apiName UpdateMe
 * @apiGroup Authentication
 * @apiPermission authenticated
 * @apiHeader {String} Authorization Bearer token.
 * @apiBody {String} name Updated name.
 * @apiBody {String} email Updated email address.
 * @apiBody {String} [phone_number] Updated phone number.
 * @apiSuccess {Object} user Updated user information.
 */
authRouter
  .route("/me")
  .get(authenticateToken, getMe)
  .put(
    authenticateToken,
    body("name").trim().notEmpty(),
    body("email").trim().isEmail(),
    body("phone_number").optional({ values: "falsy" }).trim(),
    validationErrors,
    putMe,
  );

export default authRouter;
