
const express = require("express");
const router = express.Router();

const {
  getAllQuestionsForModeration,
  removeQuestion,
  updateQuestionStatus
} = require("../controllers/moderatorController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Get all questions
router.get(
  "/questions",
  authMiddleware,
  roleMiddleware("moderator", "admin"),
  getAllQuestionsForModeration
);

// Delete question
router.delete(
  "/questions/:id",
  authMiddleware,
  roleMiddleware("moderator", "admin"),
  removeQuestion
);

// Update question status
router.patch(
  "/questions/:id/status",
  authMiddleware,
  roleMiddleware("moderator", "admin"),
  updateQuestionStatus
);

module.exports = router;
