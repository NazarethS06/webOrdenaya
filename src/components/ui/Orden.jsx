import React, { useState, useContext } from "react";
import { FirebaseContext } from "../../firebase";

const Orden = ({ orden }) => {

  const { firebaseInstance } = useContext(FirebaseContext);
  const [tiempoEntrega, setTiempoEntrega] = useState("");

  const definirTiempo = async (id) => {
    if (!tiempoEntrega) return;

    try {
      await firebaseInstance.db
        .collection("ordenes")
        .doc(id)
        .update({
          tiempoentrega: Number(tiempoEntrega),
          inicioPreparacion: Date.now(),
          estado: "preparando"
        });

      setTiempoEntrega("");

    } catch (error) {
      console.error("❌ Error al definir tiempo:", error);
    }
  };

  const completarOrden = async (id) => {
    try {
      await firebaseInstance.db
        .collection("ordenes")
        .doc(id)
        .update({
          completado: true,
          estado: "entregado"
        });

    } catch (error) {
      console.error("❌ Error al completar orden:", error);
    }
  };

  return (
    <div className="col-md-12 col-lg-8 mb-4">
      <div className="card shadow border-0 rounded-4 p-4">

        <h5 className="fw-bold text-success mb-3">
          Pedido #{orden.id.slice(0,6)}
        </h5>

        {/* Información Cliente */}
        <div className="mb-3">
          <p className="mb-1">
            <strong>Cliente:</strong> {orden.userEmail || "No disponible"}
          </p>
          <p className="mb-1 text-muted small">
            ID: {orden.userId || "No disponible"}
          </p>
        </div>

        <hr />

        {/* Productos */}
        <div className="mb-3">
          {orden.orden?.map((platillo, index) => (
            <div key={index} className="d-flex justify-content-between">
              <span>
                {platillo.cantidad} x {platillo.nombre}
              </span>
              <span>₡ {platillo.precio}</span>
            </div>
          ))}
        </div>

        <hr />

        {/* Total */}
        <p className="fw-bold text-center fs-5">
          Total: <span className="text-success">₡ {orden.total}</span>
        </p>

        {/* Estado */}
        <div className="text-center mb-3">
          <span className="badge bg-secondary">
            Estado: {orden.estado || "recibido"}
          </span>
        </div>

        {/* Definir tiempo */}
        {orden.tiempoentrega === 0 && (
          <div>
            <label className="form-label fw-bold">
              Tiempo de entrega (min)
            </label>

            <input
              type="number"
              min="1"
              max="60"
              className="form-control text-center"
              placeholder="20"
              value={tiempoEntrega}
              onChange={(e) => setTiempoEntrega(e.target.value)}
            />

            <button
              className="btn btn-dark w-100 mt-3"
              onClick={() => definirTiempo(orden.id)}
            >
              Iniciar preparación
            </button>
          </div>
        )}

        {/* Tiempo ya definido */}
        {orden.tiempoentrega > 0 && !orden.completado && (
          <div className="text-center mt-3">
            <p>
              Tiempo estimado: <strong>{orden.tiempoentrega} min</strong>
            </p>

            <button
              className="btn btn-success w-100"
              onClick={() => completarOrden(orden.id)}
            >
              Marcar como entregado
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Orden;