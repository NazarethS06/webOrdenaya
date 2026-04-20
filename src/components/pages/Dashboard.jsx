import React, { useEffect, useState, useContext } from "react";
import { FirebaseContext } from "../../firebase";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement
} from "chart.js";

Chart.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement
);

const Dashboard = () => {

  const { firebaseInstance } = useContext(FirebaseContext);

  const [ventasPorDia, setVentasPorDia] = useState({});
  const [ventasAcumuladas, setVentasAcumuladas] = useState([]);
  const [labelsDias, setLabelsDias] = useState([]);
  const [pendientes, setPendientes] = useState(0);
  const [completadas, setCompletadas] = useState(0);
  const [topProductos, setTopProductos] = useState([]);

  useEffect(() => {

    const unsubscribe = firebaseInstance.db
      .collection("ordenes")
      .onSnapshot(snapshot => {

        let ventas = {};
        let acumulado = [];
        let productos = {};
        let total = 0;
        let pendientesCount = 0;
        let completadasCount = 0;

        snapshot.docs.forEach(doc => {
          const data = doc.data();

          if (data.completado) {

            completadasCount++;
            total += data.total || 0;

            const fecha = new Date(data.creado);
            const dia = fecha.toLocaleDateString();

            ventas[dia] = (ventas[dia] || 0) + (data.total || 0);

            // productos
            data.orden?.forEach(item => {
              productos[item.nombre] = (productos[item.nombre] || 0) + item.cantidad;
            });

          } else {
            pendientesCount++;
          }
        });

        // Ventas acumuladas
        let suma = 0;
        Object.keys(ventas).forEach(dia => {
          suma += ventas[dia];
          acumulado.push(suma);
        });

        // Top 5 productos
        const top = Object.entries(productos)
          .sort((a,b) => b[1] - a[1])
          .slice(0,5);

        setVentasPorDia(ventas);
        setVentasAcumuladas(acumulado);
        setLabelsDias(Object.keys(ventas));
        setPendientes(pendientesCount);
        setCompletadas(completadasCount);
        setTopProductos(top);

      });

    return () => unsubscribe();

  }, [firebaseInstance.db]);

  const barData = {
    labels: labelsDias,
    datasets: [{
      label: "Ventas por día",
      data: Object.values(ventasPorDia),
      backgroundColor: "#22C55E",
      borderRadius: 6
    }]
  };

  const lineData = {
    labels: labelsDias,
    datasets: [{
      label: "Ventas acumuladas",
      data: ventasAcumuladas,
      borderColor: "#2563EB",
      backgroundColor: "#2563EB",
      tension: 0.4
    }]
  };

  const doughnutData = {
    labels: ["Completadas", "Pendientes"],
    datasets: [{
      data: [completadas, pendientes],
      backgroundColor: ["#22C55E", "#F59E0B"]
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true } }
  };

  return (
    <div className="container-fluid mt-4">

      <h1 className="display-6 fw-bold mb-4" style={{ color: "#166534" }}>
        Dashboard Ejecutivo
      </h1>

      {/* MÉTRICAS */}
      <div className="row mb-4">

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Órdenes Pendientes</h6>
            <h3 className="text-warning fw-bold">{pendientes}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Órdenes Completadas</h6>
            <h3 className="text-success fw-bold">{completadas}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Días con ventas</h6>
            <h3 className="text-primary fw-bold">{labelsDias.length}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3 text-center">
            <h6>Top Producto</h6>
            <h6 className="fw-bold">
              {topProductos[0]?.[0] || "-"}
            </h6>
          </div>
        </div>

      </div>

      {/* GRÁFICAS */}
      <div className="row">

        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-4">
            <h6>Ventas por Día</h6>
            <div style={{ height: "250px" }}>
              <Bar data={barData} options={options} />
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-4">
            <h6>Ventas Acumuladas</h6>
            <div style={{ height: "250px" }}>
              <Line data={lineData} options={options} />
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-4">
            <h6>Estado de Órdenes</h6>
            <div style={{ height: "250px" }}>
              <Doughnut data={doughnutData} options={options} />
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow-sm p-4">
            <h6>Top 5 Productos Más Vendidos</h6>
            <ul className="list-group">
              {topProductos.map((item, index) => (
                <li key={index} className="list-group-item d-flex justify-content-between">
                  <span>{item[0]}</span>
                  <strong>{item[1]}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;