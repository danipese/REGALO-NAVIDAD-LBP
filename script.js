
document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");

  function mostrarPantalla(id) {
    screens.forEach(screen => {
      screen.classList.remove("active");
    });

    const nextScreen = document.getElementById(id);

    if (nextScreen) {
      nextScreen.classList.add("active");
      window.scrollTo(0, 0);
    }
  }

  // Botones para avanzar entre pantallas
  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      mostrarPantalla(button.dataset.next);
    });
  });

  // Respuestas del concurso
  const respuestas = document.querySelectorAll(".answer");
  const feedback = document.getElementById("feedback");

  respuestas.forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.answer === "correct") {
        feedback.textContent = "¡Correcto! ¡Has ganado! 🎉";
        feedback.className = "feedback correct";

        setTimeout(() => {
          mostrarPantalla("won");
        }, 900);
      } else {
        feedback.textContent =
          "¡Uy! Esa no es... ¡Inténtalo de nuevo! 😉";
        feedback.className = "feedback wrong";
      }
    });
  });

  // Volver a empezar
  const restart = document.getElementById("restart");

  if (restart) {
    restart.addEventListener("click", () => {
      feedback.textContent = "";
      mostrarPantalla("welcome");
    });
  }
});
