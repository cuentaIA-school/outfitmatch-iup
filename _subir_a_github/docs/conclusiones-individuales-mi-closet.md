# Conclusiones Individuales y Evolución hacia el PTP — Snippet: **Mi Clóset**

> **Producto:** OutfitMatch (`v1.0-snippet-closet`)  
> **Participante registrado:** `P1-COMP-3403` (Compañero de equipo, rol `companero`)  
> **Fuente de evidencia:** Datos reales capturados en Supabase (`experiment_sessions` + `experiment_events`, 32 eventos registrados)

---

## 1. Resumen de evidencia real obtenida

| Dimensión | Métrica | Meta del Diseño Experimental | Resultado Real (`P1-COMP-3403`) | Evaluación |
| :--- | :--- | :--- | :--- | :--- |
| **Efectividad** | Tasa de completitud de misiones | >= 85% | **100%** (4/4 misiones) | Cumple |
| **Efectividad / Calidad** | Precisión en ítems objetivo | >= 85% | **100%** (6/6 exactos) | Cumple |
| **Eficiencia** | Tiempo promedio por prenda | <= 45 s/prenda | **30.54 s/prenda** (397 s totales / 13 prendas) | Cumple |
| **Productividad** | Ritmo de captura útil | N/A (observacional) | **1.96 prendas/min** | Positivo |
| **Calidad / Fricción** | Tasa de error y retrabajo | <= 15% | **21.43%** (1 error de validación + 2 eliminaciones correctivas) | **No cumple** |
| **Calidad del inventario** | Outfits viables generables | >= 3 combinaciones | **48 combinaciones viables** | Cumple |

> **Nota sobre duración de sesión:** La sesión registrada duró **397 segundos (6 min 37 s)**, completando las 4 misiones antes de alcanzar los 10 minutos recomendados. Queda abierta la misma URL experimental sin cambios para la ejecución del Participante 2 (Profesor).

---

## 2. Interpretación de hallazgos y fricciones observadas

Aunque el participante logró el **100% de efectividad y precisión** en las 4 misiones y construyó un inventario capaz de generar **48 combinaciones**, el experimento demostró que la hipótesis original sobre fricción (**error/retrabajo <= 15%**) **no se cumplió (`21.43%`)**. El análisis de los 32 eventos reales y del inventario final (`final_closet_snapshot`) explica exactamente por qué:

1. **Ausencia de edición en sitio (causa principal de retrabajo):**
   - A los 30 segundos, el participante registró por error una `camisa Negro deporte` y tuvo que eliminarla para corregir.
   - En la Misión 4 (`03:00:56`), registró una `falda Azul escuela`, usó el filtro `escuela`, la eliminó (`03:01:07`) y volvió a capturar desde cero la `sudadera Azul escuela`.
   - Al no existir botón de **Editar**, cualquier equivocación en un campo obliga al usuario a borrar y recapturar toda la prenda.

2. **Brecha en el catálogo de tipos (`vestido` inexistente):**
   - En el inventario final aparece la prenda `"Vestido Rosa Fiesta"` guardada con `tipo: "falda"`. Como el catálogo inicial no contemplaba `vestido` (ni prenda de cuerpo completo), el usuario tuvo que forzar una categoría incorrecta.

3. **Baja legibilidad en el selector de color:**
   - La misma prenda `"Vestido Rosa Fiesta"` terminó registrada con `color: "Café"`. Mostrar solo círculos de color sin etiqueta visible junto a cada opción facilita clics imprecisos.

4. **Error temprano de validación en nombre (`form_validation_error`):**
   - A los 17 segundos de iniciar la prueba ocurrió un intento de envío con el campo nombre vacío (`attemptedName: ""`), evidenciando que falta orientación visual o autocompletado opcional del nombre a partir del tipo y color seleccionados.

---

## 3. Decisiones justificadas para el PTP (Mantener, Modificar, Eliminar)

### Qué MANTENER
- **Modelo de datos `{ id, nombre, tipo, color, ocasion }`**: demostró ser suficiente para clasificar el inventario y producir 48 combinaciones viables sin complejidad innecesaria.
- **Filtros rápidos por ocasión con contadores**: fueron utilizados activamente (5 cambios de filtro) para auditar y localizar prendas específicas en Misión 1 y Misión 4.
- **Estructura visual *mobile-first* y tarjetas de prenda**: permitieron capturar 13 prendas válidas a un ritmo de 30.54 s/prenda.

### Qué MODIFICAR
- **Agregar edición directa de prendas en *Mi Clóset***: permitir modificar `nombre`, `tipo`, `color` u `ocasion` sin borrar la prenda, reduciendo directamente el retrabajo (`21.43% -> <= 15%`).
- **Agrupar `tipo` por categoría e incluir `vestido` (pieza completa)**: evitar clasificaciones forzadas (como guardar un vestido como falda) y ayudar al usuario a distinguir parte de arriba, parte de abajo, cuerpo completo, calzado y accesorios.
- **Mejorar el selector de color con etiqueta legible y chips claros**: mostrar el nombre del color de forma explícita y visible para evitar desajustes como `"Vestido Rosa"` guardado en `"Café"`.
- **Sugerencia automática de nombre / validación preventiva**: deshabilitar o advertir antes del envío vacío y ofrecer un botón rápido para autollenar un nombre sugerido (ej. *"Sudadera Azul"*) cuando el usuario ya eligió tipo y color.
- **Indicador de cobertura del clóset en tiempo real**: mostrar dentro de *Mi Clóset* cuántas combinaciones se pueden generar y si falta alguna categoría básica antes de pasar al Generador.

### Qué ELIMINAR
- **La obligación de borrar y recapturar toda la prenda** como único mecanismo para corregir un error de captura en `tipo`, `color` u `ocasion`.
- **El envío silencioso sin retroalimentación preventiva** cuando falta el nombre de la prenda.

---

## 4. Próxima integración en el PTP común
Estos aprendizajes se implementan en la versión evolucionada **OutfitMatch PTP** (conservando intactos tanto el **IUP original** como el **Snippet experimental** en sus URLs y carpetas originales para revisión).
