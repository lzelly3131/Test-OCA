# Test-OCA · Reto Técnico

Repositorio con la solución del reto técnico solicitado por **OCA Guatemala** como parte del proceso de selección para la plaza de **Programador Web**.

## Contenido del reto

El reto consta de 9 ejercicios distribuidos en 4 secciones (100 pts):

| Sección | Tema | Puntaje |
|---|---|---|
| [A-PHP](./A-PHP) | Backend PHP: seguridad, transacciones con PDO, lógica de negocio | 35 pts |
| [B-SQL](./B-SQL) | Bases de datos: consultas T-SQL, traducción entre motores, rendimiento | 25 pts |
| [C-Frontend](./C-Frontend) | Frontend: React hooks, Redux Toolkit, interceptores de Axios | 30 pts |
| [D-Bonus](./D-Bonus) | Node.js / Socket.IO: comunicación en tiempo real | 10 pts |

## Resumen de lo trabajado

- **A-PHP**: corrección de una vulnerabilidad de SQL Injection y manejo inseguro de contraseñas en una función de login; implementación de un registro de pagos con transacción atómica (PDO); corrección de bugs de negocio en el cálculo de días de mora.
- **B-SQL**: consulta T-SQL para obtener los clientes con más pagos en los últimos 90 días; traducción de una consulta paginada de MySQL a T-SQL; análisis de rendimiento para una consulta que se vuelve lenta al crecer la tabla.
- **C-React**: corrección de un componente que no se refrescaba por una dependencia faltante en `useEffect`; slice de Redux Toolkit con manejo de estados de carga; interceptores de Axios para autenticación JWT y manejo de sesión expirada.
- **D-Bonus**: servidor Socket.IO con salas por cliente, para notificar eventos en tiempo real solo al cliente correspondiente.

## Estructura del proyecto

Cada ejercicio vive en su propio subdirectorio dentro de su sección correspondiente, y cuenta con su propio `README.md` explicando el problema original y los puntos corregidos. El historial de commits refleja cada corrección de forma individual y comentada.