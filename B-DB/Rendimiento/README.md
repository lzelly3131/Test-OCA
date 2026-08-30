# B3 · Rendimiento en consulta por fecha_pago

## Contexto
Una consulta que filtra pagos por `fecha_pago` se volvió lenta al crecer la tabla a varios millones de filas. Orden de diagnóstico y solución:

## Pasos

1. **Revisar el plan de ejecución**
   Correr `EXPLAIN` (MySQL) o el plan de ejecución (SQL Server) sobre la consulta lenta para ver si está haciendo un table scan completo en vez de usar un índice.

2. **Verificar si hay índice en fecha_pago**
   Confirmar si existe un índice sobre `fecha_pago` (o uno compuesto si también filtra por `cliente_id`, estado, etc.). Sin índice, cada consulta recorre toda la tabla.

3. **Revisar si el WHERE es "sargable"**
   Si el `WHERE` aplica funciones sobre la columna (ej. `WHERE YEAR(fecha_pago) = 2026`), el índice no se usa aunque exista. Hay que comparar rangos directos (`fecha_pago >= '...' AND fecha_pago < '...'`).

4. **Crear o ajustar el índice necesario**
   Si el índice ya existe y sigue lento, crear uno nuevo (o compuesto) alineado a los filtros y al `ORDER BY` reales de la consulta, evitando indexar de más (impacta escrituras).

5. **Considerar particionamiento o archivado histórico**
   Si la tabla sigue creciendo sin límite, evaluar particionar por rango de fecha, o archivar/mover datos históricos a una tabla separada.

6. **Medir de nuevo**
   Volver a correr el plan de ejecución después del cambio para confirmar que ya usa el índice y que el tiempo de respuesta mejoró de forma medible.