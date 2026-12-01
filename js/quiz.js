
// =====================================
// 1. RECUPERATION DE LA FORMATION
// =====================================

const params = new URLSearchParams(window.location.search);

const courseId = Number(params.get("id"));

const course = courses.find(c => c.id === courseId);


// =====================================
// 2. BANQUE DE QUESTIONS
// =====================================

const quizBank = {

    // QUIZ HTML ET CSS
    1: [

        {
            question: "Quel langage permet de structurer une page web ?",
            options: ["CSS", "HTML", "Python", "SQL"],
            correct: 1,
            explanation: "HTML permet de structurer le contenu d'une page web."
        },

        {
            question: "Quel langage permet de styliser une page web ?",
            options: ["HTML", "JavaScript", "CSS", "PHP"],
            correct: 2,
            explanation: "CSS permet de gérer les couleurs, les tailles et la mise en page."
        },

        {
          question: "Quel langage permet de modifier le style et les couleurs d'une page web ?",
          options: ["HTML", "CSS", "JavaScript", "Python"],
          correct: 1,
          explanation: "CSS permet de gérer le design, les couleurs et la mise en page d'une page web."
        },

        {
            question: "Quelle propriété CSS change la couleur du texte ?",
            options: ["background", "font-size", "color", "margin"],
            correct: 2,
            explanation: "La propriété color permet de changer la couleur du texte."
        },

        {
            question: "Quelle propriété CSS permet de créer un espace intérieur ?",
            options: ["margin", "padding", "border", "display"],
            correct: 1,
            explanation: "Padding définit l'espace entre le contenu et la bordure."
        }

    ],


    // QUIZ JAVASCRIPT
    2: [

        {
            question: "Quel mot-clé permet de déclarer une variable modifiable ?",
            options: ["const", "let", "function", "return"],
            correct: 1,
            explanation: "let permet de déclarer une variable dont la valeur peut changer."
        },

        {
            question: "Quelle instruction affiche un message dans la console ?",
            options: ["print()", "echo()", "console.log()", "alert.log()"],
            correct: 2,
            explanation: "console.log() affiche un message dans la console."
        },

        {
            question: "Quel symbole permet de tester une égalité stricte ?",
            options: ["=", "==", "===", "!="],
            correct: 2,
            explanation: "=== compare la valeur et le type."
        },

        {
            question: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
            options: ["pop()", "push()", "shift()", "sort()"],
            correct: 1,
            explanation: "push() ajoute un élément à la fin d'un tableau."
        },

        {
            question: "Quel événement détecte un clic sur un élément ?",
            options: ["mouseover", "change", "click", "submit"],
            correct: 2,
            explanation: "L'événement click détecte un clic de l'utilisateur."
        }

    ],


    // QUIZ PYTHON
    3: [

        {
            question: "Quelle fonction affiche un message en Python ?",
            options: ["echo()", "print()", "console.log()", "display()"],
            correct: 1,
            explanation: "print() permet d'afficher un message."
        },

        {
            question: "Quel symbole permet de créer un commentaire ?",
            options: ["//", "#", "/*", "--"],
            correct: 1,
            explanation: "En Python, le symbole # permet d'écrire un commentaire."
        },

        {
            question: "Quel type représente un nombre entier ?",
            options: ["str", "float", "int", "bool"],
            correct: 2,
            explanation: "int représente un nombre entier."
        },

        {
            question: "Comment déclarer une liste en Python ?",
            options: ["{1, 2, 3}", "(1, 2, 3)", "[1, 2, 3]", "<1, 2, 3>"],
            correct: 2,
            explanation: "Les crochets [] permettent de créer une liste."
        },

        {
            question: "Quelle instruction permet de répéter un bloc de code ?",
            options: ["if", "for", "print", "import"],
            correct: 1,
            explanation: "La boucle for permet de parcourir une séquence."
        }

    ]

};


// =====================================
// 3. VERIFICATION DU QUIZ
// =====================================

