import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FirebaseContext } from "../../firebase";

const EditarPlatillo = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const { firebaseInstance } = useContext(FirebaseContext);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState("");
  const [disponible, setDisponible] = useState(true);

  const [subiendo, guardarSubiendo] = useState(false);
  const [progreso, guardarProgreso] = useState(0);

  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerProducto = async () => {
      const doc = await firebaseInstance.db.collection("productos").doc(id).get();
      const data = doc.data();

      setNombre(data.nombre || "");
      setPrecio(data.precio || "");
      setCategoria(data.categoria || "");
      setDescripcion(data.descripcion || "");
      setImagen(data.imagen || "");
      setDisponible(data.disponible ?? true);
    };

    obtenerProducto();
  }, [id, firebaseInstance]);

  // 🔥 SUBIR IMAGEN
  const handleUploadFile = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const storageRef = firebaseInstance.storage.ref("productos");
    const fileRef = storageRef.child(file.name);

    try {
      guardarSubiendo(true);

      const uploadTask = fileRef.put(file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          guardarProgreso(progress);
        },
        (error) => {
          console.log(error);
          guardarSubiendo(false);
        },
        async () => {
          const downloadURL = await fileRef.getDownloadURL();
          setImagen(downloadURL);
          guardarSubiendo(false);
        }
      );
    } catch (error) {
      console.log(error);
      guardarSubiendo(false);
    }
  };

  const validar = () => {
    if (!nombre.trim()) return "El nombre es obligatorio";
    if (!precio || precio <= 0) return "El precio debe ser mayor a 0";
    if (!categoria.trim()) return "La categoría es obligatoria";
    if (descripcion.length < 10) return "La descripción debe tener al menos 10 caracteres";
    return null;
  };

  const actualizarProducto = async (e) => {
    e.preventDefault();

    const errorValidacion = validar();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    try {

      await firebaseInstance.db.collection("productos").doc(id).update({
        nombre,
        precio,
        categoria,
        descripcion,
        imagen,
        disponible,
        actualizado: new Date()
      });

      const user = firebaseInstance.auth.currentUser;

      await firebaseInstance.db.collection("historial_productos").add({
        productoId: id,
        fecha: new Date(),
        usuario: user?.email || "desconocido",
        cambios: { nombre, precio, categoria, descripcion, disponible }
      });

      setMensaje("Producto actualizado correctamente ✅");

      setTimeout(() => {
        navigate("/menu");
      }, 1500);

    } catch (err) {
      setError("Error al actualizar el producto");
    }
  };

  return (
    <div className="container-fluid px-4 mt-4">

      <h1 className="display-5 fw-bold mb-4" style={{ color: "#166534" }}>
        Editar Platillo
      </h1>

      {mensaje && <div className="alert alert-success">{mensaje}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={actualizarProducto}>

        {/* Nombre */}
        <div className="mb-4">
          <label className="fw-bold">Nombre</label>
          <input
            className="form-control form-control-lg"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        {/* Precio */}
        <div className="mb-4">
          <label className="fw-bold">Precio</label>
          <input
            type="number"
            className="form-control form-control-lg"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
          />
        </div>

        {/* 🔥 Categoría visual */}
        <div className="mb-4">
          <label className="fw-bold">Categoría</label>

          <div className="row g-2 mt-2">
            {[
              { id: "desayuno", nombre: "Desayuno", icono: "bi-cup-hot" },
              { id: "comida", nombre: "Comida", icono: "bi-egg-fried" },
              { id: "cena", nombre: "Cena", icono: "bi-moon-stars" },
              { id: "bebida", nombre: "Bebidas", icono: "bi-droplet" },
              { id: "postre", nombre: "Postre", icono: "bi-cake2" },
              { id: "ensalada", nombre: "Ensalada", icono: "bi-flower1" }
            ].map(cat => (
              <div className="col-3 col-lg-2" key={cat.id}>
                <button
                  type="button"
                  className={`btn w-100 border-2 shadow-sm d-flex flex-column align-items-center ${
                    categoria === cat.id
                      ? "btn-success text-white"
                      : "btn-outline-success"
                  }`}
                  onClick={() => setCategoria(cat.id)}
                >
                  <i className={`bi ${cat.icono} fs-4`}></i>
                  {cat.nombre}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 🔥 Imagen */}
        <div className="mb-4">
          <label className="fw-bold">Imagen</label>
          <input
            type="file"
            className="form-control"
            onChange={handleUploadFile}
          />

          {subiendo && (
            <div className="progress mt-3">
              <div
                className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                style={{ width: `${progreso}%` }}
              >
                {Math.round(progreso)}%
              </div>
            </div>
          )}

          {imagen && (
            <div className="mt-3">
              <img
                src={imagen}
                alt="preview"
                style={{ width: "200px", borderRadius: "10px" }}
              />
            </div>
          )}
        </div>

        {/* Descripción */}
        <div className="mb-4">
          <label className="fw-bold">Descripción</label>
          <textarea
            className="form-control"
            rows="4"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
        </div>

        {/* Disponible */}
        <div className="form-check mb-4">
          <input
            type="checkbox"
            className="form-check-input"
            checked={disponible}
            onChange={(e) => setDisponible(e.target.checked)}
          />
          <label className="form-check-label">
            Disponible
          </label>
        </div>

        <button
          disabled={subiendo}
          className="btn btn-lg w-100 fw-bold text-white"
          style={{ backgroundColor: "#22C55E" }}
        >
          {subiendo ? "SUBIENDO IMAGEN..." : "GUARDAR CAMBIOS"}
        </button>

      </form>
    </div>
  );
};

export default EditarPlatillo;