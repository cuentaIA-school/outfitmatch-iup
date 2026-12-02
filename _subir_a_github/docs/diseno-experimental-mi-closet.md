# Documento de Diseño Experimental — IUP Snippet: **Mi Clóset** (OutfitMatch)

> **Proyecto IUP:** OutfitMatch (Aplicación web para armar outfits con ropa existente)  
> **Fragmento aislado (IUP Snippet):** Sección **Mi Clóset** (Registro, clasificación y gestión de prendas)  
> **Enfoque de validación:** *Product Performance* (Efectividad, Eficiencia, Productividad y Calidad del resultado)  
> **Versión evaluada:** `v1.0-snippet-closet`

---

## 1. Propósito del experimento y fragmento seleccionado

En **OutfitMatch**, todo el sistema depende de que el usuario pueda construir un inventario digital utilizable dentro de **Mi Clóset** bajo el modelo de datos `{ id, nombre, tipo, color, ocasion }`. Si el usuario registra prendas de forma incompleta, lenta o con categorías equivocadas (por ejemplo, sin cubrir parte de arriba, parte de abajo y calzado), el resto del producto falla o queda bloqueado.

Este experimento aísla únicamente el fragmento **Mi Clóset** en una versión autónoma desplegada en Vercel, con el fin de generar **evidencia real** de su desempeño operativo (*Product Performance*) cuando usuarios reales realizan tareas concretas sin ayuda.

> **Alcance metodológico:** Este experimento **no** busca medir si la app "gusta", intención de compra, aceptación ni satisfacción subjetiva como resultado principal, sino la **capacidad real del fragmento para producir un inventario válido, completo y sin errores**.

---

## 2. Pregunta de investigación e Hipótesis

### Pregunta de investigación
¿Qué tan efectivo, eficiente y preciso es el módulo **Mi Clóset** de *OutfitMatch* para que un usuario joven o evaluador registre de forma autónoma un guardarropa funcional y correctamente clasificado en una sesión de trabajo de al menos 10 minutos?

### Hipótesis principal
Si un usuario utiliza el fragmento aislado **Mi Clóset** siguiendo únicamente las instrucciones en pantalla (sin asistencia del desarrollador), entonces logrará construir un guardarropa mínimo funcional y libre de bloqueos (cubriendo todas las categorías requeridas y ocasiones asignadas) con una **efectividad >= 85%** en la clasificación correcta de prendas y una **tasa de error/retrabajo <= 15%** por prenda registrada.

---

## 3. Variables del experimento

### Variable Independiente (VI)
- **Interfaz y flujo del módulo Mi Clóset (`v1.0-snippet-closet`)**: formulario de registro (`nombre`, `tipo`, `color`, `ocasion`), catálogo de 14 tipos de prenda, filtros por ocasión y lista editable con eliminación.

### Variables Dependientes (VD) — Métricas de *Product Performance*
Todas las métricas se capturan automáticamente en **Supabase** por `session_id`:

| Dimensión | Métrica | Definición operacional | Fórmula / Unidad |
| :--- | :--- | :--- | :--- |
| **Efectividad** | Tasa de completitud de tareas | Porcentaje de tareas asignadas completadas con éxito respecto al total esperado. | `(Tareas completadas / Total tareas) * 100` (%) |
| **Efectividad / Calidad** | Precisión de clasificación | Porcentaje de prendas finales cuya categoría (`tipo`), `color` y `ocasion` coinciden exactamente con el caso solicitado. | `(Prendas exactas / Prendas requeridas) * 100` (%) |
| **Eficiencia** | Tiempo promedio por prenda | Tiempo transcurrido desde que el participante inicia el registro hasta completar la lista de prendas. | `Segundos totales / Prendas válidas` (s/prenda) |
| **Productividad** | Prendas válidas por minuto | Ritmo neto de captura útil durante la fase de registro y limpieza. | `Prendas válidas / Minutos activos` |
| **Calidad / Fricción** | Tasa de error y retrabajo | Intentos fallidos de envío (campos vacíos/inválidos) + prendas eliminadas por error de captura. | Conteo absoluto y `% sobre total de envíos` |
| **Calidad del resultado** | Cobertura funcional del clóset | ¿El clóset final permite generar al menos 3 combinaciones completas (`arriba + abajo + calzado`) en distintas ocasiones? | `Sí / No` y número de combinaciones viables |

### Variables de Control
- Misma versión exacta de código desplegada para todos los participantes (`v1.0-snippet-closet`).
- Mismo conjunto de instrucciones y tareas autónomas integradas en la interfaz.
- Prohibición de asistencia verbal o técnica durante la prueba y prohibición de revelar el resultado esperado antes de concluir.
- Distinción automática entre participantes mediante identificador de sesión (`participante_rol`: Compañero / Profesor / Externo) sin recopilar datos personales innecesarios.

