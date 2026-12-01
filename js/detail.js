
// =====================================
// 1. RECUPERATION DE LA FORMATION
// =====================================

// Récupérer l'identifiant dans l'URL
const params = new URLSearchParams(window.location.search);

const courseId = Number(params.get("id"));

// Chercher la formation dans le tableau courses
const course = courses.find(c => c.id === courseId);


// =====================================
// 2. VERIFICATION DE LA FORMATION
// =====================================

if (!course) {

    document.querySelector(".detail-section").innerHTML = `
        <div class="detail-card">
            <h2>Formation introuvable</h2>
            <p>Veuillez choisir une formation dans le catalogue.</p>
            <a href="formations.html" class="btn-primary">
                Retour au catalogue
            </a>
        </div>
    `;

} else {

    // =====================================
    // 3. AFFICHAGE DES INFORMATIONS
    // =====================================

    document.getElementById("courseTitle").textContent = course.title;

    document.getElementById("courseDomain").textContent = course.domain;

    document.getElementById("courseDescription").textContent =
        course.description;

    document.getElementById("courseLevel").textContent = course.level;

    document.getElementById("courseDuration").textContent =
        course.duration + " heures";

    document.getElementById("courseModules").textContent =
        course.modules + " modules";


    // =====================================
    // 4. OBJECTIFS ET RESSOURCES
    // =====================================

    const objectives = [
        "Comprendre les concepts fondamentaux de " + course.title,
        "Développer de nouvelles compétences pratiques",
        "Appliquer les connaissances à travers des exercices",
        "Évaluer les connaissances acquises"
    ];

    const objectivesList = document.getElementById("objectivesList");

    objectivesList.innerHTML = "";

    objectives.forEach(objective => {

        const li = document.createElement("li");

        li.textContent = objective;

        objectivesList.appendChild(li);

    });


    const resources = [
        "Support de cours : " + course.title,
        "Fiches de révision et notions essentielles",
        "Exercices pratiques pour chaque module",
        "Quiz d'évaluation des connaissances"
    ];

    const resourcesList = document.getElementById("resourcesList");

    resourcesList.innerHTML = "";

    resources.forEach(resource => {

        const li = document.createElement("li");

        li.textContent = resource;

        resourcesList.appendChild(li);

    });


    // =====================================
    // 5. GESTION DU LOCALSTORAGE
    // =====================================

    const STORAGE_KEY = "skillAcademyProgress";

    let progressData = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
    );

    // Créer les données si elles n'existent pas
    if (!progressData[courseId]) {

        progressData[courseId] = {
            enrolled: false,
            completedModules: []
        };

    }

    function saveProgress() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(progressData)
        );

    }


    // =====================================
    // 6. INSCRIPTION A LA FORMATION
    // =====================================

    const enrollBtn = document.getElementById("enrollBtn");

    const enrollMessage = document.getElementById("enrollMessage");

    function updateEnrollmentButton() {

        if (progressData[courseId].enrolled) {

            enrollBtn.textContent = "Formation commencée ✓";

            enrollBtn.disabled = true;

            enrollMessage.textContent =
                "Vous êtes inscrit à cette formation.";

        }

    }

    enrollBtn.addEventListener("click", function () {

        progressData[courseId].enrolled = true;

        saveProgress();

        updateEnrollmentButton();

    });


    // =====================================
    // 7. CREATION DES MODULES
    // =====================================

    const modulesList = document.getElementById("modulesList");

    const moduleNames = course.moduleTitles || [];

    // Si aucun titre détaillé n'existe, créer des titres par défaut
    const totalModules = Number(course.modules);

    for (let i = 0; i < totalModules; i++) {

        const moduleTitle = moduleNames[i] ||
            "Module " + (i + 1) + " : " + course.title;

        const moduleCard = document.createElement("div");

        moduleCard.className = "module-item";

        moduleCard.innerHTML = `
            <div class="module-text">
                <strong>${moduleTitle}</strong>
                <small>Module ${i + 1}</small>
            </div>

            <button class="module-btn" data-index="${i}">
                Terminer
            </button>
        `;

        modulesList.appendChild(moduleCard);

    }


    // =====================================
    // 8. TERMINER UN MODULE
    // =====================================

    function updateModules() {

        const completed = progressData[courseId].completedModules;

        document.querySelectorAll(".module-btn").forEach(button => {

            const index = Number(button.dataset.index);

            const isCompleted = completed.includes(index);

            button.textContent = isCompleted
                ? "Terminé ✓"
                : "Terminer";

            button.classList.toggle("completed", isCompleted);

        });

        updateProgress();

    }


    document.querySelectorAll(".module-btn").forEach(button => {

        button.addEventListener("click", function () {

            if (!progressData[courseId].enrolled) {

                enrollMessage.textContent =
                    "Inscrivez-vous d'abord pour valider les modules.";

                return;

            }

            const index = Number(this.dataset.index);

            const completed = progressData[courseId].completedModules;

            if (completed.includes(index)) {

                progressData[courseId].completedModules =
                    completed.filter(item => item !== index);

            } else {

                completed.push(index);

            }

            saveProgress();

            updateModules();

        });

    });


    // =====================================
    // 9. CALCUL DE LA PROGRESSION
    // =====================================

    function updateProgress() {

        const completed =
            progressData[courseId].completedModules.length;

        const total = totalModules;

        const percentage = total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        document.getElementById("progressPercent").textContent =
            percentage + "%";

        document.getElementById("detailProgressFill").style.width =
            percentage + "%";

        document.getElementById("completedCount").textContent =
            completed + " / " + total + " modules terminés";

    }


    // =====================================
    // 10. LIEN VERS LE QUIZ
    // =====================================

    document.getElementById("quizLink").href =
        "quiz.html?id=" + courseId;


    // =====================================
    // 11. AFFICHAGE INITIAL
    // =====================================

    updateEnrollmentButton();

    updateModules();

}
