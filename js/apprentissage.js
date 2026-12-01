
// =====================================
// 1. RECUPERATION DES ELEMENTS HTML
// =====================================

const learningCourses = document.getElementById("learningCourses");

const startedCount = document.getElementById("startedCount");

const completedCount = document.getElementById("completedCount");

const quizCount = document.getElementById("quizCount");

const bestScore = document.getElementById("bestScore");

const filterButtons = document.querySelectorAll(".filter-btn");


// =====================================
// 2. RECUPERATION DES DONNEES
// =====================================

const STORAGE_KEY = "skillAcademyProgress";

let progressData = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "{}"
);


// =====================================
// 3. RECUPERATION DES FORMATIONS INSCRITES
// =====================================

function getEnrolledCourses() {

    return courses.filter(course => {

        const data = progressData[course.id];

        return data && data.enrolled === true;

    });

}


// =====================================
// 4. CALCUL DE LA PROGRESSION
// =====================================

function calculateProgress(course) {

    const data = progressData[course.id];

    if (!data) return 0;

    const completed = data.completedModules.length;

    const total = course.modules;

    return total > 0
        ? Math.round((completed / total) * 100)
        : 0;

}


// =====================================
// 5. AFFICHAGE DES FORMATIONS
// =====================================

function displayLearningCourses(list) {

    learningCourses.innerHTML = "";

    if (list.length === 0) {

        learningCourses.innerHTML = `
            <div class="empty-learning">
                <h3>Aucune formation trouvée</h3>
                <p>
                    Explorez notre catalogue et inscrivez-vous
                    à votre première formation !
                </p>
                <a href="formations.html" class="btn-primary">
                    Explorer les formations
                </a>
            </div>
        `;

        return;

    }

    list.forEach(course => {

        const percentage = calculateProgress(course);

        const completed =
            progressData[course.id].completedModules.length;

        const card = document.createElement("article");

        card.className = "learning-card";

        card.innerHTML = `

            <div class="learning-card-icon">
                ${course.icon}
            </div>

            <span class="learning-domain">
                ${course.domain}
            </span>

            <h3>${course.title}</h3>

            <p>${course.description}</p>

            <div class="learning-info">
                <span>📚 ${course.modules} modules</span>
                <span>⏱ ${course.duration} heures</span>
            </div>

            <div class="learning-progress">

                <div class="progress-label">
                    <span>Votre progression</span>
                    <strong>${percentage}%</strong>
                </div>

                <div class="progress-bar">
                    <div
                        class="progress-fill"
                        style="width: ${percentage}%">
                    </div>
                </div>

                <small>
                    ${completed} / ${course.modules} modules terminés
                </small>

            </div>

            <a href="detail.html?id=${course.id}"
               class="btn-primary">
                Continuer la formation →
            </a>

        `;

        learningCourses.appendChild(card);

    });

}


// =====================================
// 6. MISE A JOUR DES STATISTIQUES
// =====================================


// =====================================
// 6. MISE A JOUR DES STATISTIQUES
// =====================================

function updateStatistics() {

    const enrolledCourses = getEnrolledCourses();

    const finishedCourses = enrolledCourses.filter(course => {

        return calculateProgress(course) === 100;

    });

    // Formations commencées et terminées
    startedCount.textContent = enrolledCourses.length;

    completedCount.textContent = finishedCourses.length;


    // Récupération des résultats des quiz
    const attempts = JSON.parse(
        localStorage.getItem("skillAcademyAttempts") || "[]"
    );

    // Nombre de quiz réalisés
    quizCount.textContent = attempts.length;


    // Meilleur score
    if (attempts.length > 0) {

        const scores = attempts.map(attempt => attempt.percentage);

        bestScore.textContent = Math.max(...scores) + "%";

    } else {

        bestScore.textContent = "0%";

    }

}


// =====================================
// AFFICHAGE DES RESULTATS DES QUIZ
// =====================================

