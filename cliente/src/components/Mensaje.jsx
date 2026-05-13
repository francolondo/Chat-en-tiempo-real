function Mensaje({ mensaje, socketId, nombre }) {
  const esMio = socketId === mensaje.usuario;

  return (
    <div className={`flex mb-3 ${esMio ? "justify-end" : "justify-start"}`}>
      <div className={`flex flex-col max-w-xs md:max-w-md ${esMio ? "items-end" : "items-start"}`}>
        
        <span className="text-xs text-gray-400 mb-1 px-1">
          {nombre}
        </span>

        <div
          className={`
            px-4 py-2 rounded-2xl shadow-sm break-words
            ${esMio 
              ? "bg-blue-600 text-white rounded-br-sm" 
              : "bg-gray-200 text-gray-800 rounded-bl-sm"}
          `}
        >
          {mensaje.texto}
        </div>

      </div>
    </div>
  );
}

export default Mensaje;