/* Calculadora: matriz de confusión a partir de la prevalencia y las tasas. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const numero = (v) => Math.round(v).toLocaleString("es-ES", { useGrouping: "always" });
  const pct = (v) => (v * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 }) + " %";

  function calcular() {
    const total = $("total").valueAsNumber;
    const valido = $("total").checkValidity();
    $("total-error").textContent = valido ? "" : "Escribe un número entero entre 100 y 10.000.000.";
    $("total").setAttribute("aria-invalid", String(!valido));

    const prevalencia = $("prevalencia").value / 100;
    const sensibilidad = $("sensibilidad").value / 100;
    const falsos = $("falsos").value / 100;
    $("prevalencia-valor").textContent = pct(prevalencia);
    $("sensibilidad-valor").textContent = pct(sensibilidad);
    $("falsos-valor").textContent = pct(falsos);
    if (!valido) return;

    const amenazas = total * prevalencia;
    const benignas = total - amenazas;
    const m = {
      vp: amenazas * sensibilidad,
      fn: amenazas * (1 - sensibilidad),
      fp: benignas * falsos,
      vn: benignas * (1 - falsos),
    };
    const { precision, exactitud } = Modelo.metricas(m);

    for (const clave of ["vp", "fn", "fp", "vn"]) $(clave).textContent = numero(m[clave]);
    $("precision").textContent = pct(precision);
    $("exactitud").textContent = pct(exactitud);
    $("lectura").textContent =
      `de los avisos son amenazas reales. De ${numero(m.vp + m.fp)} avisos, ${numero(m.fp)} son falsas alarmas.`;
  }

  $("calculadora").addEventListener("input", calcular);
  $("calculadora").addEventListener("submit", (e) => e.preventDefault());
  calcular();
})();
