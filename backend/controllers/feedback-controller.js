import { createFeedback, listFeedbacks } from "../models/feedback-model.js";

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

const getFeedbacks = async (req, res, next) => {
  try {
    const feedbacks = await listFeedbacks();
    res.json(feedbacks);
  } catch (error) {
    next(error);
  }
};

export { postFeedback, getFeedbacks };