function displayQuizResults() {

    const quizResults = document.getElementById("quizResults");

    const attempts = JSON.parse(
        localStorage.getItem("skillAcademyAttempts") || "[]"
    );

    quizResults.innerHTML = "";

    // Aucun résultat
    if (attempts.length === 0) {

        quizResults.innerHTML = `
            <div class="empty-learning">
                <h3>Aucun quiz réalisé pour le moment</h3>

                <p>
                    Terminez un quiz pour consulter vos résultats ici.
                </p>

                <a href="formations.html" class="btn-primary">
                    Explorer les formations
                </a>
            </div>
        `;

        return;

    }

    // Afficher les résultats du plus récent au plus ancien
    attempts.slice().reverse().forEach(attempt => {

        const card = document.createElement("article");

        card.className = "quiz-result-card";

        const date = new Date(attempt.date).toLocaleDateString("fr-FR");

        const status = attempt.percentage >= 50
            ? "Réussi"
            : "À améliorer";

        card.innerHTML = `

            <div class="quiz-result-header">

                <h3>${attempt.courseTitle}</h3>

                <span class="${attempt.percentage >= 50
                    ? "quiz-success"
                    : "quiz-warning"}">
                    ${status}
                </span>

            </div>

            <div class="quiz-result-score">

                <strong>${attempt.percentage}%</strong>

                <span>
                    ${attempt.score} / ${attempt.total} bonnes réponses
                </span>

            </div>

            <div class="quiz-result-progress">

                <div style="width: ${attempt.percentage}%"></div>

            </div>

            <p class="quiz-result-date">
                Réalisé le ${date}
            </p>

        `;

        quizResults.appendChild(card);

    });

}


// =====================================
// 7. FILTRAGE DES FORMATIONS
// =====================================

function filterCourses(filter) {

    const enrolledCourses = getEnrolledCourses();

    let filteredCourses = enrolledCourses;

    if (filter === "progress") {

        filteredCourses = enrolledCourses.filter(course => {

            const percentage = calculateProgress(course);

            return percentage > 0 && percentage < 100;

        });

    }

    else if (filter === "completed") {

        filteredCourses = enrolledCourses.filter(course => {

            return calculateProgress(course) === 100;

        });

    }

    displayLearningCourses(filteredCourses);

}


// =====================================
// 8. EVENEMENTS DES FILTRES
// =====================================

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        filterCourses(this.dataset.filter);

    });

});


// =====================================
// 9. GESTION DE L'OBJECTIF
// =====================================

const goalInput = document.getElementById("goalInput");

const saveGoalBtn = document.getElementById("saveGoalBtn");

const goalMessage = document.getElementById("goalMessage");

const goalProgressFill = document.getElementById("goalProgressFill");

const goalProgressText = document.getElementById("goalProgressText");

const GOAL_KEY = "skillAcademyGoal";

let learningGoal = Number(localStorage.getItem(GOAL_KEY)) || 3;

goalInput.value = learningGoal;


function updateGoal() {

    const completed = Number(completedCount.textContent);

    const percentage = learningGoal > 0
        ? Math.min(Math.round((completed / learningGoal) * 100), 100)
        : 0;

    goalProgressFill.style.width = percentage + "%";

    goalProgressText.textContent =
        completed + " / " + learningGoal + " formations terminées";

}


saveGoalBtn.addEventListener("click", function () {

    const value = Number(goalInput.value);

    if (!Number.isInteger(value) || value <= 0) {

        goalMessage.textContent =
            "Veuillez saisir un nombre entier positif.";

        return;

    }

    learningGoal = value;

    localStorage.setItem(GOAL_KEY, learningGoal);

    goalMessage.textContent =
        "Votre objectif a été enregistré avec succès !";

    updateGoal();

});


// =====================================
// 10. AFFICHAGE INITIAL
// =====================================

updateStatistics();

displayLearningCourses(getEnrolledCourses());

displayQuizResults();

updateGoal();