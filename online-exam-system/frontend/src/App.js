import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

function App() {
  const [questions, setQuestions] = useState([]);
  const [results, setResults] = useState([]);
  
  // Teacher form state
  const [newQuestion, setNewQuestion] = useState({
    question: "", option1: "", option2: "", option3: "", option4: "", correctAnswer: "", subject: ""
  });

  // Student exam state
  const [studentName, setStudentName] = useState("");
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Fetch data
  useEffect(() => {
    fetchQuestions();
    fetchResults();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get(`${API_URL}/questions`);
      setQuestions(res.data);
    } catch(err) { console.error("Error fetching questions"); }
  };

  const fetchResults = async () => {
    try {
      const res = await axios.get(`${API_URL}/results`);
      setResults(res.data);
    } catch(err) { console.error("Error fetching results"); }
  };

  // Add a question
  const handleAddQuestion = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/questions`, newQuestion);
    alert("Question added successfully!");
    fetchQuestions();
    setNewQuestion({ question: "", option1: "", option2: "", option3: "", option4: "", correctAnswer: "", subject: "" });
  };

  // Handle student selecting an answer
  const handleAnswerSelect = (questionId, answer) => {
    setSelectedAnswers({ ...selectedAnswers, [questionId]: answer });
  };

  // Submit Exam
  const handleSubmitExam = async () => {
    if (!studentName) {
      alert("Please enter your name before submitting.");
      return;
    }

    let calculatedScore = 0;
    questions.forEach(q => {
      if (selectedAnswers[q._id] === q.correctAnswer) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);
    setExamSubmitted(true);

    const resultData = {
      studentName,
      subject: questions.length > 0 ? questions[0].subject : "General",
      score: calculatedScore
    };

    await axios.post(`${API_URL}/results`, resultData);
    fetchResults();
    alert("Exam submitted successfully!");
  };

  // Reset exam
  const handleRetake = () => {
    setStudentName("");
    setSelectedAnswers({});
    setExamSubmitted(false);
    setScore(0);
  };

  // Dashboard Stats
  const totalStudents = results.length;
  const avgScore = totalStudents > 0 
    ? (results.reduce((sum, r) => sum + r.score, 0) / totalStudents).toFixed(2) 
    : 0;

  return (
    <div className="app-container">
      <h1>🎓 Online Examination System</h1>

      {/* DASHBOARD */}
      <div className="dashboard">
        <div className="dashboard-card">
          <h3>Total Questions</h3>
          <p>{questions.length}</p>
        </div>
        <div className="dashboard-card">
          <h3>Total Exams Taken</h3>
          <p>{totalStudents}</p>
        </div>
        <div className="dashboard-card">
          <h3>Average Score</h3>
          <p>{avgScore}</p>
        </div>
      </div>

      {/* TEACHER SECTION */}
      <div className="card">
        <h2>Teacher: Add New Question</h2>
        <form onSubmit={handleAddQuestion}>
          <input type="text" placeholder="Subject Name" required value={newQuestion.subject} onChange={e => setNewQuestion({...newQuestion, subject: e.target.value})} />
          <input type="text" placeholder="Question Text" required value={newQuestion.question} onChange={e => setNewQuestion({...newQuestion, question: e.target.value})} />
          <input type="text" placeholder="Option 1" required value={newQuestion.option1} onChange={e => setNewQuestion({...newQuestion, option1: e.target.value})} />
          <input type="text" placeholder="Option 2" required value={newQuestion.option2} onChange={e => setNewQuestion({...newQuestion, option2: e.target.value})} />
          <input type="text" placeholder="Option 3" required value={newQuestion.option3} onChange={e => setNewQuestion({...newQuestion, option3: e.target.value})} />
          <input type="text" placeholder="Option 4" required value={newQuestion.option4} onChange={e => setNewQuestion({...newQuestion, option4: e.target.value})} />
          <select required value={newQuestion.correctAnswer} onChange={e => setNewQuestion({...newQuestion, correctAnswer: e.target.value})}>
            <option value="">-- Select Correct Answer --</option>
            <option value={newQuestion.option1}>Option 1</option>
            <option value={newQuestion.option2}>Option 2</option>
            <option value={newQuestion.option3}>Option 3</option>
            <option value={newQuestion.option4}>Option 4</option>
          </select>
          <button type="submit">Add Question</button>
        </form>
      </div>

      {/* STUDENT SECTION */}
      <div className="card">
        <h2>Student: Take Exam</h2>
        {examSubmitted ? (
          <div>
            <h3>Your Score: {score} / {questions.length}</h3>
            <button onClick={handleRetake}>Take Another Exam</button>
          </div>
        ) : (
          <div>
            <input type="text" placeholder="Enter Your Name" value={studentName} onChange={e => setStudentName(e.target.value)} />
            
            {questions.length === 0 ? <p>No questions available.</p> : (
              questions.map((q, index) => (
                <div key={q._id} className="question-block">
                  <h4>{index + 1}. {q.question}</h4>
                  <div className="radio-group">
                    <label><input type="radio" name={q._id} value={q.option1} onChange={() => handleAnswerSelect(q._id, q.option1)} /> {q.option1}</label>
                    <label><input type="radio" name={q._id} value={q.option2} onChange={() => handleAnswerSelect(q._id, q.option2)} /> {q.option2}</label>
                    <label><input type="radio" name={q._id} value={q.option3} onChange={() => handleAnswerSelect(q._id, q.option3)} /> {q.option3}</label>
                    <label><input type="radio" name={q._id} value={q.option4} onChange={() => handleAnswerSelect(q._id, q.option4)} /> {q.option4}</label>
                  </div>
                </div>
              ))
            )}
            {questions.length > 0 && <button onClick={handleSubmitExam}>Submit Exam</button>}
          </div>
        )}
      </div>

      {/* RESULTS TABLE */}
      <h2>Student Results</h2>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Subject</th>
            <th>Score</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {results.map(r => (
            <tr key={r._id}>
              <td>{r.studentName}</td>
              <td>{r.subject}</td>
              <td><strong>{r.score}</strong></td>
              <td>{r.examDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
