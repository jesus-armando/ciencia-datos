// Archivo generado por 02_preprocesamiento_y_modelos.ipynb. No editar a mano.
const MODELOS = {
  "regresion_lineal": {
    "variables": [
      "largo_sepalo",
      "ancho_sepalo",
      "ancho_petalo"
    ],
    "intercepto": -0.46354148557672215,
    "coeficientes": [
      0.7879272881280474,
      -0.675429764310115,
      1.4069752224635634
    ],
    "mae": 0.2713073335136954,
    "r2": 0.9607788905754249
  },
  "arbol_decision": {
    "variables": [
      "largo_sepalo",
      "ancho_sepalo",
      "largo_petalo",
      "ancho_petalo"
    ],
    "clases": [
      "setosa",
      "versicolor",
      "virginica"
    ],
    "nodos": [
      {
        "izquierda": 1,
        "derecha": 2,
        "variable": 2,
        "umbral": 2.449999988079071,
        "proporciones": [
          0.3247863247863248,
          0.3418803418803419,
          0.3333333333333333
        ],
        "muestras": 117
      },
      {
        "izquierda": -1,
        "derecha": -1,
        "variable": -2,
        "umbral": -2.0,
        "proporciones": [
          1.0,
          0.0,
          0.0
        ],
        "muestras": 38
      },
      {
        "izquierda": 3,
        "derecha": 6,
        "variable": 3,
        "umbral": 1.6500000357627869,
        "proporciones": [
          0.0,
          0.5063291139240507,
          0.4936708860759494
        ],
        "muestras": 79
      },
      {
        "izquierda": 4,
        "derecha": 5,
        "variable": 2,
        "umbral": 4.950000047683716,
        "proporciones": [
          0.0,
          0.9285714285714286,
          0.07142857142857142
        ],
        "muestras": 42
      },
      {
        "izquierda": -1,
        "derecha": -1,
        "variable": -2,
        "umbral": -2.0,
        "proporciones": [
          0.0,
          1.0,
          0.0
        ],
        "muestras": 38
      },
      {
        "izquierda": -1,
        "derecha": -1,
        "variable": -2,
        "umbral": -2.0,
        "proporciones": [
          0.0,
          0.25,
          0.75
        ],
        "muestras": 4
      },
      {
        "izquierda": 7,
        "derecha": 8,
        "variable": 2,
        "umbral": 4.8500001430511475,
        "proporciones": [
          0.0,
          0.02702702702702703,
          0.972972972972973
        ],
        "muestras": 37
      },
      {
        "izquierda": -1,
        "derecha": -1,
        "variable": -2,
        "umbral": -2.0,
        "proporciones": [
          0.0,
          0.3333333333333333,
          0.6666666666666666
        ],
        "muestras": 3
      },
      {
        "izquierda": -1,
        "derecha": -1,
        "variable": -2,
        "umbral": -2.0,
        "proporciones": [
          0.0,
          0.0,
          1.0
        ],
        "muestras": 34
      }
    ],
    "exactitud": 0.9666666666666667
  }
};
