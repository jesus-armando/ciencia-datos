# Ciencia de datos con Iris

Proyecto básico de ciencia de datos, pensado para explicarse en clase, con el dataset **Iris**
(150 flores, 3 especies y 4 medidas en centímetros).

| Paso | Archivo | Qué se hace |
|---|---|---|
| 1 | `01_exploracion.ipynb` | Se descargan los datos de internet y se exploran con **numpy**, **pandas** y **matplotlib** |
| 2 | `02_preprocesamiento_y_modelos.ipynb` | Se preprocesan los datos y se entrenan una **regresión lineal** y un **árbol de decisión** |
| 3 | `web/index.html` | Página estática para **probar los dos modelos** moviendo controles |

## Estructura

```
ciencia-datos/
├── 01_exploracion.ipynb
├── 02_preprocesamiento_y_modelos.ipynb
├── data/
│   └── iris.csv            ← lo guarda el notebook 1
├── web/
│   ├── index.html          ← la página
│   ├── estilos.css
│   ├── modelos.js          ← lo genera el notebook 2 (lo que aprendió cada modelo)
│   ├── prediccion.js       ← cómo predice cada modelo, en JavaScript
│   └── app.js              ← la interfaz
└── requirements.txt
```

## Los dos modelos

| Modelo | Tipo de problema | Predice | Usa |
|---|---|---|---|
| Regresión lineal | Regresión (un número) | Largo del pétalo (cm) | Largo y ancho del sépalo, ancho del pétalo |
| Árbol de decisión (`max_depth=3`) | Clasificación (una categoría) | Especie | Las 4 medidas |

## Cómo usarlo

1. Instala las librerías (de preferencia en un entorno virtual):

   ```bash
   python -m venv .venv
   source .venv/bin/activate        # En Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. Abre Jupyter **desde la carpeta del proyecto**, porque los notebooks usan rutas como `data/iris.csv`:

   ```bash
   jupyter notebook
   ```

3. Ejecuta los notebooks en orden: primero `01_exploracion.ipynb` y después `02_preprocesamiento_y_modelos.ipynb`.

4. Abre `web/index.html` con doble clic. No necesita servidor ni internet.

## ¿Cómo usa la página web los modelos de Python?

El navegador no puede ejecutar Python, así que el notebook 2 guarda en `web/modelos.js` **lo que aprendió cada modelo**:

- **Regresión lineal:** el intercepto y los coeficientes. La predicción es
  `intercepto + coef₁·x₁ + coef₂·x₂ + coef₃·x₃`.
- **Árbol de decisión:** la pregunta de cada nodo (`¿medida <= umbral?`), a qué nodo ir después
  y las proporciones de cada especie en las hojas.

`web/prediccion.js` usa esos números para predecir igual que scikit-learn.
Si vuelves a entrenar los modelos en el notebook 2, la página se actualiza sola.

## Datos

Fisher, R. A. (1936). *Iris*. [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/53/iris).