---

## 4. Diseño experimental y Participantes

- **Tipo de diseño:** Estudio observacional intraproducto con captura automática de telemetría en tiempo real (Supabase) y reporte comparativo entre participantes.
- **Participantes:**
  1. **Participante 1 (Compañero de equipo):** Ejecuta la prueba completa durante al menos **10 minutos** en modalidad autónoma.
  2. **Participante 2 (Profesor evaluador):** Ejecuta posteriormente la **misma versión experimental** en la misma URL, sin modificaciones de código ni asistencia, y contrasta sus resultados en el reporte comparativo.
- **Privacidad y ética:** Al iniciar la sesión, la aplicación muestra un aviso explícito informando que se registrarán métricas de uso (tiempos, acciones, errores y prendas capturadas en la sesión) exclusivamente con fines académicos, sin solicitar nombre real, correo ni datos sensibles.

---

## 5. Tareas de validación autónoma (Protocolo de 10+ minutos)

El snippet guiará al participante paso a paso con un listado interactivo de **4 misiones**:

1. **Misión 1 — Diagnóstico y limpieza inicial (Control de errores):**
   - Revisar el clóset precargado, filtrar por ocasión **Deporte** y eliminar las prendas marcadas como ejemplo no deseadas según las indicaciones en pantalla.
   - *Qué mide:* Comprensión de filtros y tasa de eliminación precisa.
2. **Misión 2 — Construcción de cápsula para la Escuela (Captura guiada):**
   - Registrar **5 prendas específicas** (ej. sudadera, jeans/pantalón, tenis, playera y mochila/accesorio) respetando nombre descriptivo, tipo exacto, color y ocasión `escuela`.
   - *Qué mide:* Velocidad de captura, errores de formulario y precisión de clasificación.
3. **Misión 3 — Expansión multi-ocasión (Productividad y cobertura):**
   - Registrar **6 prendas adicionales** distribuidas entre las ocasiones `casual`, `fiesta` y `deporte`, asegurando al menos 2 partes de arriba, 2 de abajo, 1 calzado y 1 accesorio.
   - *Qué mide:* Productividad (prendas/minuto) y capacidad de cubrir categorías sin omitir ninguna pieza clave.
4. **Misión 4 — Auditoría y verificación de consistencia:**
   - Localizar un error sembrado o prenda duplicada/mal etiquetada usando los filtros por ocasión, corregirla (eliminando y volviendo a registrar correctamente) y verificar que el clóset cumpla el mínimo para armar looks en las 4 ocasiones.
   - *Qué mide:* Capacidad de corrección (retrabajo) y calidad final del inventario.

---

## 6. Instrumentación en Supabase y Reportes Automáticos

- **Captura automática:** Cada evento (`session_start`, `task_started`, `garment_added`, `form_validation_error`, `garment_deleted`, `filter_changed`, `task_completed`, `session_completed`) se almacena en Supabase ligado a `session_id` y `app_version`.
- **Reporte Individual (al concluir la sesión):** Muestra tiempo total, tareas completadas, prendas por minuto, errores de validación, precisión frente a lo esperado y cobertura funcional del clóset generado.
- **Reporte Comparativo (en vivo desde Supabase):** Tabla y gráficas que comparan automáticamente las métricas de cada participante (Compañero vs. Profesor vs. Promedio general), calculadas al 100% desde registros reales de Supabase.

---

## 7. Criterios de éxito y Reglas de decisión hacia el PTP

Al finalizar la recolección de evidencia real, se aplicarán los siguientes criterios para evolucionar hacia el **PTP (Partially Tested Product)**:

| Resultado observado | Decisión para el PTP |
| :--- | :--- |
| Efectividad >= 85%, error <= 15% y tiempo <= 45 s/prenda | **Mantener** la estructura actual del formulario y modelo `{ id, nombre, tipo, color, ocasion }`. |
| Errores frecuentes al elegir `tipo` (ej. confundir categorías arriba/abajo/calzado) | **Modificar** el selector de tipo agrupándolo visualmente por categoría (Arriba, Abajo, Calzado, Accesorio). |
| Alta tasa de abandono o lentitud al filtrar/buscar prendas | **Modificar** agregando búsqueda rápida o filtros combinados por categoría y ocasión. |
| Campos o botones que generen fricción innecesaria o confusión sin aportar valor | **Eliminar** o simplificar el elemento en la versión integrada del PTP. |

---

## 8. Evidencia y Entregables asociados

- **Registro previo:** URL del IUP desplegado + Repositorio de GitHub + Este documento de diseño experimental.
- **Entrega final:** URL independiente del snippet **Mi Clóset** + acceso al reporte individual y comparativo en vivo + evidencia de la sesión de >= 10 min del compañero + conclusiones individuales + URL del PTP común integrado.
