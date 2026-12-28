/* Modelo de triaje de la demo.
   Es una regresión logística: suma puntos por cada factor y convierte la suma
   en una probabilidad entre 0 y 1 con la función sigmoide.
   IMPORTANTE: los pesos están puestos a mano para la demostración. No se han
   entrenado con datos reales; un producto real los aprendería de decisiones
   de analistas y habría que evaluarlo antes de usarlo. */
const Modelo = (function () {
  "use strict";

  const SESGO = -3.6;

  // Cada factor: texto para la explicación y función que calcula su aportación.
  const FACTORES = [
    { texto: "Severidad", valor: (a) => (a.severidad - 1) * 0.9 },
    { texto: "Equipo crítico", valor: (a) => (a.activoCritico ? 1.2 : 0) },
    { texto: "Dominio o IP en listas de amenazas", valor: (a) => (a.dominioMalicioso ? 2.4 : 0) },
    { texto: "Cuenta con privilegios", valor: (a) => (a.cuentaPrivilegiada ? 0.7 : 0) },
    { texto: "Fuera de horario", valor: (a) => (a.fueraDeHorario ? 0.9 : 0) },
    { texto: "Alertas iguales cerradas como benignas", valor: (a) => -0.35 * a.cerradasAntes },
  ];

  const sigmoide = (z) => 1 / (1 + Math.exp(-z));

  /* Devuelve la puntuación (0-100) y cuánto ha aportado cada factor. */
  function puntuar(alerta) {
    const motivos = FACTORES
      .map((f) => ({ texto: f.texto, aporte: f.valor(alerta) }))
      .filter((m) => m.aporte !== 0)
      .sort((a, b) => Math.abs(b.aporte) - Math.abs(a.aporte));
    const suma = motivos.reduce((total, m) => total + m.aporte, SESGO);
    return { puntos: Math.round(sigmoide(suma) * 100), motivos };
  }

  /* Convierte la puntuación en una de las tres prioridades. */
  function clasificar(puntos, umbralUrgente, umbralBenigna) {
    if (puntos >= umbralUrgente) return "urgente";
    if (puntos <= umbralBenigna) return "benigna";
    return "revisar";
  }

  /* Métricas a partir de la matriz de confusión. */
  function metricas({ vp, fp, fn, vn }) {
    const dividir = (a, b) => (b === 0 ? null : a / b);
    return {
      precision: dividir(vp, vp + fp),
      sensibilidad: dividir(vp, vp + fn),
      exactitud: dividir(vp + vn, vp + fp + fn + vn),
    };
  }

  return { puntuar, clasificar, metricas };
})();

// Permite usar el modelo en las pruebas con Node sin afectar al navegador.
if (typeof module !== "undefined") module.exports = Modelo;
