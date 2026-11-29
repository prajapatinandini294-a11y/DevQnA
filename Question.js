
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    description: {
      type: String,
      required: true
    },
    tags: [{
      type: String,
      trim: true
    }],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    votes: {
      type: Number,
      default: 0
    },
    views: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open"
    },
    isSolved: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports =
  mongoose.models.Question ||
  mongoose.model("Question", questionSchema);
