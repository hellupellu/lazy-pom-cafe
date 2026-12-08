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

/**
 * @api {post} /api/v1/feedbacks Send feedback
 * @apiName SendFeedback
 * @apiGroup Feedback
 * @apiDescription Send customer feedback without logging in.
 * @apiBody {String} name Customer name.
 * @apiBody {String} email Customer email address.
 * @apiBody {String} message Feedback message.
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Number} feedbackId New feedback ID.
 */
feedbackRouter.post(
  "/",
  body("name").trim().notEmpty().isLength({ max: 100 }),
  body("email").trim().isEmail().isLength({ max: 255 }),
  body("message").trim().notEmpty().isLength({ max: 2000 }),
  validationErrors,
  postFeedback,
);

/**
 * @api {get} /api/v1/feedbacks Get all feedback
 * @apiName GetFeedback
 * @apiGroup Feedback
 * @apiPermission admin
 * @apiHeader {String} Authorization Bearer admin token.
 * @apiDescription Get all customer feedback for admin.
 */
feedbackRouter.get("/", authenticateToken, requireAdmin, getFeedbacks);

export default feedbackRouter;
