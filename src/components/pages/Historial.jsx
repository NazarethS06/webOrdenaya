import React, { useEffect, useState, useContext } from "react";
import { FirebaseContext } from "../../firebase";
import OrdenHistorial from "../ui/OrdenHistorial";

const Historial = () => {

  const { firebaseInstance } = useContext(FirebaseContext);
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {

    const db = firebaseInstance.db;

    const unsubscribe = db
      .collection("ordenes")
      .where("completado", "==", true)
      .onSnapshot(snapshot => {

        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        setOrdenes(data);
      });

    return () => unsubscribe();

  }, [firebaseInstance.db]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Historial de Órdenes</h2>

      <div className="row">
        {ordenes.length > 0 ? (
          ordenes.map(orden => (
            <div key={orden.id} className="col-md-4 mb-3">
              <OrdenHistorial orden={orden} />
            </div>
          ))
        ) : (
          <div className="alert alert-info">
            No hay órdenes completadas.
          </div>
        )}
      </div>
    </div>
  );
};

export default Historial;