const botones = document.querySelectorAll("[data-filtro]");
const articulos = document.querySelectorAll(".blog-articulo");
const mensaje = document.querySelector("#sin-resultados");
botones.forEach((boton) => {

  boton.addEventListener("click", () => {

    const filtro = boton.dataset.filtro;

    let visibles = 0;

    articulos.forEach((articulo) => {

      const coincide =
        filtro === "todos" || articulo.dataset.tema === filtro;
      
      articulo.hidden = !coincide;

      
      if (coincide) {
        visibles++;
      }

    });

    
    botones.forEach((otroBoton) => {
      otroBoton.setAttribute(
        "aria-pressed",
        otroBoton === boton ? "true" : "false"
      );
    });

    mensaje.hidden = visibles > 0;

  });

});
