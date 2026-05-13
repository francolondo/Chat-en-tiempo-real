function InputMensaje({ texto, setTexto, enviarMensaje }) {
  return (
    <div className="flex items-center gap-3 p-3 border-t bg-white">
      
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe un mensaje..."
        className="
          flex-1 
          px-4 py-2 
          rounded-full 
          bg-gray-100 
          border border-gray-200
          text-sm
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500 
          focus:bg-white
          transition
        "
      />

      <button
        onClick={enviarMensaje}
        disabled={!texto.trim()}
        className="
          px-5 py-2 
          rounded-full 
          bg-blue-600 
          text-white 
          text-sm font-medium
          shadow-sm
          hover:bg-blue-700 
          active:scale-95
          disabled:opacity-50 
          disabled:cursor-not-allowed
          transition
        "
      >
        Enviar
      </button>

    </div>
  );
}

export default InputMensaje;