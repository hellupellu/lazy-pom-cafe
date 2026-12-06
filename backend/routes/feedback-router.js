import express from "express";
import { body } from "express-validator";

import {
  postFeedback,
  getFeedbacks,
} from "../controllers/feedback-controller.js";

import {
  authenticateToken,
  requireAdmin,
} from "../middlewares/authentication.js";

import { validationErrors } from "../middlewares/error-handlers.js";

const feedbackRouter = express.Router();

//Asiakas voi lähettää palautteen ilman kirjautumista
feedbackRouter.post(
  "/",
  body("name").trim().notEmpty().isLength({ max: 100 }),
  body("email").trim().isEmail().isLength({ max: 255 }),
  body("message").trim().notEmpty().isLength({ max: 2000 }),
  validationErrors,
  postFeedback,
);

//Vain admin voi lukea palautteet
feedbackRouter.get("/", authenticateToken, requireAdmin, getFeedbacks);

export default feedbackRouter;
