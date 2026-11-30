
/* ==========================================
   GAMEWORLD 3.0
   20 OFFICIAL EMBED GAMES - LIFESIM
========================================== */

const BASE = "https://lifesim.com";

/* ==========================================
   GAME LIBRARY
========================================== */

const games = [
    {
        title: "2048",
        category: "puzzle",
        emoji: "🔢",
        description: "Combina números hasta llegar a 2048.",
        slug: "2048"
    },
    {
        title: "Memory",
        category: "puzzle",
        emoji: "🧠",
        description: "Encuentra todas las parejas.",
        slug: "memory-game"
    },
    {
        title: "Flag Quiz",
        category: "puzzle",
        emoji: "🌎",
        description: "Adivina las banderas del mundo.",
        slug: "flag-quiz"
    },
    {
        title: "Minesweeper",
        category: "puzzle",
        emoji: "💣",
        description: "Encuentra las minas sin explotar.",
        slug: "minesweeper"
    },
    {
        title: "Sudoku",
        category: "puzzle",
        emoji: "🔢",
        description: "Resuelve el clásico desafío numérico.",
        slug: "sudoku"
    },
    {
        title: "Nonogram",
        category: "puzzle",
        emoji: "🧩",
        description: "Descubre dibujos usando números.",
        slug: "nonogram"
    },
    {
        title: "Mahjong",
        category: "puzzle",
        emoji: "🀄",
        description: "Encuentra fichas iguales.",
        slug: "mahjong-solitaire"
    },
    {
        title: "Snake",
        category: "arcade",
        emoji: "🐍",
        description: "Come y crece sin chocar contigo.",
        slug: "snake-game"
    },
    {
        title: "Brick Breaker",
        category: "arcade",
        emoji: "🧱",
        description: "Destruye todos los bloques.",
        slug: "brick-breaker"
    },
    {
        title: "Dino Runner",
        category: "arcade",
        emoji: "🦖",
        description: "Salta obstáculos y consigue puntos.",
        slug: "dino-game"
    },
    {
        title: "Stack",
        category: "arcade",
        emoji: "🏗️",
        description: "Construye la torre más alta.",
        slug: "stack-game"
    },
    {
        title: "Car Game",
        category: "carreras",
        emoji: "🏎️",
        description: "Compite en tres circuitos.",
        slug: "car-game"
    },
    {
        title: "Cooking Game",
        category: "arcade",
        emoji: "👨‍🍳",
        description: "Prepara pedidos en tu restaurante.",
        slug: "cooking-game"
    },
    {
        title: "Pizza Game",
        category: "arcade",
        emoji: "🍕",
        description: "Prepara pizzas siguiendo los pedidos.",
        slug: "pizza-game"
    },
    {
        title: "Cat Game",
        category: "arcade",
        emoji: "🐈",
        description: "Juega con un gato y atrapa juguetes.",
        slug: "cat-game"
    },
    {
        title: "Hangman",
        category: "puzzle",
        emoji: "🔤",
        description: "Adivina palabras letra por letra.",
        slug: "hangman"
    },
    {
        title: "Trivia",
        category: "puzzle",
        emoji: "❓",
        description: "Responde preguntas de conocimiento.",
        slug: "trivia-game"
    },
    {
        title: "Tic Tac Toe",
        category: "puzzle",
        emoji: "⭕",
        description: "Desafía a la computadora o a un amigo.",
        slug: "tic-tac-toe"
    },
    {
        title: "Four in a Row",
        category: "puzzle",
        emoji: "🔴",
        description: "Conecta cuatro fichas para ganar.",
        slug: "four-in-a-row"
    },
    {
        title: "Mini Golf",
        category: "deportes",
        emoji: "⛳",
        description: "Completa nueve hoyos de minigolf.",
        slug: "mini-golf"
    }
];


/* ==========================================
   PAGE ELEMENTS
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
   CREATE GAME CARDS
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
   HIDE EMPTY CATEGORY FILTERS
========================================== */

categoryButtons.forEach(button => {

    const category = button.dataset.filter;

    if (category !== "todos") {

        button.hidden = !games.some(
            game => game.category === category
        );

    }

});


/* ==========================================
   SEARCH
========================================== */

function filterGames() {

    const search = gameSearch.value
        .toLowerCase()
        .trim();

    const filtered = games.filter(game => {

        const matchesCategory =
            activeCategory === "todos" ||
            game.category === activeCategory;

        const matchesSearch =
            game.title.toLowerCase().includes(search) ||
            game.description.toLowerCase().includes(search) ||
            game.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    renderGames(filtered);
}

gameSearch.addEventListener("input", filterGames);


/* ==========================================
   CATEGORY BUTTONS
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
   OPEN ORIGINAL EMBED GAME
========================================== */

function openGame(index) {

    const game = games[index];

    if (!game) return;

    const embedURL = `${BASE}/embed/${game.slug}`;
    const originalURL = `${BASE}/${game.slug}`;

    gameTitle.textContent = game.title;

    openExternal.href = originalURL;

    gameFrame.title = game.title;
    gameFrame.allowFullscreen = true;
    gameFrame.src = embedURL;

    gameModal.classList.add("is-open");
    gameModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    fullscreenButton.textContent =
        "⛶ PANTALLA COMPLETA";
}


/* ==========================================
   PLAY BUTTON EVENTS
========================================== */

gameGrid.addEventListener("click", event => {

    const button = event.target.closest(".play-button");

    if (!button) return;

    openGame(Number(button.dataset.index));

});


/* ==========================================
   CLOSE PLAYER
========================================== */

async function closeGame() {

    if (document.fullscreenElement) {

        try {
            await document.exitFullscreen();
        } catch (error) {
            console.warn("No se pudo cerrar fullscreen.", error);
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
   FULLSCREEN
========================================== */

async function toggleFullscreen() {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await gameWindow.requestFullscreen();

        }

    } catch (error) {

        console.error("Fullscreen error:", error);

        alert(
            "No se pudo activar pantalla completa. " +
            "Prueba ABRIR ORIGINAL."
        );
    }
}

fullscreenButton.addEventListener(
    "click",
    toggleFullscreen
);


document.addEventListener("fullscreenchange", () => {

    fullscreenButton.textContent =
        document.fullscreenElement
            ? "✕ SALIR DE PANTALLA COMPLETA"
            : "⛶ PANTALLA COMPLETA";

});


/* ==========================================
   START GAMEWORLD
========================================== */

renderGames(games);

console.log("GAMEWORLD 3.0 iniciado.");
console.log("Juegos integrados:", games.length);
console.log("Fuente: LifeSim official embed games.");
