/* Ilustración de la portada: 120 alertas que se "ordenan" al cargar la página. */
(function () {
  "use strict";
  const TOTAL = 120;
  const IMPORTANTES = [17, 38, 55, 74, 91, 106];

  const luces = document.getElementById("luces");
  const texto = document.getElementById("luces-texto");

  for (let i = 0; i < TOTAL; i++) {
    const punto = document.createElement("span");
    if (IMPORTANTES.includes(i)) punto.className = "importante";
    punto.style.transitionDelay = (i % 12) * 60 + "ms";
    luces.append(punto);
  }

  setTimeout(() => {
    luces.classList.add("ordenada");
    texto.textContent = `Ilustración: de ${TOTAL} alertas, ${IMPORTANTES.length} merecen tu atención`;
  }, 900);
})();
