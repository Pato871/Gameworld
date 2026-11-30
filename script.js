
/* ==========================================
   GAMEWORLD
   20 JUEGOS DE CLASSROOM RESOURCES
========================================== */

const BASE = "https://sites.google.com/view/drive-u-7-home/";

/* ==========================================
   BIBLIOTECA DE JUEGOS
========================================== */

const games = [

    {
        title: "Nitro Car",
        category: "carreras",
        emoji: "🏎️",
        description: "Velocidad y conducción deportiva.",
        url: BASE + "nitro-car"
    },

    {
        title: "Drift Hunters",
        category: "carreras",
        emoji: "🚘",
        description: "Derrapa y domina las curvas.",
        url: BASE + "drift-hunters"
    },

    {
        title: "Basket Random",
        category: "deportes",
        emoji: "🏀",
        description: "Baloncesto con física impredecible.",
        url: BASE + "basket-random"
    },

    {
        title: "Table Tennis Tour",
        category: "deportes",
        emoji: "🏓",
        description: "Demuestra tu habilidad en tenis de mesa.",
        url: BASE + "table-tennis-tour"
    },

    {
        title: "Football Aim",
        category: "deportes",
        emoji: "⚽",
        description: "Apunta y demuestra tu puntería.",
        url: BASE + "football-aim"
    },

    {
        title: "Ragdoll Freefall",
        category: "accion",
        emoji: "🤸",
        description: "Caídas y desafíos de física.",
        url: BASE + "ragdoll-freefall"
    },

    {
        title: "Death Run",
        category: "accion",
        emoji: "💀",
        description: "Supera obstáculos y trampas.",
        url: BASE + "death-run"
    },

    {
        title: "Bus Simulator",
        category: "carreras",
        emoji: "🚌",
        description: "Conduce un autobús por diferentes rutas.",
        url: BASE + "bus-simulator"
    },

    {
        title: "Football Bros",
        category: "deportes",
        emoji: "🏈",
        description: "Partidos de fútbol americano.",
        url: BASE + "football-bros"
    },

    {
        title: "Basket Bros 27",
        category: "deportes",
        emoji: "🏆",
        description: "Baloncesto competitivo.",
        url: BASE + "basket-bros-27"
    },

    {
        title: "Granny Online",
        category: "terror",
        emoji: "👵",
        description: "Escapa de una casa llena de peligros.",
        url: BASE + "granny-online"
    },

    {
        title: "Dune Dash",
        category: "arcade",
        emoji: "🏜️",
        description: "Domina las dunas y evita chocar.",
        url: BASE + "dune-dash"
    },

    {
        title: "Paper.io 2",
        category: "arcade",
        emoji: "🟦",
        description: "Conquista territorio y evita rivales.",
        url: BASE + "paper-io-2"
    },

    {
        title: "Truck Simulator",
        category: "carreras",
        emoji: "🚛",
        description: "Conduce camiones por carreteras.",
        url: BASE + "truck-simulator"
    },

    {
        title: "2048 Snake",
        category: "puzzle",
        emoji: "🐍",
        description: "Combina números y supera desafíos.",
        url: BASE + "2048-snake"
    },

    {
        title: "Real Kart",
        category: "carreras",
        emoji: "🏁",
        description: "Compite en carreras de karts.",
        url: BASE + "real-kart"
    },

    {
        title: "Cluster Rush",
        category: "accion",
        emoji: "🚚",
        description: "Salta entre camiones en movimiento.",
        url: BASE + "cluster-rush"
    },

    {
        title: "Snow Rider",
        category: "carreras",
        emoji: "🏂",
        description: "Deslízate por montañas nevadas.",
        url: BASE + "snow-rider"
    },

    {
        title: "Moto X3M Winter",
        category: "carreras",
        emoji: "🏍️",
        description: "Carreras en pistas heladas.",
        url: BASE + "moto-x3m-winter"
    },

    {
        title: "Soccer Random",
        category: "deportes",
        emoji: "⚽",
        description: "Partidos de fútbol muy divertidos.",
        url: BASE + "soccer-random"
    }

];


/* ==========================================
   ELEMENTOS
========================================== */

const gameGrid = document.getElementById("gameGrid");
const gameSearch = document.getElementById("gameSearch");
const emptyMessage = document.getElementById("emptyMessage");
const gameCount = document.getElementById("gameCount");

