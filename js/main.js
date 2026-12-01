
// ===== AFFICHAGE DES FORMATIONS POPULAIRES =====

// Sélection de la zone d'affichage
const coursesContainer = document.getElementById("popularCourses");

// Position actuelle du carrousel
let currentIndex = 0;

// Nombre de formations affichées
function getVisibleCount() {
    if (window.innerWidth <= 600) {
        return 1;
    }

    if (window.innerWidth <= 900) {
        return 2;
    }

    return 3;
}

// Affichage des formations
function displayCourses() {

    const visibleCount = getVisibleCount();

    // Sélection des formations à afficher
    const visibleCourses = courses.slice(
        currentIndex,
        currentIndex + visibleCount
    );

    coursesContainer.innerHTML = visibleCourses.map(course => `

        <article class="course-card">

            <div class="course-icon">
                ${course.icon}
            </div>

            <span class="course-domain">
                ${course.domain}
            </span>

            <h3>${course.title}</h3>

            <p>${course.description}</p>

            <div class="course-info">
                <span>📚 ${course.modules} modules</span>
                <span>⏱ ${course.duration} heures</span>
            </div>

            <div class="course-bottom">

                <span class="level-badge">
                    ${course.level}
                </span>

                <a href="pages/detail.html?id=${course.id}">
                    Découvrir →
                </a>

            </div>

        </article>

    `).join("");

}

// Bouton suivant
document.getElementById("nextBtn").addEventListener("click", function () {

    const visibleCount = getVisibleCount();

    currentIndex = (currentIndex + visibleCount) % courses.length;

    displayCourses();

});

// Bouton précédent
document.getElementById("prevBtn").addEventListener("click", function () {

    const visibleCount = getVisibleCount();

    currentIndex =
        (currentIndex - visibleCount + courses.length) % courses.length;

    displayCourses();

});

// Actualiser lors du changement de taille de l'écran
window.addEventListener("resize", function () {

    currentIndex = 0;
    displayCourses();

});

// Premier affichage
displayCourses();
