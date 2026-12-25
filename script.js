document.addEventListener("DOMContentLoaded", () => {
const screens = document.querySelectorAll(".screen");

función mostrarPantalla(id) {
pantallas.forEach(pantalla => {
pantalla.classList.remove("active");
});

const nextScreen = document.getElementById(id);

si (siguientePantalla) {
nextScreen.classList.add("active");
ventana.desplazarHasta(0, 0);
}
}

// Botones para avanzar entre pantallas
document.querySelectorAll("[data-next]").forEach(button => {
botón.addEventListener("click", () => {
mostrarPantalla(botón.conjunto de datos.siguiente);
});
});

// Respuestas del concurso
const respuestas = document.querySelectorAll(".respuesta");
const feedback = document.getElementById("feedback");

respuestas.forEach(botón => {
botón.addEventListener("click", () => {
si (button.dataset.answer === "correcto") {
feedback.textContent = "¡Correcto! ¡Has ganado! 🎉";
feedback.className = "feedback correcto";

setTimeout(() => {
mostrarPantalla("ganó");
}, 900);
} demás {
feedback.textContent =
"¡Uy! Esa no es... ¡Inténtalo de nuevo! 😉";
feedback.className = "feedback wrong";
}
});
});

// Volver a empezar
const restart = document.getElementById("restart");

si (reiniciar) {
reiniciar.addEventListener("click", () => {
feedback.textContent = "";
mostrarPantalla("bienvenido");
});
}
});
