import express from "express";
import { body } from "express-validator";
import { postLogin, getMe } from "../controllers/auth-controller.js";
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

authRouter.route("/me").get(authenticateToken, getMe);

export default authRouter;
