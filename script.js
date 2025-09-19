const board = document.querySelector(".game-board");
const intentosText = document.getElementById("intentos");
const timerText = document.getElementById("timer");

let intentos = 0;
let primeraCarta = null;
let segundaCarta = null;
let bloqueado = false;
let timer=0;
let timerInterval = null;
let matchedPairs = 0;

function iniciarTimer() {
    if (timerInterval) return; // Evitar múltiples intervalos
    timerInterval = setInterval(() => {
        timer++;
        timerText.textContent = timer + " s";
    }, 1000);
}   

function detenerTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}
// Pares de cartas 
const cartas = ["🍎", "🍎", "🍌", "🍌", "🍒", "🍒","🍉","🍉","🥑","🥑","🥥","🥥"];

// Mezclar las cartas
cartas.sort(() => Math.random() - 0.5);

// Crear las cartas en el tablero
cartas.forEach((emoji) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.textContent = "?"; // inicialmente oculta
  card.dataset.valor = emoji;
  board.appendChild(card);

  card.addEventListener("click", () => voltearCarta(card));
});

function voltearCarta(card) {
  if (bloqueado) return;
  if (card.classList.contains("flipped")) return;
  iniciarTimer(); // Iniciar el temporizador al voltear la primera carta
  card.textContent = card.dataset.valor;
  card.classList.add("flipped");

  if (!primeraCarta) {
    primeraCarta = card;
  } else {
    segundaCarta = card;
    verificarPareja();
  }
}

function verificarPareja() {
  bloqueado = true;
  intentos++;
  intentosText.textContent = "Intentos: " + intentos;

  if (primeraCarta.dataset.valor === segundaCarta.dataset.valor) {
    // Pareja encontrada
    primeraCarta = null;
    segundaCarta = null;
    bloqueado = false;
    matchedPairs++;

    if (matchedPairs === cartas.length / 2) {
      detenerTimer(); // Detener el temporizador al ganar
      setTimeout(() => {
        alert(`¡Felicidades! Has ganado en ${intentos} intentos y ${timer} segundos.`);
        // Reiniciar el juego
        location.reload();
      }, 500);
    }
  } else {
    // No son iguales → volver a tapar después de un segundo
    setTimeout(() => {
      primeraCarta.textContent = "?";
      segundaCarta.textContent = "?";
      primeraCarta.classList.remove("flipped");
      segundaCarta.classList.remove("flipped");
      primeraCarta = null;
      segundaCarta = null;
      bloqueado = false;
    }, 1000);
  }
}