const gameModal = document.getElementById("gameModal");
const gameWindow = document.getElementById("gameWindow");
const gameFrame = document.getElementById("gameFrame");

const gameTitle = document.getElementById("gameTitle");
const fullscreenButton = document.getElementById("fullscreenButton");
const closeButton = document.getElementById("closeGame");
const openExternal = document.getElementById("openExternal");

const categoryButtons = [
    ...document.querySelectorAll(".category")
];

let activeCategory = "todos";


const categoryNames = {
    carreras: "CARRERAS",
    deportes: "DEPORTES",
    accion: "ACCIÓN",
    arcade: "ARCADE",
    puzzle: "PUZZLE",
    terror: "TERROR"
};


/* ==========================================
   CREAR TARJETAS
========================================== */

function renderGames(list) {

    gameGrid.innerHTML = list.map(game => {

        const index = games.indexOf(game) + 1;

        return `
            <article class="game-card">

                <div class="game-art art-${index}">
                    <span class="game-emoji">
                        ${game.emoji}
                    </span>
                </div>

                <div class="game-info">

                    <span class="game-category">
                        ${categoryNames[game.category]}
                    </span>

                    <h3>${game.title}</h3>

                    <p>${game.description}</p>

                    <button
                        class="play-button"
                        data-index="${games.indexOf(game)}">

                        JUGAR AHORA →

                    </button>

                </div>

            </article>
        `;

    }).join("");

    emptyMessage.style.display =
        list.length === 0 ? "block" : "none";

    gameCount.textContent = list.length;

}


/* ==========================================
   BUSCADOR
========================================== */

function filterGames() {

    const search = gameSearch.value
        .toLowerCase()
        .trim();

    const filteredGames = games.filter(game => {

        const matchesCategory =
            activeCategory === "todos" ||
            game.category === activeCategory;

        const matchesSearch =
            game.title.toLowerCase().includes(search) ||
            game.description.toLowerCase().includes(search) ||
            game.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;

    });

    renderGames(filteredGames);

}


gameSearch.addEventListener("input", filterGames);


/* ==========================================
   FILTROS DE CATEGORÍAS
========================================== */

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        filterGames();

    });

});


/* ==========================================
   ABRIR VIDEOJUEGO
========================================== */

function openGame(index) {

    const game = games[index];

    if (!game) return;

    gameTitle.textContent = game.title;

    openExternal.href = game.url;

    gameFrame.title = game.title;

    gameFrame.src = game.url;

    gameModal.classList.add("is-open");

    gameModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    fullscreenButton.textContent =
        "⛶ PANTALLA COMPLETA";

}


gameGrid.addEventListener("click", event => {

    const button = event.target.closest(".play-button");

    if (!button) return;

    const index = Number(button.dataset.index);

    openGame(index);

});


/* ==========================================
   CERRAR JUEGO
========================================== */

async function closeGame() {

    if (document.fullscreenElement) {

        try {
            await document.exitFullscreen();
        } catch (error) {
            console.warn("No se pudo cerrar la pantalla completa.", error);
        }

    }

    gameModal.classList.remove("is-open");

    gameModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    gameFrame.src = "about:blank";

    fullscreenButton.textContent =
        "⛶ PANTALLA COMPLETA";

}


closeButton.addEventListener("click", closeGame);


gameModal.addEventListener("click", event => {

    if (event.target === gameModal) {
        closeGame();
    }

});


document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        gameModal.classList.contains("is-open") &&
        !document.fullscreenElement
    ) {
        closeGame();
    }

});


/* ==========================================
   PANTALLA COMPLETA
========================================== */

async function toggleFullscreen() {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await gameWindow.requestFullscreen();

        }

    } catch (error) {

        console.error("Error al activar pantalla completa:", error);

        alert(
            "No se pudo activar la pantalla completa. " +
            "Prueba el botón ABRIR ORIGINAL."
        );

    }

}


fullscreenButton.addEventListener("click", toggleFullscreen);


document.addEventListener("fullscreenchange", () => {

    fullscreenButton.textContent =
        document.fullscreenElement
            ? "✕ SALIR DE PANTALLA COMPLETA"
            : "⛶ PANTALLA COMPLETA";

});


/* ==========================================
   INICIAR GAMEWORLD
========================================== */

renderGames(games);

console.log("GAMEWORLD iniciado correctamente.");
console.log("Total de juegos:", games.length);
console.log("Biblioteca Classroom Resources conectada.");
