import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FirebaseContext } from '../../firebase';
import Platillo from '../ui/Platillo';

const Menu = () => {

  const [platillos, guadarPlatillos] = useState([]);
  const [vista, guardarVista] = useState('lista');

  const { firebaseInstance } = useContext(FirebaseContext);

  useEffect(() => {

    const unsuscribe = firebaseInstance.db
      .collection('productos')
      .onSnapshot(snapshot => {

        const productos = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        guadarPlatillos(productos);
      });

    return () => unsuscribe();

  }, [firebaseInstance.db]);

  const eliminarPlatillo = async (id) => {
    const confirmar = window.confirm("¿Deseas eliminar este producto?");
    if (!confirmar) return;

    try {
      await firebaseInstance.db.collection("productos").doc(id).delete();
    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 CATEGORÍAS OFICIALES ORDENADAS
  const categorias = [
    { id: "desayuno", nombre: "Desayunos" },
    { id: "comida", nombre: "Comidas" },
    { id: "cena", nombre: "Cenas" },
    { id: "bebida", nombre: "Bebidas" },
    { id: "postre", nombre: "Postres" },
    { id: "ensalada", nombre: "Ensaladas" }
  ];

  return (
    <div className="container-fluid px-4 mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="display-5 fw-bold" style={{ color: '#166534' }}>
          Nuestro Menú
        </h1>

        <div className="d-flex gap-3">

          <div className="btn-group shadow-sm">
            <button 
              className={`btn ${vista === 'lista' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => guardarVista('lista')}
            >
              <i className="bi bi-list-ul"></i>
            </button>

            <button 
              className={`btn ${vista === 'cuadricula' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => guardarVista('cuadricula')}
            >
              <i className="bi bi-grid-3x3-gap-fill"></i>
            </button>
          </div>

          <Link 
            to="/nuevo-platillo" 
            className="btn btn-success fw-bold text-white shadow-sm"
          >
            <i className="bi bi-plus-circle me-2"></i> AGREGAR
          </Link>

        </div>
      </div>

      <hr className="mb-4" />

      {/* 🔥 RECORRER CATEGORÍAS EN ORDEN */}
      {categorias.map(cat => {

        const productosCategoria = platillos.filter(
          platillo => platillo.categoria === cat.id
        );

        if (productosCategoria.length === 0) return null;

        return (
          <div key={cat.id} className="mb-5">

            <h3 
              className="fw-bold mb-3"
              style={{ color: "#166534" }}
            >
              {cat.nombre}
            </h3>

            <div className="row">
              {productosCategoria.map(platillo => (
                <Platillo
                  key={platillo.id}
                  platillo={platillo}
                  vista={vista}
                  eliminarPlatillo={eliminarPlatillo}
                />
              ))}
            </div>

          </div>
        );

      })}

    </div>
  );
};

export default Menu;