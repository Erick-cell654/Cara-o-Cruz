let puntos = 100;

const textoPuntos = document.getElementById("puntos");
const moneda = document.getElementById("moneda");
const inputCantidad = document.getElementById("cantidad");
const btnCara = document.getElementById("btn-cara");
const btnCruz = document.getElementById("btn-cruz");
const mensaje = document.getElementById("mensaje");
const btnReiniciar = document.getElementById("btn-reiniciar");

function jugar(eleccion) {
  const apuesta = Number(inputCantidad.value);

  if (apuesta <= 0 || apuesta > puntos) {
    mensaje.textContent = "Apuesta una cantidad válida dentro de tus puntos.";
    return;
  }

  moneda.classList.remove("girar");
  void moneda.offsetWidth;
  moneda.classList.add("girar");

   const resultado = Math.random() < 0.5 ? "Cara" : "Cruz";
  moneda.textContent = resultado;

   if (eleccion === resultado) {
    puntos += apuesta;
    mensaje.textContent = `¡Salió ${resultado}! Ganaste ${apuesta} puntos.`;
  } else {
    puntos -= apuesta;
    mensaje.textContent = `Salió ${resultado}. Perdiste ${apuesta} puntos.`;
  }

  textoPuntos.textContent = puntos;

  if (puntos === 0) {
    mensaje.textContent = "Te quedaste sin puntos.";
    btnReiniciar.classList.remove("oculto");
  }
}

btnCara.addEventListener("click", () => jugar("Cara"));
btnCruz.addEventListener("click", () => jugar("Cruz"));

btnReiniciar.addEventListener("click", () => {
  puntos = 100;
  textoPuntos.textContent = puntos;
  moneda.textContent = "?";
  mensaje.textContent = "Puntos reiniciados. ¡Elige!";
  btnReiniciar.classList.add("oculto");
});