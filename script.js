
// Quiz Questions
const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
        answer: "New Delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "Who is the Father of Computers?",
        options: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"],
        answer: "Charles Babbage"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "How many days are there in a leap year?",
        options: ["365", "366", "364", "360"],
        answer: "366"
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        answer: "Pacific"
    },
    {
        question: "What is the chemical formula of water?",
        options: ["O2", "CO2", "H2O", "NaCl"],
        answer: "H2O"
    },
    {
        question: "Which is the fastest land animal?",
        options: ["Lion", "Tiger", "Cheetah", "Horse"],
        answer: "Cheetah"
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    },
    {
        question: "Which device is used to type text into a computer?",
        options: ["Monitor", "Keyboard", "Printer", "Speaker"],
        answer: "Keyboard"
    }
];

// Get HTML Elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const progressBar = document.getElementById("progress-bar");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

// Quiz Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = false;

// Start Quiz
startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    welcomeScreen.style.display = "none";
    quizScreen.style.display = "block";
    resultScreen.style.display = "none";

    loadQuestion();
}

// Load Question
function loadQuestion() {
    selectedAnswer = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    questionElement.textContent = current.question;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsContainer.innerHTML = "";

    current.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option");

        button.addEventListener("click", function () {
            checkAnswer(button, option);
        });

        optionsContainer.appendChild(button);
    });

    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Show Results"
            : "Next Question";
}

// Check Answer
function checkAnswer(button, answer) {

    if (selectedAnswer) return;

    selectedAnswer = true;

    const correctAnswer = questions[currentQuestion].answer;

    const optionButtons =
        optionsContainer.querySelectorAll(".option");

    optionButtons.forEach(option => {

        option.disabled = true;

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }

    });

    if (answer === correctAnswer) {

        score++;

        button.classList.add("selected");

        scoreDisplay.textContent = `Score: ${score}`

    } else {

        button.classList.add("wrong");

    }

    nextBtn.disabled = false;
}

// Next Question
nextBtn.addEventListener("click", function () {

    if (!selectedAnswer) return;

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    } else {

        showResults();

    }

});

// Show Results
function showResults() {

    quizScreen.style.display = "none";
    resultScreen.style.display = "block";

    finalScore.textContent =
        `Your Score: ${score}/${questions.length}`;

    const percentage =
        (score / questions.length) * 100;

    if (percentage === 100) {

        resultMessage.textContent =
            "Excellent! Perfect Score!";

    } else if (percentage >= 70) {

        resultMessage.textContent =
            "Great job! Well done!";

    } else if (percentage >= 40) {

        resultMessage.textContent =
            "Good effort! Keep practicing!";

    } else {

        resultMessage.textContent =
            "Keep learning! Try again!";

    }

}

// Restart Quiz
restartBtn.addEventListener("click", startQuiz);
