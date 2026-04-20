import React, { useEffect, useState, useContext } from "react";
import { FirebaseContext } from "../../firebase";
import Orden from "../ui/Orden";


const Ordenes = () => {


  // State para las órdenes
  const [ordenes, guardarOrdenes] = useState([]);


  // Firebase context (IGUAL que en Menu.jsx)
  const { firebaseInstance } = useContext(FirebaseContext);


  useEffect(() => {
    const obtenerOrdenes = () => {
      const unsuscribe = firebaseInstance.db
        .collection("ordenes")
        .where("completado", "==", false)
        .onSnapshot(manejarSnapshot);


      return unsuscribe;
    };


    const unsuscribe = obtenerOrdenes();


    return () => unsuscribe();
  }, [firebaseInstance.db]);


  // Manejar snapshot en tiempo real
  const manejarSnapshot = (snapshot) => {
    const ordenesData = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));


    guardarOrdenes(ordenesData);
  };


  return (
    <div className="container-fluid px-4 mt-4">
      <h1 className="display-5 fw-bold mb-4" style={{ color: "#166534" }}>
        Órdenes Pendientes
      </h1>


      <hr />


      <div className="row">
        {ordenes.length > 0 ? (
          ordenes.map((orden) => (
            <div key={orden.id} className="col-md-4 mb-3">
              <Orden orden={orden} />
            </div>
          ))
        ) : (
          <div className="alert alert-info text-center w-100 mt-3">
            No hay órdenes pendientes.
          </div>
        )}
      </div>
    </div>
  );
};


export default Ordenes;
