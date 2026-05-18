// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Modern Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks Text Management Language", correct: false },
    ],
  },
  {
    question: "Which language is mainly used for web interactivity?",
    answers: [
      { text: "Python", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
      { text: "SQL", correct: false },
    ],
  },
  {
    question: "What does CPU stand for?",
    answers: [
      { text: "Central Processing Unit", correct: true },
      { text: "Computer Personal Unit", correct: false },
      { text: "Central Program Utility", correct: false },
      { text: "Control Processing User", correct: false },
    ],
  },
  {
    question: "Which of these is a front-end framework?",
    answers: [
      { text: "Django", correct: false },
      { text: "Laravel", correct: false },
      { text: "React", correct: true },
      { text: "Node.js", correct: false },
    ],
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Creative Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Computer Style System", correct: false },
      { text: "Colorful Style Syntax", correct: false },
    ],
  },
];

//QUZ STATE WAS
let currentQuestionIndex = 0;
let score = 0
let answerDisabled = false  

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active")
    
    showQuestion();
}

function showQuestion(){
  answerDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach(answer => {
      const button = document.createElement("button");

      button.classList.add("answer-btn");

      button.textContent = answer.text;

      button.dataset.correct = answer.correct;

      button.addEventListener("click", selectAnswer);

      answersContainer.appendChild(button);
  });
}
function selectAnswer(event){
  //optimization check
  if(answerDisabled) return

  answerDisabled = true

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct ==="true"){
      button.classList.add("correct");
     }else if (button === selectedButton) {
        button.classList.add("incorrect");
      }
  });

  if(isCorrect) {
    score++;
    scoreSpan.textContent = score
  }

  setTimeout(() => {
    currentQuestionIndex++;

    if(currentQuestionIndex < quizQuestions.length){
      showQuestion()
    } else{
      showResults()
    }
  },1000)
}

function showResults(){
  quizScreen.classList.remove("active")
  resultScreen.classList.add("active")

  finalScoreSpan.textContent = score;

  const percentage = (score/quizQuestions.length) * 100

  if(percentage === 100){
    resultMessage.textContent = "Perfect! You're a genius!";
  }else if(percentage >= 80){
    resultMessage.textContent = "Great Job!";
  }else if(percentage >= 60){
    resultMessage.textContent = "Good Effort!";
  }else if(percentage >= 40){
    resultMessage.textContent = "Not bad! Try again to improve";
  }else{
    resultMessage.textContent = "Keep Studying! You'll get better!";
  }
}
function restartQuiz(){
  resultScreen.classList.remove("active");
  quizScreen.classList.remove("active");
  startScreen.classList.add("active");
}