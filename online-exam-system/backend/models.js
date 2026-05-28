const mongoose = require("mongoose");

// Question Schema
const questionSchema = new mongoose.Schema({
  question: String,
  option1: String,
  option2: String,
  option3: String,
  option4: String,
  correctAnswer: String,
  subject: String
});

// Result Schema
const resultSchema = new mongoose.Schema({
  studentName: String,
  subject: String,
  score: Number,
  examDate: { type: String, default: () => new Date().toLocaleDateString() }
});

const Question = mongoose.model("Question", questionSchema);
const Result = mongoose.model("Result", resultSchema);

module.exports = { Question, Result };
