# A3 · Corrección de bugs de negocio en diasMora()

## Función original

```php
function diasMora($fechaVencimiento, $fechaPago) {
    $dias = (strtotime($fechaPago) - strtotime($fechaVencimiento)) / 86400;
    return $dias;
}
```

## Bugs encontrados

1. **Mora negativa cuando se paga a tiempo o antes de vencer**
   Si `$fechaPago` es anterior o igual a `$fechaVencimiento`, el resultado es negativo o cero. Un pago a tiempo debe reportar **0 días de mora**, no un número negativo.

2. **Retorno como float en vez de un número entero de días**
   La división por `86400` puede devolver decimales. Los días de mora deben ser un valor entero.

3. **Sin validación de fechas inválidas**
   Si `strtotime()` recibe una fecha mal formada, devuelve `false`. La función original lo dejaría pasar y generaría un cálculo incorrecto en silencio.

## Corrección aplicada

- Se valida que ambas fechas sean parseables; si no, se lanza `InvalidArgumentException`.
- Si la diferencia es `<= 0`, se retorna `0` (sin mora).
- El resultado se redondea y se castea a `int`.
- Tipado explícito en parámetros y retorno (`string`, `string`, `: int`) para dejar el contrato claro.
