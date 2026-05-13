const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

let usuarios = [];

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("Usuario conectado:", socket.id);
  usuarios.push({ id: socket.id, nombre: null });

  socket.on("nombre", (data) => {
    const usuario = usuarios.find((user) => user.id === socket.id);
    if (usuario) {
      usuario.nombre = data.nombre;
    }
    io.emit("notificacion", { texto: `${data.nombre} se unió al chat` });
    io.emit("usuarios", usuarios.length);
    socket.emit('usuarios', usuarios.length)
    console.log("Usuarios conectados:", usuarios.length);
  });


  socket.on("disconnect", () => {
    const usuario = usuarios.find((u) => u.id === socket.id);
    if (usuario) {
      usuarios = usuarios.filter((u) => u.id !== socket.id);
      io.emit("notificacion", { texto: `${usuario.nombre} salió del chat` });
    }
    io.emit("usuarios", usuarios.length);
    socket.emit('usuarios', usuarios.length)
  });

  socket.on("mensaje", (data) => {
    io.emit("mensaje", data);
  });
});

server.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});
