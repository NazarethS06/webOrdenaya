import React from "react";

const MetricCard = ({ titulo, valor }) => {
  return (
    <div className="card shadow-sm p-4 text-center">
      <h5>{titulo}</h5>
      <h2 className="fw-bold text-success">{valor}</h2>
    </div>
  );
};

export default MetricCard;