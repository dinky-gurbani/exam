const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { Question, Result } = require("./models");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB - Change URL during exam if needed
mongoose.connect("mongodb://127.0.0.1:27017/examdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Error:", err));

// =======================
// QUESTION APIs
// =======================

// Add a new question (Teacher)
app.post("/questions", async (req, res) => {
  try {
    const newQuestion = new Question(req.body);
    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (error) {
    res.status(500).json({ error: "Failed to add question" });
  }
});

// Get all questions
app.get("/questions", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

// =======================
// RESULT APIs
// =======================

// Save exam result (Student)
app.post("/results", async (req, res) => {
  try {
    const newResult = new Result(req.body);
    await newResult.save();
    res.status(201).json(newResult);
  } catch (error) {
    res.status(500).json({ error: "Failed to save result" });
  }
});

// Get all results
app.get("/results", async (req, res) => {
  try {
    const results = await Result.find();
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch results" });
  }
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
