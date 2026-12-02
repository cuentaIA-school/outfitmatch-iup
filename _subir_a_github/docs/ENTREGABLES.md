# Guía de Entregables — OutfitMatch (IUP → Snippet → PTP)

Usa este resumen para llenar tus formularios de **Registro Previo** y **Entrega Final** sin tener que buscar nada.

---

## A. Registro Previo (Antes de pruebas)

- **URL del IUP:** *(Pega aquí la URL de tu primer despliegue `outfitmatch` en Vercel)*
- **Repositorio de GitHub:** `https://github.com/cuentaIA-school/outfitmatch-iup`
- **Documento individual de diseño experimental:** [`docs/diseno-experimental-mi-closet.md`](diseno-experimental-mi-closet.md)

---

## B. Entrega Final

### 1. URL del Snippet individual y acceso a sus reportes
- **URL del Snippet:** `https://outfitmatch-snippet-closet.vercel.app`
- **Acceso a reportes:** En la pantalla principal haz clic en **"Consultar Reporte Comparativo en vivo (Supabase)"** (o botón **Comparativo** arriba a la derecha) y luego en **"Ver detalle"** sobre cualquier sesión.

### 2. Evidencia de la prueba con el compañero (Datos reales en Supabase)
- **Sesión registrada:** `P1-COMP-3403` (rol `companero`, versión `v1.0-snippet-closet`)
- **Estado:** `completed` (4/4 misiones completadas)
- **Duración:** `397 segundos` (6 min 37 s) *(nota: menor a 10 min recomendados)*
- **Efectividad:** `100%`
- **Precisión de clasificación:** `100%` (6/6 ítems objetivo exactos)
- **Eficiencia:** `30.54 s/prenda` (`13` prendas nuevas válidas, `1.96 prendas/min`)
- **Tasa de error y retrabajo:** `21.43%` (`1` error de validación por nombre vacío + `5` eliminaciones totales, `2` de ellas por error de captura)
- **Calidad del inventario:** `48` combinaciones viables generables
- **Eventos totales registrados en Supabase:** `32` eventos reales (`session_start` → `session_completed`)

*(Acompaña estos datos con una captura de pantalla de `https://outfitmatch-snippet-closet.vercel.app` → **Comparativo → Ver detalle** de `P1-COMP-3403`).*

### 3. Conclusiones individuales
Documento completo en [`docs/conclusiones-individuales-mi-closet.md`](conclusiones-individuales-mi-closet.md):
- **Qué se mantiene:** Modelo `{ id, nombre, tipo, color, ocasion }`, filtros rápidos por ocasión con contador y tarjetas *mobile-first*.
- **Qué se modifica:** Edición directa de prendas (para eliminar el retrabajo de borrar/recapturar que elevó la tasa de error a `21.43%`), catálogo de tipos agrupado con inclusión de `vestido`, selector de color con etiquetas visibles, sugerencia rápida de nombre e indicador de salud del clóset.
- **Qué se elimina:** La necesidad de eliminar y volver a capturar una prenda para corregir un error de campo, y el envío sin orientación previa cuando falta el nombre.

### 4. URL del PTP común (`OutfitMatch PTP v2.0`)
- **Carpeta compilada lista para subir a Vercel:** `c:\Users\salas\Downloads\IUP\ptp-outfitmatch\dist`
- **URL del PTP común:** *(Pega aquí la URL que te dé Vercel al desplegar `ptp-outfitmatch\dist` como `outfitmatch-ptp`)*
