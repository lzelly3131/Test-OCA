-- Query a traducir escrita en SQL
SELECT `id`, `nombre` FROM `clientes`
ORDER BY `nombre`
LIMIT 20 OFFSET 40;


-- Query traducida a T-SQL
SELECT id, nombre
FROM clientes
ORDER BY nombre
OFFSET 40 ROWS
FETCH NEXT 20 ROWS ONLY;