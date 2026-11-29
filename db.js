
const mongoose = require("mongoose");
const Vote = require("./models/Vote");

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env file");
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Connected Successfully!");
    console.log("Connected Database:", mongoose.connection.name);

    await Vote.createIndexes();

    console.log("Vote Collection:", Vote.collection.name);
    console.log("Vote indexes created successfully!");

  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    throw error;
  }
};

module.exports = connectDB;
