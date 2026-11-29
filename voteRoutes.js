
const express = require("express");
const router = express.Router();

const {
  voteContent
} = require("../controllers/voteController");

const authMiddleware = require("../middleware/authMiddleware");

// Vote on question or answer
router.post("/", authMiddleware, voteContent);

module.exports = router;
