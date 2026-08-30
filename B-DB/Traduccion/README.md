# B2 · Traducción entre motores (MySQL → T-SQL)

## Consulta original (MySQL)

```sql
SELECT `id`, `nombre` FROM `clientes`
ORDER BY `nombre`
LIMIT 20 OFFSET 40;
```

## Consulta traducida (T-SQL / SQL Server)

```sql
SELECT id, nombre
FROM clientes
ORDER BY nombre
OFFSET 40 ROWS
FETCH NEXT 20 ROWS ONLY;
```

## Puntos corregidos

1. **Paginación**
   T-SQL no soporta `LIMIT`/`OFFSET`. Se usa `OFFSET n ROWS FETCH NEXT m ROWS ONLY`, que requiere `ORDER BY` obligatorio.

2. **Equivalencia exacta**
   `LIMIT 20 OFFSET 40` en MySQL = saltar 40 registros y traer los siguientes 20 (página 3 de 20 registros). En T-SQL eso es `OFFSET 40 ROWS` + `FETCH NEXT 20 ROWS ONLY`.

3. **Identificadores**
   Se quitaron los backticks (`` ` ``), propios de MySQL. En SQL Server los identificadores no necesitan delimitador salvo que haya espacios o palabras reservadas (en ese caso se usan corchetes `[ ]`).