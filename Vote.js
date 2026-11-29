
const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      default: null
    },
    answer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Answer",
      default: null
    },
    voteType: {
      type: String,
      enum: ["upvote", "downvote"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

// One vote per user for each question
voteSchema.index(
  { user: 1, question: 1 },
  {
    unique: true,
    partialFilterExpression: {
      question: { $type: "objectId" }
    }
  }
);

// One vote per user for each answer
voteSchema.index(
  { user: 1, answer: 1 },
  {
    unique: true,
    partialFilterExpression: {
      answer: { $type: "objectId" }
    }
  }
);

module.exports =
  mongoose.models.Vote ||
  mongoose.model("Vote", voteSchema);
