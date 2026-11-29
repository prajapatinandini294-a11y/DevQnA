
const express = require("express");
const router = express.Router();

const {
  createQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion
} = require("../controllers/questionController");

const {
  createAnswer,
  updateAnswer,
  deleteAnswer,
  acceptAnswer
} = require("../controllers/answerController");

const authMiddleware = require("../middleware/authMiddleware");

// Questions
router.get("/", getAllQuestions);
router.get("/:id", getQuestionById);
router.post("/", authMiddleware, createQuestion);
router.put("/:id", authMiddleware, updateQuestion);
router.delete("/:id", authMiddleware, deleteQuestion);

// Answers
router.post("/:questionId/answers", authMiddleware, createAnswer);
router.put("/answers/:id", authMiddleware, updateAnswer);
router.delete("/answers/:id", authMiddleware, deleteAnswer);
router.put("/answers/:id/accept", authMiddleware, acceptAnswer);

module.exports = router;
