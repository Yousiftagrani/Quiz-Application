let questions = [
{
    question: "What does HTML stand for?",
    A: "Hyper Text Markup Language",
    B: "High Text Machine Language",
    C: "Home Tool Markup Language",
    D: "Hyperlinks Text Mark Language",
    correct: "A"
},
{
    question: "Which language is used for styling web pages?",
    A: "HTML",
    B: "JavaScript",
    C: "CSS",
    D: "Python",
    correct: "C"
},
{
    question: "Which language is used for web programming?",
    A: "CSS",
    B: "JavaScript",
    C: "Photoshop",
    D: "Excel",
    correct: "B"
}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerHTML =
        questions[currentQuestion].question;

    document.getElementById("btnA").innerHTML =
        questions[currentQuestion].A;

    document.getElementById("btnB").innerHTML =
        questions[currentQuestion].B;

    document.getElementById("btnC").innerHTML =
        questions[currentQuestion].C;

    document.getElementById("btnD").innerHTML =
        questions[currentQuestion].D;
}

function checkAnswer(answer) {
    if (answer === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-container").innerHTML =
        `<h1>Quiz Finished</h1>
         <h2>Your Score: ${score}/${questions.length}</h2>`;
    }
}

loadQuestion();