import { createFeedback, listFeedbacks } from "../models/feedback-model.js";

/** Submit a new feedback. */
const postFeedback = async (req, res, next) => {
  try {
    const feedback = await createFeedback(req.body);

    res.status(201).json({
      message: "Feedback sent successfully.",
      feedbackId: feedback.feedbackId,
    });
  } catch (error) {
    next(error);
  }
};

/** Get all customer feedbacks for admin. */
const getFeedbacks = async (req, res, next) => {
  try {
    const feedbacks = await listFeedbacks();
    res.json(feedbacks);
  } catch (error) {
    next(error);
  }
};

export { postFeedback, getFeedbacks };
