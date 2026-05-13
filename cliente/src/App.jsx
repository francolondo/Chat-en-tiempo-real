import { useState, useEffect } from "react";
import socket from "./socket";
import Mensaje from "./components/Mensaje";
import InputMensaje from "./components/InputChat";

function App() {
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");
  const [inputNombre, setInputNombre] = useState("");
  const [nombre, setNombre] = useState(" ");
  const [cantidad, setCantidad] = useState(0);
  useEffect(() => {
    socket.on("mensaje", (data) => {
      setMensajes((prev) => [...prev, data]);
    });

    socket.on("notificacion", (data) => {
      setMensajes((prev) => [
        ...prev,
        { id: Date.now(), texto: data.texto, usuario: "sistema" },
      ]);
    });

    socket.on("usuarios", (cantidad) => {
      setCantidad(cantidad);
    });

    return () => {
      socket.off("connect");
      socket.off("mensaje");
      socket.off("mensaje");
      socket.off("notificacion");
      socket.off("usuarios");
    };
  }, []);

  const enviarMensaje = () => {
    if (texto.trim() === "") return;
    socket.emit("mensaje", {
      id: Date.now(),
      texto,
      usuario: nombre || "Anónimo",
    });
    setTexto("");
  };

  const enviarNombre = () => {
    setNombre(inputNombre.trim());
    socket.emit("nombre", { id: Date.now(), nombre: inputNombre.trim() });
  };

  if (nombre.trim() === "") {
    return (
      <div className="flex items-center justify-center h-screen">
        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={inputNombre}
          onChange={(e) => setInputNombre(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600"
          onClick={enviarNombre}
        >
          Entrar
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <div className="bg-gray-800 text-white p-4">
        <h1>Chat Prueba de que sirve</h1>
        <span>{cantidad} usuarios conectados</span>
      </div>
      <div className="p-4 border-t">
        {mensajes.map((mensaje) => (
          <Mensaje
            key={mensaje.id}
            mensaje={mensaje}
            socketId={socket.id}
            nombre={nombre}
          />
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <InputMensaje
          texto={texto}
          setTexto={setTexto}
          enviarMensaje={enviarMensaje}
        />
      </div>
    </div>
  );
}

export default App;