if (!course || !quizBank[courseId]) {

    document.getElementById("quizContainer").innerHTML = `
        <div class="detail-card">
            <h2>Quiz indisponible</h2>
            <p>Cette formation ne possède pas encore de quiz.</p>
            <a href="formations.html" class="btn-primary">
                Retour au catalogue
            </a>
        </div>
    `;

} else {

    // =====================================
    // 4. VARIABLES
    // =====================================

    const questions = quizBank[courseId];

    let currentQuestion = 0;

    let userAnswers = new Array(questions.length).fill(null);

    let quizFinished = false;


    // =====================================
    // 5. ELEMENTS HTML
    // =====================================

    const questionText = document.getElementById("questionText");

    const answersContainer = document.getElementById("answersContainer");

    const questionCounter = document.getElementById("questionCounter");

    const progressFill = document.getElementById("quizProgressFill");

    const previousBtn = document.getElementById("previousBtn");

    const nextBtn = document.getElementById("nextBtn");

    const finishBtn = document.getElementById("finishBtn");

    const quizContainer = document.getElementById("quizContainer");

    const resultSection = document.getElementById("resultSection");


    // =====================================
    // 6. AFFICHAGE DE LA QUESTION
    // =====================================

    function displayQuestion() {

        const question = questions[currentQuestion];

        questionText.textContent = question.question;

        questionCounter.textContent =
            "Question " + (currentQuestion + 1) +
            " / " + questions.length;

        progressFill.style.width =
            ((currentQuestion + 1) / questions.length * 100) + "%";

        answersContainer.innerHTML = "";

        question.options.forEach((option, index) => {

            const label = document.createElement("label");

            label.className = "answer-option";

            if (userAnswers[currentQuestion] === index) {
                label.classList.add("selected");
            }

            label.innerHTML = `
                <input
                    type="radio"
                    name="answer"
                    value="${index}"
                    ${userAnswers[currentQuestion] === index ? "checked" : ""}
                >

                <span>${option}</span>
            `;

            label.addEventListener("click", function () {

                userAnswers[currentQuestion] = index;

                displayQuestion();

            });

            answersContainer.appendChild(label);

        });


        previousBtn.disabled = currentQuestion === 0;

        nextBtn.hidden = currentQuestion === questions.length - 1;

        finishBtn.hidden = currentQuestion !== questions.length - 1;

    }


    // =====================================
    // 7. NAVIGATION
    // =====================================

    previousBtn.addEventListener("click", function () {

        if (currentQuestion > 0) {

            currentQuestion--;

            displayQuestion();

        }

    });


    nextBtn.addEventListener("click", function () {

        if (userAnswers[currentQuestion] === null) {

            alert("Veuillez choisir une réponse.");

            return;

        }

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;

            displayQuestion();

        }

    });


    // =====================================
    // 8. TERMINER LE QUIZ
    // =====================================

    finishBtn.addEventListener("click", function () {

        const unanswered = userAnswers.some(answer => answer === null);

        if (unanswered) {

            alert("Veuillez répondre à toutes les questions.");

            return;

        }

        finishQuiz();

    });


    // =====================================
    // 9. CALCUL DU SCORE
    // =====================================

    function finishQuiz() {

        if (quizFinished) return;

        quizFinished = true;

        let score = 0;

        questions.forEach((question, index) => {

            if (userAnswers[index] === question.correct) {

                score++;

            }

        });

        const percentage = Math.round(
            (score / questions.length) * 100
        );


        // Enregistrer la tentative
        const STORAGE_KEY = "skillAcademyAttempts";

        let attempts = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        attempts.push({

            courseId: courseId,

            courseTitle: course.title,

            score: score,

            total: questions.length,

            percentage: percentage,

            date: new Date().toISOString()

        });

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(attempts)
        );


        // Afficher les résultats
        showResults(score, percentage);

    }


    // =====================================
    // 10. AFFICHAGE DES RESULTATS
    // =====================================

    function showResults(score, percentage) {

        quizContainer.hidden = true;

        resultSection.hidden = false;

        document.getElementById("resultCourseName").textContent =
            course.title;

        document.getElementById("scoreValue").textContent =
            score + "/" + questions.length;

        document.getElementById("scorePercentage").textContent =
            "Votre score : " + percentage + "%";


        let message;

        if (percentage >= 80) {

            message = "Excellent travail ! 🎉";

        } else if (percentage >= 50) {

            message = "Bon travail ! Continuez vos efforts.";

        } else {

            message = "Continuez à apprendre et réessayez !";

        }

        document.getElementById("scoreMessage").textContent = message;


        // Correction des réponses
        const correctionContainer =
            document.getElementById("correctionContainer");

        correctionContainer.innerHTML = "<h3>Correction du quiz</h3>";

        questions.forEach((question, index) => {

            const correct = userAnswers[index] === question.correct;

            const correction = document.createElement("div");

            correction.className = "correction-item";

            correction.innerHTML = `

                <strong>
                    ${index + 1}. ${question.question}
                </strong>

                <p class="${correct ? "correct-answer" : "wrong-answer"}">
                    ${correct ? "✓ Bonne réponse" : "✗ Mauvaise réponse"}
                </p>

                <p>
                    Votre réponse :
                    ${userAnswers[index] !== null
                        ? question.options[userAnswers[index]]
                        : "Aucune réponse"}
                </p>

                <p>
                    Bonne réponse :
                    ${question.options[question.correct]}
                </p>

                <small>${question.explanation}</small>

            `;

            correctionContainer.appendChild(correction);

        });

    }


    // =====================================
    // 11. RECOMMENCER
    // =====================================

    document.getElementById("retryBtn").addEventListener("click", function () {

        currentQuestion = 0;

        userAnswers = new Array(questions.length).fill(null);

        quizFinished = false;

        resultSection.hidden = true;

        quizContainer.hidden = false;

        displayQuestion();

    });


    // =====================================
    // 12. INITIALISATION
    // =====================================

    document.getElementById("quizCourseName").textContent =
        course.title;

    displayQuestion();

}
