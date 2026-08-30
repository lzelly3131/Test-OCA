# C3 · Interceptores de Axios con JWT

## Objetivo
Escribir interceptores de Axios que:
1. Agreguen el token JWT guardado en `localStorage` a cada petición.
2. Ante una respuesta `401`, limpien la sesión y redirijan a `/login`.

## Puntos resueltos

1. **JWT automático en cada petición**
   El interceptor de `request` lee el token de `localStorage` y lo inyecta en el header `Authorization: Bearer <token>` antes de enviar la petición, sin repetir esa lógica en cada llamada.

2. **Manejo de 401**
   El interceptor de `response` detecta `error.response?.status === 401` (token inválido o expirado), limpia el token guardado y redirige a `/login` para forzar re-autenticación.

3. **Dos callbacks en interceptors.response.use**
   El primero (`(response) => response`) deja pasar respuestas exitosas sin modificarlas. El segundo (`(error) => {...}`) solo actúa cuando hay error, y termina con `return Promise.reject(error)` para no romper el manejo de errores en el resto de la app.

4. **Instancia dedicada (axios.create)**
   Se usa una instancia propia de axios en vez de la global, para que estos interceptores no afecten otras llamadas del proyecto que no los necesiten.

## Resultado
`api.js` exporta una instancia de axios que autentica cada petición automáticamente y reacciona de forma centralizada cuando la sesión expira.