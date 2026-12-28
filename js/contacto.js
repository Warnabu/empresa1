/* Formulario de contacto: valida en el navegador y muestra una simulación.
   No envía ni guarda datos: no usa fetch, almacenamiento ni cookies. */
(function () {
  "use strict";

  const formulario = document.getElementById("formulario-contacto");
  const confirmacion = document.getElementById("confirmacion");
  const botonEnviar = document.getElementById("enviar-contacto");
  if (!formulario) return;

  const campos = {
    nombre: document.getElementById("nombre"),
    correo: document.getElementById("correo"),
    empresa: document.getElementById("empresa"),
    motivo: document.getElementById("motivo"),
    mensaje: document.getElementById("mensaje"),
    privacidad: document.getElementById("privacidad"),
  };
  const controles = Object.values(campos);
  const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Devuelve el texto de error de un campo, o "" si es correcto.
  function validarCampo(campo) {
    const valor = campo.value.trim();

    switch (campo.name) {
      case "nombre":
        if (!valor) return "Escribe tu nombre.";
        if (valor.length > 80) return "El nombre no puede superar los 80 caracteres.";
        return "";
      case "correo":
        if (!valor) return "Escribe tu correo electrónico.";
        if (valor.length > 120) return "El correo no puede superar los 120 caracteres.";
        if (!CORREO_VALIDO.test(valor)) return "Escribe un correo válido, por ejemplo nombre@empresa.com.";
        return "";
      case "empresa":
        if (valor.length > 80) return "El nombre de la empresa no puede superar los 80 caracteres.";
        return "";
      case "motivo":
        return valor ? "" : "Selecciona un motivo.";
      case "mensaje":
        if (!valor) return "Escribe tu mensaje.";
        if (valor.length < 10) return "Escribe al menos 10 caracteres para explicar tu solicitud.";
        if (valor.length > 1000) return "El mensaje no puede superar los 1000 caracteres.";
        return "";
      case "privacidad":
        return campo.checked ? "" : "Debes aceptar la política de privacidad para continuar.";
      default:
        return "";
    }
  }

  // Muestra u oculta el error de un campo y marca si es válido o no.
  function mostrarError(campo, mensaje) {
    const error = document.getElementById(campo.id + "-error");
    error.textContent = mensaje;
    if (mensaje) {
      campo.setAttribute("aria-invalid", "true");
    } else {
      campo.removeAttribute("aria-invalid");
    }
  }

  function revisarSiTeniaError(evento) {
    confirmacion.hidden = true;
    const campo = evento.target;
    if (campo.getAttribute("aria-invalid") === "true") {
      mostrarError(campo, validarCampo(campo));
    }
  }

  function mostrarResumen() {
    document.getElementById("resumen-nombre").textContent = campos.nombre.value.trim();
    document.getElementById("resumen-correo").textContent = campos.correo.value.trim();

    const empresa = campos.empresa.value.trim();
    document.getElementById("resumen-empresa").textContent = empresa || "No indicada";

    const opcion = campos.motivo.options[campos.motivo.selectedIndex];
    document.getElementById("resumen-motivo").textContent = opcion.textContent;
    document.getElementById("resumen-mensaje").textContent = campos.mensaje.value.trim();

    confirmacion.hidden = false;
    confirmacion.focus();
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    confirmacion.hidden = true;

    let primerError = null;
    for (const campo of controles) {
      const mensaje = validarCampo(campo);
      mostrarError(campo, mensaje);
      if (mensaje && !primerError) primerError = campo;
    }

    if (primerError) {
      primerError.focus();
      return;
    }

    mostrarResumen();
  });

  // Si un campo ya tenía un error, se vuelve a revisar mientras se corrige.
  formulario.addEventListener("input", revisarSiTeniaError);
  formulario.addEventListener("change", revisarSiTeniaError);

  // Al limpiar, el navegador vacía los campos y aquí se borran errores y resumen.
  formulario.addEventListener("reset", function () {
    for (const campo of controles) mostrarError(campo, "");
    confirmacion.hidden = true;
  });

  // El botón nace desactivado: si JavaScript no carga, el formulario no envía nada.
  botonEnviar.disabled = false;
})();
