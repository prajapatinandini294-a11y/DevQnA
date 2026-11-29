
const Question = require("../models/Question");
const Answer = require("../models/Answer");

// CREATE QUESTION
const createQuestion = async (req, res) => {
  try {
    const { title, description, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required"
      });
    }

    const question = await Question.create({
      title,
      description,
      tags: Array.isArray(tags)
        ? tags
        : (tags || "").split(",").map(tag => tag.trim()).filter(Boolean),
      author: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Question created successfully",
      question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL QUESTIONS
const getAllQuestions = async (req, res) => {
  try {
    const {
      tag,
      search,
      sort = "latest",
      unanswered,
      page = 1,
      limit = 10
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(50, Math.max(1, Number(limit) || 10));

    const filter = {};

    if (tag) {
      const safeTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.tags = {
        $elemMatch: {
          $regex: `^${safeTag}$`,
          $options: "i"
        }
      };
    }

    if (search && search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(safeSearch, "i");

      filter.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { tags: searchRegex }
      ];
    }

    let sortOption = { createdAt: -1 };

    if (sort === "votes") {
      sortOption = { votes: -1, createdAt: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    const answerCounts = await Answer.aggregate([
      {
        $group: {
          _id: "$question",
          count: { $sum: 1 }
        }
      }
    ]);

    const answerCountMap = new Map(
      answerCounts.map(item => [
        item._id.toString(),
        item.count
      ])
    );

    let questions = await Question.find(filter)
      .populate("author", "name email")
      .sort(sortOption)
      .lean();

    questions = questions.map(question => ({
      ...question,
      answerCount: answerCountMap.get(question._id.toString()) || 0
    }));

    if (unanswered === "true") {
      questions = questions.filter(q => q.answerCount === 0);
    }

    const totalQuestions = questions.length;
    const totalPages = Math.ceil(totalQuestions / pageLimit);

    const paginatedQuestions = questions.slice(
      (currentPage - 1) * pageLimit,
      currentPage * pageLimit
    );

    res.json({
      success: true,
      count: totalQuestions,
      totalPages,
      currentPage,
      questions: paginatedQuestions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SINGLE QUESTION
const getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate("author", "name email");

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    question.views = (question.views || 0) + 1;
    await question.save();

    const answers = await Answer.find({
      question: question._id
    }).populate("author", "name email");

    res.json({
      success: true,
      question,
      answers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE QUESTION
const updateQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    const isOwner =
      question.author.toString() === req.user._id.toString();

    const isAdmin = ["admin", "moderator"].includes(req.user.role);

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this question"
      });
    }

    const { title, description, tags } = req.body;

    if (title !== undefined) question.title = title;
    if (description !== undefined) question.description = description;

    if (tags !== undefined) {
      question.tags = Array.isArray(tags)
        ? tags
        : (tags || "").split(",").map(tag => tag.trim()).filter(Boolean);
    }

    await question.save();

    res.json({
      success: true,
      message: "Question updated successfully",
      question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE QUESTION
const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found"
      });
    }

    const isOwner =
      question.author.toString() === req.user._id.toString();

    const isAdmin = ["admin", "moderator"].includes(req.user.role);

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this question"
      });
    }

    await Answer.deleteMany({ question: question._id });
    await question.deleteOne();

    res.json({
      success: true,
      message: "Question deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// EXPORT
module.exports = {
  createQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion
};
