# Online Examination System

A minimalist Full Stack Online Examination System built using the MERN stack (MongoDB, Express, React, Node.js). 
Designed specifically for a Third Year Full Stack Development Practical Exam.

## 1. Project Structure

```bash
online-exam-system/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── models.js          # Mongoose schemas for Questions and Results
│   ├── package.json       # Backend dependencies
│   └── seed_questions.json # Optional sample questions to import in Compass
│
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML entry point
│   ├── src/
│   │   ├── App.js         # Single React page with all logic
│   │   ├── App.css        # Minimal styling
│   │   └── index.js       # React entry point
│   └── package.json       # Frontend dependencies
│
└── README.md              # Project documentation
```

## 2. Prerequisites

* Node.js installed
* MongoDB installed and running locally
* MongoDB Compass installed

## 3. Installation Steps

### Backend Setup

```bash
cd backend
npm install
```

### Frontend Setup

```bash
cd frontend
npm install
```

## 4. MongoDB Compass Setup & Seeding

1. Open MongoDB Compass.
2. Connect using:
```bash
mongodb://127.0.0.1:27017
```
3. Create database:
* Database Name: `examdb`
* Collection Name: `questions`
4. Create additional collection:
* `results`
5. Optional:
Import the sample JSON file `backend/seed_questions.json` into the `questions` collection using:
* Click on `questions` collection -> Add Data -> Import JSON or CSV File.

## 5. How to Run

### Start MongoDB
Open a new terminal and run:
```bash
mongod
```

### Start Backend Server
Open a new terminal and run:
```bash
cd backend
npm start
```
Backend runs on: `http://localhost:5000`

### Start Frontend React App
Open a new terminal and run:
```bash
cd frontend
npm start
```
Frontend runs on: `http://localhost:3000`

## 6. Short Viva Explanation Points

* **Architecture**: MERN Stack (MongoDB, Express, React, Node.js).
* **Frontend**: React handles the UI, and Axios is used for API requests. Form state is managed with `useState`.
* **Backend**: Express handles the REST API endpoints.
* **Database**: MongoDB stores Questions and Results. Mongoose is used as an ODM.
* **Flow**: Teachers add questions which are saved to the database. Students enter their name and answer MCQs. 
* **Evaluation**: The React app automatically calculates the score comparing `selectedAnswers` to `correctAnswer`, then sends the result to the backend.
* **Design Pattern**: The entire application uses functional components and is contained within `App.js` for exam simplicity.
