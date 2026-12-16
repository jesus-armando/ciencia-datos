// ---------------------------------------------------------------------------
// La interfaz: lee los controles, llama a los modelos y muestra los resultados.
// MODELOS viene de modelos.js; predecirRegresion y predecirArbol, de prediccion.js.
// ---------------------------------------------------------------------------

// Nombres bonitos para mostrar en pantalla
const NOMBRES = {
  largo_sepalo: "Largo del sépalo",
  ancho_sepalo: "Ancho del sépalo",
  largo_petalo: "Largo del pétalo",
  ancho_petalo: "Ancho del pétalo",
};

// Una flor "típica" de cada especie (promedios del dataset, redondeados)
const EJEMPLOS = {
  setosa:     { largo_sepalo: 5.0, ancho_sepalo: 3.4, largo_petalo: 1.5, ancho_petalo: 0.2 },
  versicolor: { largo_sepalo: 5.9, ancho_sepalo: 2.8, largo_petalo: 4.3, ancho_petalo: 1.3 },
  virginica:  { largo_sepalo: 6.6, ancho_sepalo: 3.0, largo_petalo: 5.6, ancho_petalo: 2.0 },
};

const regresion = MODELOS.regresion_lineal;
const arbol = MODELOS.arbol_decision;

// Lee los controles de un panel ("reg" o "arb") y actualiza el número junto a cada uno
function leerValores(panel, variables) {
  const valores = {};
  for (const variable of variables) {
    const control = document.getElementById(`${panel}-${variable}`);
    valores[variable] = Number(control.value);
    document.getElementById(`${panel}-${variable}-valor`).textContent =
      `${valores[variable].toFixed(1)} cm`;
  }
  return valores;
}

// Formatea un número con 2 decimales y signo menos tipográfico
function numero(valor, decimales = 2) {
  return valor.toFixed(decimales).replace("-", "−");
}

// ------------------------------ Regresión lineal ------------------------------
function actualizarRegresion() {
  const valores = leerValores("reg", regresion.variables);
  const { prediccion, aportes } = predecirRegresion(regresion, valores);

  document.getElementById("reg-resultado").textContent = numero(prediccion);

  // Tabla con el cálculo paso a paso
  let filas = `
    <tr>
      <td>Intercepto</td>
      <td class="suave">—</td>
      <td class="suave">—</td>
      <td>${numero(regresion.intercepto)}</td>
    </tr>`;
  for (const a of aportes) {
    filas += `
    <tr>
      <td>${NOMBRES[a.variable]}</td>
      <td>${numero(a.coeficiente)}</td>
      <td>× ${a.valor.toFixed(1)}</td>
      <td>${numero(a.aporte)}</td>
    </tr>`;
  }
  document.getElementById("reg-formula").innerHTML = filas;
  document.getElementById("reg-total").textContent = `${numero(prediccion)} cm`;
}

// ------------------------------ Árbol de decisión ------------------------------
function actualizarArbol() {
  const valores = leerValores("arb", arbol.variables);
  const resultado = predecirArbol(arbol, valores);

  // Especie predicha (el color se pone desde CSS con data-especie)
  document.getElementById("arb-resultado-caja").dataset.especie = resultado.especie;
  document.getElementById("arb-resultado").textContent = resultado.especie;

  // Barras de probabilidad
  let barras = "";
  arbol.clases.forEach((clase, i) => {
    const porcentaje = resultado.proporciones[i] * 100;
    barras += `
      <div class="prob-fila">
        <span class="prob-nombre">${clase}</span>
        <span class="prob-riel"><span class="prob-relleno ${clase}" style="width: ${porcentaje}%"></span></span>
        <span class="prob-valor">${Math.round(porcentaje)} %</span>
      </div>`;
  });
  document.getElementById("arb-probabilidades").innerHTML = barras;

  // Camino de preguntas que recorrió la flor
  let pasos = "";
  for (const paso of resultado.camino) {
    pasos += `
      <li>
        <span>¿${NOMBRES[paso.variable]} ≤ ${paso.umbral.toFixed(2)} cm?</span>
        <span class="respuesta">${paso.cumple ? "Sí" : "No"}</span>
        <span class="dato">Tu flor: ${paso.valor.toFixed(1)} cm</span>
      </li>`;
  }
  pasos += `
      <li class="hoja">
        <span>Hoja: llegaron ${resultado.muestras} flores de entrenamiento → <span class="prob-nombre">${resultado.especie}</span></span>
      </li>`;
  document.getElementById("arb-camino").innerHTML = pasos;

  dibujarFlor(valores);
}

// Dibuja 3 sépalos y 3 pétalos como elipses, con su largo y ancho reales
function dibujarFlor(valores) {
  const ESCALA = 11; // unidades del dibujo por cada centímetro

  function elipse(largo, ancho, angulo, clase) {
    const radioLargo = (largo / 2) * ESCALA;
    const radioAncho = (ancho / 2) * ESCALA;
    return `<ellipse class="${clase}" cx="0" cy="${-radioLargo}" rx="${radioAncho}" ry="${radioLargo}"
              transform="rotate(${angulo})"/>`;
  }

  let figuras = "";
  for (const angulo of [0, 120, 240]) {
    figuras += elipse(valores.largo_sepalo, valores.ancho_sepalo, angulo, "sepalo");
  }
  for (const angulo of [60, 180, 300]) {
    figuras += elipse(valores.largo_petalo, valores.ancho_petalo, angulo, "petalo");
  }
  figuras += `<circle class="centro" r="6"/>`;

  document.getElementById("flor").innerHTML = figuras;
}

// ------------------------------ Eventos ------------------------------
// Cada vez que se mueve un control, se vuelve a predecir
for (const variable of regresion.variables) {
  document.getElementById(`reg-${variable}`).addEventListener("input", actualizarRegresion);
}
for (const variable of arbol.variables) {
  document.getElementById(`arb-${variable}`).addEventListener("input", actualizarArbol);
}

// Botones "Cargar una flor típica"
for (const boton of document.querySelectorAll("[data-ejemplo]")) {
  boton.addEventListener("click", () => {
    const panel = boton.dataset.panel;
    const ejemplo = EJEMPLOS[boton.dataset.ejemplo];
    for (const variable in ejemplo) {
      const control = document.getElementById(`${panel}-${variable}`);
      if (control) control.value = ejemplo[variable];
    }
    if (panel === "reg") actualizarRegresion();
    else actualizarArbol();
  });
}

// Métricas de prueba (calculadas en el notebook 2)
document.getElementById("reg-r2").textContent = regresion.r2.toFixed(3);
document.getElementById("reg-mae").textContent = regresion.mae.toFixed(2);
document.getElementById("arb-exactitud").textContent = `${(arbol.exactitud * 100).toFixed(1)} %`;

// Primera predicción al abrir la página
actualizarRegresion();
actualizarArbol();
