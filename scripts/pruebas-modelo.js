/* Pruebas del modelo de la demo. Uso: node scripts/pruebas-modelo.js */
const assert = require("node:assert");
const Modelo = require("../js/modelo.js");
const alertas = require("../data/alertas.json");

// La puntuación siempre está entre 0 y 100
for (const a of alertas) {
  const { puntos } = Modelo.puntuar(a);
  assert(puntos >= 0 && puntos <= 100, `${a.id}: ${puntos}`);
}

// Un factor de riesgo sube la puntuación
const base = { severidad: 3, activoCritico: false, dominioMalicioso: false, cuentaPrivilegiada: false, fueraDeHorario: false, cerradasAntes: 0 };
assert(Modelo.puntuar({ ...base, dominioMalicioso: true }).puntos > Modelo.puntuar(base).puntos);

// Los umbrales son inclusivos
assert.equal(Modelo.clasificar(60, 60, 8), "urgente");
assert.equal(Modelo.clasificar(8, 60, 8), "benigna");
assert.equal(Modelo.clasificar(9, 60, 8), "revisar");

// Ejemplo de la memoria: 47,6 % de precisión y 98,9 % de exactitud
const m = Modelo.metricas({ vp: 90, fp: 99, fn: 10, vn: 9801 });
assert.equal((m.precision * 100).toFixed(1), "47.6");
assert.equal((m.exactitud * 100).toFixed(1), "98.9");

console.log("Pruebas del modelo: correctas");
