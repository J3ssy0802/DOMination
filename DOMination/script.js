const quizData = [
    {
        question: "Which array method deletes an element from the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answerIndex: 1
    },
    {
        question: "Which of these are a naming convention for variables in JavaScript?",
        options: ["horseCase", "dogCase", "catCase", "camelCase"],
        answerIndex: 3
    },
    {
        question: "What is the proper syntax to create a function in JavaScript?",
        options: ["function functionName(){}", "def functionName()", "create functionName()", "function: functionName()"],
        answerIndex: 0
    },
];

const quizContainer = document.getElementById('quiz-container');
const questionContainer = document.getElementById('question-container');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const scoreContainer = document.getElementById('score-container');
const restartButton = document.getElementById('restart-button');

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionContainer.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
       const optionsButton = document.createElement('button');
       optionsButton.textContent = option;
       optionsButton.classList.add('options-button');
       optionsButton.dataset.index = index;
       optionsButton.addEventListener('click', handleAnswerClick);
       optionsContainer.appendChild(optionsButton);
        });
 }

loadQuestion();

function handleAnswerClick(event) {
    const selectedOptionIndex = parseInt(event.target.dataset.index);
    const currentQuestion = quizData[currentQuestionIndex];
    const optionsButtons = optionsContainer.querySelectorAll('.options-button');

    if (selectedOptionIndex === currentQuestion.answerIndex) {
        score++;
        event.target.style.backgroundColor = 'green';
        
    } else {
        event.target.style.backgroundColor = 'red';
        const correctButton = optionsButtons[currentQuestion.answerIndex];
        if (correctButton) {
        correctButton.style.backgroundColor = 'green';
    }
    }

    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
    });

    nextButton.classList.remove('hidden');
}

handleAnswerClick;

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        quizContainer.classList.add('hidden');
        scoreContainer.classList.remove('hidden');
        nextButton.classList.add('hidden');
        document.getElementById('score').textContent = `${score} out of ${quizData.length}`;
    }
    if (currentQuestionIndex === quizData.length - 1) {
        nextButton.textContent = 'Show Score';
    }
});

function restartQuiz() {
    location.reload();
}

restartButton.addEventListener('click', restartQuiz);



