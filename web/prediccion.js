// ---------------------------------------------------------------------------
// Cómo predice cada modelo.
// Estas funciones hacen en JavaScript lo mismo que hace scikit-learn en Python,
// usando los números que el notebook 2 guardó en modelos.js.
//
// "valores" siempre es un objeto con las medidas de la flor, por ejemplo:
//   { largo_sepalo: 5.9, ancho_sepalo: 2.8, largo_petalo: 4.3, ancho_petalo: 1.3 }
// ---------------------------------------------------------------------------

/**
 * Regresión lineal:
 *   resultado = intercepto + coef1 * medida1 + coef2 * medida2 + coef3 * medida3
 *
 * Devuelve el resultado y el "aporte" de cada término, para poder explicarlo.
 */
function predecirRegresion(modelo, valores) {
  let resultado = modelo.intercepto;
  const aportes = [];

  for (let i = 0; i < modelo.variables.length; i++) {
    const variable = modelo.variables[i];
    const coeficiente = modelo.coeficientes[i];
    const valor = valores[variable];
    const aporte = coeficiente * valor;

    aportes.push({ variable, coeficiente, valor, aporte });
    resultado += aporte;
  }

  return { prediccion: resultado, aportes };
}

/**
 * Árbol de decisión:
 *   1. Empezamos en la raíz (el nodo 0).
 *   2. Cada nodo pregunta: ¿medida <= umbral?
 *      Si la respuesta es sí, vamos al hijo izquierdo; si es no, al derecho.
 *   3. Repetimos hasta llegar a una hoja (un nodo sin hijos, marcado con -1).
 *   4. La especie predicha es la que tiene mayor proporción en esa hoja.
 *
 * Devuelve la especie, las proporciones de la hoja y el camino recorrido.
 */
function predecirArbol(modelo, valores) {
  const camino = [];
  let nodo = modelo.nodos[0];

  while (nodo.izquierda !== -1) {
    const variable = modelo.variables[nodo.variable];
    const valor = valores[variable];
    const cumple = valor <= nodo.umbral;

    camino.push({ variable, umbral: nodo.umbral, valor, cumple });
    nodo = cumple ? modelo.nodos[nodo.izquierda] : modelo.nodos[nodo.derecha];
  }

  // Buscamos la especie con la proporción más alta
  let mejor = 0;
  for (let i = 1; i < nodo.proporciones.length; i++) {
    if (nodo.proporciones[i] > nodo.proporciones[mejor]) {
      mejor = i;
    }
  }

  return {
    especie: modelo.clases[mejor],
    proporciones: nodo.proporciones,
    muestras: nodo.muestras,
    camino,
  };
}
