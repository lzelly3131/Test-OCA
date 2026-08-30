
# A1 · Corrección de vulnerabilidad en login()
 
## Problema original
La función `login()` recibía usuario y contraseña, y los insertaba directamente dentro del SQL usando concatenación de strings.
 
## Puntos corregidos
 
1. **SQL Injection**
   Se reemplazó la concatenación de variables en el SQL por una sentencia preparada (`prepare` + `execute` con parámetros nombrados).
2. **Contraseña en texto plano**
   La comparación de la contraseña ya no se hace en el `WHERE` del SQL. Se usa `password_verify()` contra el hash almacenado (generado previamente con `password_hash()`).
3. **Fuga de información**
   Se eliminó el `die()` que imprimía la consulta SQL completa al usuario. Ya no se expone la estructura de la base de datos.
4. **Control de flujo**
   La función ya no detiene la ejecución de la app con `die()`. Ahora retorna `false` si las credenciales son inválidas, y es quien llama a `login()` el que decide cómo manejar ese caso.
