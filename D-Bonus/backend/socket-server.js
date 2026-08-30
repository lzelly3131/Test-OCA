const { Server } = require('socket.io');
const io = new Server(3000, {
  cors: { origin: '*' },
});

io.on('connection', (socket) => {
  // El cliente debe enviar su clienteId al conectarse
  socket.on('join', (clienteId) => {
    socket.join(`cliente_${clienteId}`);
  });

  socket.on('disconnect', () => {
    // Socket.IO limpia automáticamente las salas al desconectar
  });
});


// Función que se llama desde el resto del backend cuando se registra un pago
// (ej. justo después de registrarPago() del ejercicio A2)
function notificarPago(clienteId, pago) {
  io.to(`cliente_${clienteId}`).emit('pago:registrado', pago);
}

module.exports = { io, notificarPago };