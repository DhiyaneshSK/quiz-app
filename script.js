const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        correct: 1
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tabular Markup Language",
            "None of these"
        ],
        correct: 0
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Google", "Netscape", "IBM"],
        correct: 2
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const timeDisplay = document.getElementById("time");
const scoreText = document.getElementById("score-text");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    resetState();
    startTimer();

    const question = questions[currentQuestion];
    questionText.textContent = question.question;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.addEventListener("click", () => selectAnswer(index));
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add("hidden");
    optionsContainer.innerHTML = "";
    clearInterval(timer);
    timeLeft = 15;
    timeDisplay.textContent = timeLeft;
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            showCorrectAnswer();
        }
    }, 1000);
}

function selectAnswer(index) {
    clearInterval(timer);
    const correctIndex = questions[currentQuestion].correct;
    const buttons = optionsContainer.querySelectorAll("button");

    if (index === correctIndex) {
        score++;
        buttons[index].classList.add("correct");
    } else {
        buttons[index].classList.add("wrong");
        buttons[correctIndex].classList.add("correct");
    }

    buttons.forEach(btn => btn.disabled = true);
    nextBtn.classList.remove("hidden");
}

function showCorrectAnswer() {
    const correctIndex = questions[currentQuestion].correct;
    const buttons = optionsContainer.querySelectorAll("button");
    buttons[correctIndex].classList.add("correct");
    buttons.forEach(btn => btn.disabled = true);
    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    scoreText.textContent = `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}