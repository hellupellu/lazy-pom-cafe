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

authRouter
  .route("/login")
  .post(
    body("email").trim().isEmail(),
    body("password").isString().notEmpty(),
    validationErrors,
    postLogin,
  );

authRouter
  .route("/register")
  .post(
    body("name").trim().notEmpty(),
    body("email").trim().isEmail(),
    body("password").isLength({ min: 8 }),
    validationErrors,
    postRegister,
  );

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
