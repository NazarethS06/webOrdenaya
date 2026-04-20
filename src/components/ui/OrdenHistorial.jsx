import React from "react";

const OrdenHistorial = ({ orden }) => {

  return (
    <div className="card shadow-sm p-3">

      <h5>Pedido #{orden.id.slice(0,6)}</h5>

      <p><strong>Cliente:</strong> {orden.userEmail}</p>

      <p><strong>Total:</strong> ₡ {orden.total}</p>

      <p className="text-success fw-bold">✔ Entregado</p>

    </div>
  );
};

export default OrdenHistorial;