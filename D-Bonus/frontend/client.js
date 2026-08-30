// Funcion para que el cliente se una a su sala correspondiente

const socket = io('http://localhost:3000');
socket.emit('join', clienteId); // se une a su sala al conectarse

socket.on('pago:registrado', (pago) => {
  console.log('Nuevo pago:', pago);
});