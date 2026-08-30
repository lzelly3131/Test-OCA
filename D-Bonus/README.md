# D1 · Notificación por sala (Bonus)

## Objetivo
Escribir el código mínimo de un servidor Socket.IO donde cada cliente se una a una sala identificada por su `clienteId`, y un evento `pago:registrado` solo se envíe a los sockets de esa sala.

## Puntos resueltos

1. **Sala por cliente**
   Al conectarse, el cliente emite un evento `join` con su `clienteId`. El servidor lo escucha y mete ese socket en su propia sala con `socket.join(\`cliente_${clienteId}\`)`.

2. **Emisión dirigida, no global**
   En vez de `io.emit(...)` (que enviaría el evento a **todos** los sockets conectados), se usa `io.to(sala).emit('pago:registrado', pago)`, que solo llega a los sockets dentro de esa sala específica.

3. **Desacoplado del resto del backend**
   `notificarPago(clienteId, pago)` se exporta como función independiente, para que se pueda llamar desde cualquier parte del sistema (por ejemplo, justo después de `registrarPago()` del ejercicio A2) sin acoplar esa lógica a los sockets.

## Resultado
`socket-server.js` mantiene una sala aislada por cada `clienteId`, y solo los sockets de esa sala reciben la notificación cuando se registra un pago para ese cliente — evitando notificar a clientes que no corresponden.