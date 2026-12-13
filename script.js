// =========================
// ELEMENTOS
// =========================

const welcome     = document.getElementById("welcome");
const playButton  = document.getElementById("playButton");
const musicButton = document.getElementById("musicButton");
const lofiAudio   = document.getElementById("lofiAudio");

lofiAudio.volume = 0.10;


// =========================
// PANTALLA DE BIENVENIDA
// =========================
// Safari en iPhone solo deja sonar el audio si empieza dentro de un
// toque real del usuario. Por eso play() se llama DIRECTAMENTE aquí,
// en el manejador del clic, no dentro de un setTimeout ni después.

let entered = false;

function enter() {

    if (entered) return;
    entered = true;

    // 1. Iniciar la música (dentro del toque del usuario)
    lofiAudio.play().catch(function () {
        console.log("No se pudo iniciar la música.");
    });

    // 2. Activar la experiencia: el CSS reacciona a esta clase
    document.body.classList.add("entered");

    // 3. Quitar la pantalla de bienvenida cuando termine de desvanecerse
    setTimeout(function () {
        welcome.style.display = "none";
    }, 1400);

}

welcome.addEventListener("click", enter);

// Accesibilidad / escritorio: Enter o espacio también entran
welcome.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        enter();
    }
});


// =========================
// BOTÓN RUN → YOUTUBE
// =========================
// No toca el audio: son independientes.

playButton.addEventListener("click", function () {

    window.open(
        "https://youtu.be/K09_5IsgGe8",
        "_blank"
    );

});


// =========================
// BOTÓN MUSIC (pausar / reanudar)
// =========================

musicButton.addEventListener("click", function () {

    if (lofiAudio.paused) {
        lofiAudio.play().catch(function () {});
    } else {
        lofiAudio.pause();
    }

});

// El texto del botón se actualiza según el estado REAL del audio
function updateMusicButton() {
    musicButton.textContent = lofiAudio.paused ? "♪ MUSIC OFF" : "♪ MUSIC ON";
}

lofiAudio.addEventListener("play", updateMusicButton);
lofiAudio.addEventListener("pause", updateMusicButton);

updateMusicButton();
