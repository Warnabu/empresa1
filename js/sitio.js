/* Cabecera, menú adaptable y pie comunes a todas las páginas.
   Se escriben una sola vez aquí para no copiar el mismo HTML en cada archivo.
   Cada página indica en <body data-raiz="..."> cómo llegar a la raíz del sitio:
   "./" desde index.html y "../" desde las páginas de public/. */
(function () {
  "use strict";

  const raiz = document.body.dataset.raiz || "./";

  // El orden de esta lista es el orden del menú.
  const MENU = [
    ["Producto", "public/producto.html"],
    ["Demo", "public/demo.html"],
    ["Planes", "public/planes.html"],
    ["La startup", "public/startup.html"],
    ["Equipo", "public/equipo.html"],
    ["Blog", "public/blog.html"],
    ["Socios", "public/socios.html"],
    ["Contacto", "public/contacto.html"],
  ];

  const PIE = [
    ["Calculadora de falsos positivos", "public/calculadora.html"],
    ["Preguntas frecuentes", "public/faq.html"],
    ["Información legal", "public/legal.html"],
    ["Mapa del sitio", "public/mapa.html"],
  ];

  const archivoActual = location.pathname.split("/").pop() || "index.html";

  function enlaces(lista) {
    return lista.map(([texto, ruta]) => {
      const actual = ruta.endsWith("/" + archivoActual) ? ' aria-current="page"' : "";
      return `<li><a href="${raiz}${ruta}"${actual}>${texto}</a></li>`;
    }).join("");
  }

  document.querySelector("[data-cabecera]").innerHTML = `
    <a class="saltar" href="#contenido">Saltar al contenido</a>
    <div class="cabecera">
      <div class="contenedor cabecera__fila">
        <a class="marca" href="${raiz}index.html"><img src="${raiz}images/logo.svg" alt="Mariotech" width="174" height="30"></a>
        <nav aria-label="Principal">
          <button class="menu-boton" type="button" aria-expanded="false" aria-controls="menu">Menú</button>
          <ul class="menu" id="menu">${enlaces(MENU)}</ul>
        </nav>
      </div>
    </div>`;

  document.querySelector("[data-pie]").innerHTML = `
    <div class="pie">
      <div class="contenedor">
        <div class="rejilla">
          <div>
            <p><a class="marca" href="${raiz}index.html">Mariotech</a></p>
            <p>Menos ruido, mejores decisiones.</p>
          </div>
          <nav aria-label="Más páginas"><ul>${enlaces(PIE)}</ul></nav>
        </div>
        <p class="pie__legal">Mariotech es una startup ficticia creada como práctica de Introducción a la Ingeniería Informática en la Universidad Francisco de Vitoria. No presta servicios reales.</p>
      </div>
    </div>`;

  // Menú del móvil
  const boton = document.querySelector(".menu-boton");
  const menu = document.getElementById("menu");

  function abrir(estado) {
    menu.classList.toggle("abierto", estado);
    boton.setAttribute("aria-expanded", String(estado));
  }

  boton.addEventListener("click", () => abrir(!menu.classList.contains("abierto")));
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("abierto")) {
      abrir(false);
      boton.focus();
    }
  });
})();
