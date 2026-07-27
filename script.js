// ===============================
// QUIZ DATA
// ===============================

const quiz = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "2. Which language is used for styling webpages?",
        options: [
            "Java",
            "CSS",
            "Python",
            "C"
        ],
        answer: "CSS"
    },

    {
        question: "3. Which language makes a webpage interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    },

    {
        question: "4. Which method is used to fetch data from an API?",
        options: [
            "fetch()",
            "print()",
            "display()",
            "show()"
        ],
        answer: "fetch()"
    }
];


// ===============================
// VARIABLES
// ===============================

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreText = document.getElementById("score");


// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion() {

    options.innerHTML = "";

    question.innerHTML = quiz[currentQuestion].question;

    quiz[currentQuestion].options.forEach(function(option){

        const button = document.createElement("button");

        button.innerHTML = option;

        button.onclick = function(){

            checkAnswer(option);

        };

        options.appendChild(button);

    });

}


// ===============================
// CHECK ANSWER
// ===============================

function checkAnswer(selectedOption){

    if(selectedOption === quiz[currentQuestion].answer){

        score++;

        alert("Correct Answer!");

    }

    else{

        alert("Wrong Answer!");

    }

}


// ===============================
// NEXT QUESTION
// ===============================

nextBtn.addEventListener("click", function(){

    currentQuestion++;

    if(currentQuestion < quiz.length){

        loadQuestion();

    }

    else{

        question.innerHTML = "Quiz Completed!";

        options.innerHTML = "";

        nextBtn.style.display = "none";

        scoreText.innerHTML =
        "Your Score : " + score + " / " + quiz.length;

    }

});


// Load first question

loadQuestion();


// ===============================
// FETCH API
// ===============================

const jokeBtn = document.getElementById("jokeBtn");

const joke = document.getElementById("joke");


jokeBtn.addEventListener("click", getJoke);


async function getJoke(){

    try{

        const response = await fetch("https://official-joke-api.appspot.com/random_joke");

        const data = await response.json();

        joke.innerHTML =
        data.setup + "<br><br>" + data.punchline;

    }

    catch(error){

        joke.innerHTML =
        "Unable to load joke. Please try again.";

    }

}