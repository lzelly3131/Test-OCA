# A2 · Registrar un pago con transacción

## Objetivo
Implementar `registrarPago()` usando PDO: insertar un pago en la tabla `pagos`, validar el monto, y devolver el ID generado. Si algo falla, revertir la transacción.

## Puntos resueltos

1. **Validación de negocio**
   Se valida `monto > 0` antes de abrir la transacción (evita trabajo innecesario en BD si el dato ya es inválido).

2. **Transacción atómica**
   `beginTransaction()` envuelve el `insert`. Si algo falla entre el `prepare/execute` y el `commit`, no queda un registro a medias.

3. **Sentencia preparada**
   El `INSERT` usa parámetros nombrados (`:cliente_id`, `:monto`, etc.), sin concatenar valores.

4. **Manejo de errores con try/catch**
   Cualquier excepción dentro de la transacción dispara `rollBack()` y se relanza el error, dejando que el código que llama a `registrarPago()` decida cómo manejarlo (loguear, mostrar mensaje, etc.).

5. **Tipado explícito**
   La función declara `: int` como tipo de retorno. Obliga a devolver siempre un ID numérico o lanzar una excepción — nunca un valor ambiguo tipo `false`/`null`.
