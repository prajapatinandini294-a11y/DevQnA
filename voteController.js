
const Vote = require("../models/Vote");
const Question = require("../models/Question");
const Answer = require("../models/Answer");

// Vote on Question or Answer
const voteContent = async (req, res) => {
  try {
    const { questionId, answerId, voteType } = req.body;

    if (!["upvote", "downvote"].includes(voteType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid vote type"
      });
    }

    if ((!questionId && !answerId) || (questionId && answerId)) {
      return res.status(400).json({
        success: false,
        message: "Provide either questionId or answerId"
      });
    }

    const filter = {
      user: req.user._id,
      question: questionId || null,
      answer: answerId || null
    };

    const existingVote = await Vote.findOne(filter);

    const Model = questionId ? Question : Answer;
    const contentId = questionId || answerId;

    const content = await Model.findById(contentId);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: "Content not found"
      });
    }

    if (existingVote) {
      const oldValue = existingVote.voteType === "upvote" ? 1 : -1;
      const newValue = voteType === "upvote" ? 1 : -1;

      if (existingVote.voteType === voteType) {
        await existingVote.deleteOne();
        content.votes -= oldValue;
      } else {
        existingVote.voteType = voteType;
        await existingVote.save();
        content.votes += newValue - oldValue;
      }
    } else {
      await Vote.create({
        ...filter,
        voteType
      });

      content.votes += voteType === "upvote" ? 1 : -1;
    }

    await content.save();

    res.json({
      success: true,
      message: "Vote updated successfully",
      votes: content.votes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { voteContent };
