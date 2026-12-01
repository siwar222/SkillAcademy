
// =====================================
// 1. RECUPERATION DES ELEMENTS HTML
// =====================================

const searchInput = document.getElementById("searchInput");

const domainFilter = document.getElementById("domainFilter");

const levelFilter = document.getElementById("levelFilter");

const sortFilter = document.getElementById("sortFilter");

const catalogueContainer = document.getElementById("catalogueCourses");

const resultCount = document.getElementById("resultCount");

const noResults = document.getElementById("noResults");


// =====================================
// 2. AFFICHAGE DES FORMATIONS
// =====================================

function displayCatalogue(list) {

    catalogueContainer.innerHTML = "";

    resultCount.textContent =
        list.length + " formation(s) disponible(s)";

    // Vérifier si la liste est vide
    if (list.length === 0) {

        noResults.hidden = false;
        return;

    }

    noResults.hidden = true;

    // Création des cartes
    list.forEach(course => {

        const card = document.createElement("article");

        card.className = "catalogue-card";

        card.innerHTML = `

            <div class="catalogue-icon">
                ${course.icon}
            </div>

            <span class="catalogue-domain">
                ${course.domain}
            </span>

            <h3>${course.title}</h3>

            <p class="catalogue-description">
                ${course.description}
            </p>

            <div class="catalogue-info">

                <span>📚 ${course.modules} modules</span>

                <span>⏱ ${course.duration} heures</span>

            </div>

            <div class="catalogue-bottom">

                <span class="level-badge">
                    ${course.level}
                </span>

                <a href="detail.html?id=${course.id}">
                    Voir les détails →
                </a>

            </div>

        `;

        catalogueContainer.appendChild(card);

    });

}


// =====================================
// 3. RECHERCHE ET FILTRES
// =====================================

function filterCourses() {

    // Récupération des valeurs
    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedDomain = domainFilter.value;

    const selectedLevel = levelFilter.value;

    const selectedSort = sortFilter.value;


    // Filtrage des formations
    let filteredCourses = courses.filter(course => {

        const matchTitle =
            course.title.toLowerCase().includes(searchValue);

        const matchDomain =
            selectedDomain === "all" ||
            course.domain === selectedDomain;

        const matchLevel =
            selectedLevel === "all" ||
            course.level === selectedLevel;

        return matchTitle && matchDomain && matchLevel;

    });


    // =====================================
    // 4. TRI PAR DUREE
    // =====================================

    if (selectedSort === "asc") {

        filteredCourses.sort((a, b) =>
            a.duration - b.duration
        );

    }

    else if (selectedSort === "desc") {

        filteredCourses.sort((a, b) =>
            b.duration - a.duration
        );

    }


    // Afficher les résultats
    displayCatalogue(filteredCourses);

}


// =====================================
// 5. EVENEMENTS
// =====================================

// Recherche en direct
searchInput.addEventListener("input", filterCourses);

// Filtre par domaine
domainFilter.addEventListener("change", filterCourses);

// Filtre par niveau
levelFilter.addEventListener("change", filterCourses);

// Tri par durée
sortFilter.addEventListener("change", filterCourses);


// =====================================
// 6. AFFICHAGE INITIAL
// =====================================

displayCatalogue(courses);
