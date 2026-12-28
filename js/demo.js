/* Demo de triaje: carga las alertas, las puntúa con modelo.js y deja decidir. */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const NOMBRES = { urgente: "Urgente", revisar: "Revisar", benigna: "Benigna" };
  const AYUDA = {
    sombra: "El modelo puntúa, pero la cola sigue en orden de llegada.",
    asistencia: "El modelo ordena la cola y sugiere. Tú decides en cada alerta.",
    automatizacion: "El modelo cierra las benignas, salvo en equipos críticos. El resto es tuyo.",
  };

  let alertas = [];
  let decisiones = {}; // id -> { accion: "escalar" | "cerrar", quien: "Analista" | "Modelo" }
  let registro = [];

  const modo = () => document.querySelector('input[name="modo"]:checked').value;
  const prioridad = (a) => Modelo.clasificar(a.puntos, Number($("urgente").value), Number($("benigna").value));

  function anotar(texto) {
    const hora = new Date().toLocaleTimeString("es-ES");
    registro.unshift(`${hora}: ${texto}`);
  }

  /* En automatización, el modelo cierra benignas. Lo ya decidido por una
     persona no se toca, y si se cambia de modo o de umbral se recalcula. */
  function aplicarAutomatizacion() {
    for (const a of alertas) {
      const actual = decisiones[a.id];
      const puedeCerrar = modo() === "automatizacion" && prioridad(a) === "benigna" && !a.activoCritico;
      if (puedeCerrar && !actual) {
        decisiones[a.id] = { accion: "cerrar", quien: "Modelo" };
        anotar(`el modelo cierra ${a.id} (${a.puntos} puntos)`);
      } else if (!puedeCerrar && actual && actual.quien === "Modelo") {
        delete decisiones[a.id];
        anotar(`${a.id} vuelve a la cola`);
      }
    }
  }

  function plantillaAlerta(a, abiertas) {
    const p = prioridad(a);
    const d = decisiones[a.id];
    const estado = d
      ? `${d.accion === "escalar" ? "Escalada" : "Cerrada"} por ${d.quien === "Modelo" ? "el modelo" : "ti"}`
      : NOMBRES[p];
    const claseEtiqueta = d ? "" : p === "urgente" ? "etiqueta--urgente" : p === "revisar" ? "etiqueta--luz" : "";
    const motivos = a.motivos.map((m) => `
      <li class="${m.aporte > 0 ? "sube" : "baja"}">
        <span>${m.texto}</span>
        <i style="width:${Math.min(100, Math.abs(m.aporte) * 32)}%"></i>
        <span>${m.aporte > 0 ? "sube" : "baja"} ${Math.abs(m.aporte).toFixed(1).replace(".", ",")}</span>
      </li>`).join("");

    return `<li><details class="alerta alerta--${p} ${d ? "alerta--decidida" : ""}" data-id="${a.id}" ${abiertas.has(a.id) ? "open" : ""}>
      <summary>
        <span class="alerta__puntos" aria-label="${a.puntos} puntos">${a.puntos}</span>
        <span><span class="alerta__titulo">${a.titulo}</span><span class="alerta__origen">${a.id}, ${a.origen}, ${a.activo}</span></span>
        <span class="etiqueta ${claseEtiqueta}">${estado}</span>
      </summary>
      <div class="alerta__detalle">
        <h3>Por qué tiene ${a.puntos} puntos</h3>
        ${motivos ? `<ul class="motivos">${motivos}</ul>` : "<p>Ningún factor suma ni resta.</p>"}
        <div class="botones">
          <button class="boton" type="button" data-accion="escalar">Escalar</button>
          <button class="boton boton--linea" type="button" data-accion="cerrar">Cerrar como benigna</button>
          ${d && d.quien === "Analista" ? '<button class="boton boton--linea" type="button" data-accion="deshacer">Deshacer</button>' : ""}
        </div>
      </div>
    </details></li>`;
  }

  function pintar() {
    const abiertas = new Set([...document.querySelectorAll(".alerta[open]")].map((e) => e.dataset.id));
    const orden = [...alertas];
    if (modo() !== "sombra") orden.sort((a, b) => b.puntos - a.puntos);

    $("modo-ayuda").textContent = AYUDA[modo()];
    $("urgente-valor").textContent = $("urgente").value;
    $("benigna-valor").textContent = $("benigna").value;
    $("alertas").innerHTML = orden.map((a) => plantillaAlerta(a, abiertas)).join("");

    const cerradasModelo = Object.values(decisiones).filter((d) => d.quien === "Modelo").length;
    const pendientes = alertas.length - Object.keys(decisiones).length;
    $("resumen").textContent = `Pendientes: ${pendientes} de ${alertas.length}.` +
      (cerradasModelo ? ` El modelo ha cerrado ${cerradasModelo}.` : "");
    $("registro").innerHTML = registro.length
      ? registro.map((r) => `<li>${r}</li>`).join("")
      : "<li>Todavía no hay decisiones.</li>";
  }

  function actualizar() {
    aplicarAutomatizacion();
    $("resultados").hidden = true;
    pintar();
  }

  /* Compara con la realidad (campo amenazaReal) lo que diría el modelo solo. */
  function comprobar() {
    const m = { vp: 0, fp: 0, fn: 0, vn: 0 };
    for (const a of alertas) {
      const avisa = prioridad(a) !== "benigna";
      if (a.amenazaReal) avisa ? m.vp++ : m.fn++;
      else avisa ? m.fp++ : m.vn++;
    }
    const { precision, sensibilidad } = Modelo.metricas(m);
    const pct = (v) => (v === null ? "sin datos" : Math.round(v * 100) + " %");
    const reales = alertas.filter((a) => a.amenazaReal);
    const cerradas = reales.filter((a) => decisiones[a.id] && decisiones[a.id].accion === "cerrar");
    const escaladas = reales.filter((a) => decisiones[a.id] && decisiones[a.id].accion === "escalar");
    const falsas = alertas.filter((a) => !a.amenazaReal && decisiones[a.id] && decisiones[a.id].accion === "escalar");

    $("resultados").innerHTML = `
      <div class="tarjeta">
        <h2>Resultados</h2>
        <p><strong>Entre los dos:</strong> ${reales.length} amenazas reales. En total, escaladas: ${escaladas.length}; cerradas por error: ${cerradas.length}; sin decidir: ${reales.length - escaladas.length - cerradas.length}. Benignas escaladas: ${falsas.length}.</p>
        ${cerradas.length ? `<p class="error">Se ha escapado: ${cerradas.map((a) => `${a.titulo} (${a.id}, cerrada por ${decisiones[a.id].quien === "Modelo" ? "el modelo" : "ti"})`).join("; ")}.</p>` : ""}
        <p><strong>El modelo solo:</strong> señala ${m.vp + m.fp} alertas. Precisión: ${pct(precision)}. Sensibilidad: ${pct(sensibilidad)}.</p>
        <p>Mueve los umbrales y vuelve a comprobar. Si buscas menos trabajo, aumenta el riesgo de que se escape algo.</p>
      </div>`;
    $("resultados").hidden = false;
    $("resultados").focus();
  }

  $("mandos").addEventListener("input", actualizar);
  $("mandos").addEventListener("submit", (e) => e.preventDefault());
  $("comprobar").addEventListener("click", comprobar);
  $("reiniciar").addEventListener("click", () => {
    decisiones = {};
    registro = [];
    $("mandos").reset();
    actualizar();
  });

  $("alertas").addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-accion]");
    if (!boton) return;
    const caja = boton.closest(".alerta");
    const id = caja.dataset.id;
    const accion = boton.dataset.accion;
    if (accion === "deshacer") {
      delete decisiones[id];
      anotar(`deshaces la decisión sobre ${id}`);
    } else {
      decisiones[id] = { accion, quien: "Analista" };
      anotar(`${accion === "escalar" ? "escalas" : "cierras"} ${id}`);
    }
    caja.open = false;
    actualizar();
    document.querySelector(`.alerta[data-id="${id}"] summary`).focus();
  });

  fetch("../data/alertas.json")
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((datos) => {
      alertas = datos.map((a) => ({ ...a, ...Modelo.puntuar(a) }));
      actualizar();
    })
    .catch(() => {
      $("resumen").textContent = "No se han podido cargar las alertas. Si has abierto el archivo directamente, usa un servidor local (lo explica el README).";
      $("comprobar").hidden = true;
    });
})();
