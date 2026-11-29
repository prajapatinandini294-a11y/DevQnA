
const Answer = require("../models/Answer");
const Question = require("../models/Question");

// Create Answer
const createAnswer = async (req, res) => {
  try {
    const { content } = req.body;
    const { questionId } = req.params;

    if (!content) {
      return res.status(400).json({
        success: false,
        message: "Answer content is required"
      });
    }

    const question = await Question.findById(questionId);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    const answer = await Answer.create({
      content,
      question: questionId,
      author: req.user._id
    });

    await answer.populate("author", "name");

    res.status(201).json({
      success: true,
      message: "Answer added successfully",
      answer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Answer
const updateAnswer = async (req, res) => {
  try {
    const answer = await Answer.findById(req.params.id);

    if (!answer) {
      return res.status(404).json({
        success: false,
        message: "Answer not found"
      });
    }

    if (
      answer.author.toString() !== req.user._id.toString() &&
      !["admin", "moderator"].includes(req.user.role)
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    answer.content = req.body.content || answer.content;
    await answer.save();

    res.json({
      success: true,
      message: "Answer updated successfully",
      answer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Answer
const deleteAnswer = async (req, res) => {
  try {
    const answer = await Answer.findById(req.params.id);

    if (!answer) {
      return res.status(404).json({
        success: false,
        message: "Answer not found"
      });
    }

    if (
      answer.author.toString() !== req.user._id.toString() &&
      !["admin", "moderator"].includes(req.user.role)
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized"
      });
    }

    await answer.deleteOne();

    res.json({
      success: true,
      message: "Answer deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Accept Answer
const acceptAnswer = async (req, res) => {
  try {
    const answer = await Answer.findById(req.params.id);

    if (!answer) {
      return res.status(404).json({
        success: false,
        message: "Answer not found"
      });
    }

    const question = await Question.findById(answer.question);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    if (question.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only the question author can accept an answer"
      });
    }

    await Answer.updateMany(
      { question: question._id },
      { isAccepted: false }
    );

    answer.isAccepted = true;
    await answer.save();

    question.isSolved = true;
    await question.save();

    res.json({
      success: true,
      message: "Answer accepted successfully",
      answer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createAnswer,
  updateAnswer,
  deleteAnswer,
  acceptAnswer
};
