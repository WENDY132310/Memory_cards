const board = document.querySelector(".game-board");
const intentosText = document.getElementById("intentos");

let intentos = 0;
let primeraCarta = null;
let segundaCarta = null;
let bloqueado = false;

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
