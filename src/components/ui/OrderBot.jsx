import React, { useState } from "react";
import "./OrderBot.css";


const OrderBot = () => {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([
    {
      role: "bot",
      content: "Hola 👋 Soy OrderBot. ¿En qué puedo ayudarte?",
    },
  ]);


  const enviarMensaje = async () => {
    if (!mensaje.trim()) return;


    const nuevoMensaje = {
      role: "user",
      content: mensaje,
    };


    setMensajes([...mensajes, nuevoMensaje]);
    setMensaje("");


    try {
      const res = await fetch("http://localhost:3001/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: mensaje,
        }),
      });


      const data = await res.json();


      setMensajes((prev) => [
        ...prev,
        {
          role: "bot",
          content: data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);


      setMensajes((prev) => [
        ...prev,
        {
          role: "bot",
          content: "Error conectando con OrderBot",
        },
      ]);
    }
  };


  return (
    <>
      {/* BOTÓN FLOTANTE */}
      <div
        className="orderbot-boton"
        onClick={() => setAbierto(!abierto)}
      >
        💬
      </div>


      {/* CHAT */}
      {abierto && (
        <div className="orderbot-chat">


          <div className="orderbot-header">
            OrderBot 🤖
          </div>


          <div className="orderbot-mensajes">
            {mensajes.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.role === "user"
                    ? "mensaje-user"
                    : "mensaje-bot"
                }
              >
                {msg.content}
              </div>
            ))}
          </div>


          <div className="orderbot-input">
            <input
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Escribe tu mensaje..."
              onKeyDown={(e) =>
                e.key === "Enter" && enviarMensaje()
              }
            />


            <button onClick={enviarMensaje}>
              Enviar
            </button>
          </div>


        </div>
      )}
    </>
  );
};


export default OrderBot;