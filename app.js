const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "Hyper Text Marketing Language",
            "Hyper Tool Multi Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<href>", "<a>", "<hyper>"],
        answer: "<a>"
    },
    {
        question: "Which HTML tag is used to display an image?",
        options: ["<img>", "<src>", "<picture>", "<image>"],
        answer: "<img>"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style Syntax",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which CSS property is used to change the background color?",
        options: ["color", "bgcolor", "background-color", "backgroundColor"],
        answer: "background-color"
    },
    {
        question: "How do you select an element with ID \"main\" in CSS?",
        options: [".main", "#main", "main", "*main"],
        answer: "#main"
    },
    {
        question: "What is the correct syntax to link an external CSS file?",
        options: [
            "<style src=\"style.css\">",
            "<css href=\"style.css\">",
            "<link rel=\"stylesheet\" href=\"style.css\">",
            "<stylesheet>style.css</stylesheet>"
        ],
        answer: "<link rel=\"stylesheet\" href=\"style.css\">"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "<!-- comment -->",
            "# comment",
            "/* comment */",
            "// comment"
        ],
        answer: "// comment"
    },
    {
        question: "How do you declare a variable in JavaScript?",
        options: ["var myVar;", "v myVar;", "let = myVar;", "variable myVar;"],
        answer: "var myVar;"
    },
    {
        question: "Which function is used to display text in a popup box in JavaScript?",
        options: ["prompt()", "confirm()", "alert()", "popup()"],
        answer: "alert()"
    }
];

let currentQuestion = 0;
let score = 0;
let userName = prompt("Enter your name:");

document.getElementById("user-name-display").innerText = `Hello, ${userName}!`;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const resultText = document.getElementById("result");

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.innerHTML = `Q${currentQuestion + 1}. ${q.question}`;
    optionsEl.innerHTML = "";

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => {
            if (opt === q.answer) score++;
            currentQuestion++;
            if (currentQuestion < questions.length) {
                loadQuestion();
            } else {
                showResult();
            }
        };
        optionsEl.appendChild(btn);
    });
}

function showResult() {
    document.getElementById("quiz-box").style.display = "none";
    resultBox.style.display = "block";
    resultText.innerText = `🎉 Congratulations, ${userName}! You scored ${score} out of ${questions.length}`;
}

loadQuestion();
