import React, { useContext, useState } from "react";
//Librería para redireccionar a otras páginas
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FirebaseContext } from "../../firebase";

const NuevoPlatillo = () => {

    //Context con las operaciones de Firebase
    const { firebaseInstance } = useContext(FirebaseContext);
    console.log(firebaseInstance);

     // State para las imágenes
    const [subiendo, guardarSubiendo] = useState(false);
    const [progreso, guardarProgreso] = useState(0);
    const [urlimagen, guardarUrlImagen] = useState('');

    //Hook para redirecionar
    const navigate = useNavigate();

    //Todo lo que tiene que ver con la imagen
 // 1. Todo lo que tiene que ver con la imagen
    const handleUploadFile = async (event) => {
        const file = event.target.files[0];
        if (!file) return; // Validación por si cierran el selector sin elegir nada

        // Referencia al storage
        const storageRef = firebaseInstance.storage.ref('productos');
        const fileRef = storageRef.child(file.name);

        try {
            guardarSubiendo(true);
            
            const uploadTask = fileRef.put(file);

            // Monitorizar la subida
            uploadTask.on('state_changed', 
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                    guardarProgreso(progress);
                }, 
                (error) => {
                    // Manejo de errores de subida (ej. archivo muy pesado)
                    console.log(error);
                    guardarSubiendo(false);
                }, 
                async () => {
                    // ¡Subida completada con éxito!
                    const downloadURL = await fileRef.getDownloadURL();
                    console.log("URL de imagen lista:", downloadURL);
                    
                    guardarUrlImagen(downloadURL);
                    guardarSubiendo(false);

                    // IMPORTANTE: Actualizar el valor en Formik manualmente
                    // Esto evita que el formulario crea que el campo está vacío
                    formik.setFieldValue('imagen', downloadURL);
                }
            );
        } catch (error) {
            console.log(error);
            guardarSubiendo(false);
        }
    };

     //Validación y leer los datos del formulario
    const formik = useFormik({
        initialValues: {
            nombre: '',
            precio: '',
            categoria: '',
            imagen: '',
            descripcion: '',
        },
        validationSchema: Yup.object({
            nombre: Yup.string()
                    .min(3, 'Los platillos deben tener al menos 3 caracteres')
                    .required('El nombre del platillo es obligatorio'),
            precio: Yup.number()
                    .min(1, 'Debes ingresar un número')
                    .required('El precio del platillo es obligatorio'),
            categoria: Yup.string()
                    .required('La categoría del platillo es obligatorio'),   
            descripcion: Yup.string()
                    .min(10, 'La descripción debe ser más larga')
                    .required('Este campo es obligatorio'),                 
        }),

     //Modificamos para indicarle que agregue un platillo
     //dentro de una tabla llamada productos al presionar
     //el botón de GUARDAR PLATILLO 

    onSubmit: async (platillo) => { // Agregamos async
        try {
            // En versiones modernas, platillo debe ser un objeto plano
            const nuevoPlatillo = {
                ...platillo,
                existencia: true // Agregamos un campo extra para la existencia que usaremos luego
            }
            
            //Agregamos el campo para agregar la imagen del producto
            platillo.imagen = urlimagen;

            await firebaseInstance.db.collection('productos').add(nuevoPlatillo);
            //console.log("¡Platillo guardado exitosamente!");
            
            // Redireccionar al guardar hacia el menú
            navigate('/menu');

        } catch (error) {
            console.log("Error al guardar:", error);
        }
    }

    })

    return ( 
        <div className="container-fluid px-4 mt-4">
            <h1 className="display-5 fw-bold mb-4" style={{ color: '#166534' }}>
                Agregar Nuevo Platillo
            </h1>
            <hr />

            <div className="row mt-4">
                <div className="col-12">
                    <div className="card shadow-sm border-0 p-4">

                        <form onSubmit={formik.handleSubmit}>

                            {/* FILA 1: Nombre */}
                            <div className="row mb-4">
                                <div className="col-md-12">
                                    <label className="form-label fw-bold" htmlFor="nombre">Nombre del Platillo</label>
                                    <input
                                        className="form-control form-control-lg border-2"
                                        id="nombre"
                                        type="text"
                                        placeholder="Ej. Hamburguesa Especial"
                                        value={formik.values.nombre}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>
                                { formik.touched.nombre && formik.errors.nombre ? (
                                <div className="alert alert-danger mt-2" role="alert">
                                <strong>Hubo un error:</strong>
                                {formik.errors.nombre} 
                                </div>
                                ) : null }
                            </div>

                            {/* FILA 1: Precio y Categoría */}
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <label className="form-label fw-bold" htmlFor="precio">Precio (¢)</label>
                                    <input
                                        className="form-control form-control-lg border-2"
                                        id="precio"
                                        type="number"
                                        placeholder="100"
                                        min="0"
                                        value={formik.values.precio}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>
                                { formik.touched.precio && formik.errors.precio ? (
                                <div className="alert alert-danger mt-2" role="alert">
                                <strong>Hubo un error:</strong>
                                {formik.errors.precio} 
                                </div>
                                ) : null }
                           {/*
                                <div className="col-md-6">
                                    <label className="form-label fw-bold" htmlFor="categoria">Categoría</label>
                                    <select className="form-select form-select-lg border-2" id="categoria"
                                        value={formik.values.categoria}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}>
                                        
                                        <option value="">-- Seleccione --</option>
                                        <option value="desayuno">Desayuno</option>
                                        <option value="comida">Comida</option>
                                        <option value="cena">Cena</option>
                                        <option value="bebida">Bebidas</option>
                                        <option value="postre">Postre</option>
                                        <option value="ensalada">Ensalada</option>
                                    </select>
                                </div>
                                { formik.touched.categoria && formik.errors.categoria ? (
                                <div className="alert alert-danger mt-2" role="alert">
                                <strong>Hubo un error:</strong>
                                {formik.errors.categoria} 
                                </div>
                                ) : null }
                                 */}

                                 <div className="col-md-6">
                                    <label className="form-label fw-bold" htmlFor="categoria">Categoría</label>
                                        <div className="row g-2">
                                                {[
                                                    { id: 'desayuno', nombre: 'Desayuno', icono: 'bi-cup-hot' },
                                                    { id: 'comida', nombre: 'Comida', icono: 'bi-egg-fried' },
                                                    { id: 'cena', nombre: 'Cena', icono: 'bi-moon-stars' },
                                                    { id: 'bebida', nombre: 'Bebidas', icono: 'bi-droplet' },
                                                    { id: 'postre', nombre: 'Postre', icono: 'bi-cake2' },
                                                    { id: 'ensalada', nombre: 'Ensalada', icono: 'bi-flower1' }
                                                ].map(cat => (
                                                    <div className="col-3 col-lg-2" key={cat.id}>
                                                        <button
                                                            type="button"
                                                            className={`btn w-100 py-2 px-1 border-2 shadow-sm d-flex flex-column align-items-center justify-content-center ${
                                                                formik.values.categoria === cat.id 
                                                                ? 'btn-success border-success text-white' 
                                                                : 'btn-outline-success bg-white text-dark'
                                                            }`}
                                                            onClick={() => formik.setFieldValue('categoria', cat.id)}
                                                        >
                                                            <i className={`bi ${cat.icono} fs-2 mb-2`}></i>
                                                            {cat.nombre}
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                            {/* Error de validación si no eligen nada */}
                                            {formik.touched.categoria && formik.errors.categoria ? (
                                                <div className="text-danger mt-2 fw-bold small">{formik.errors.categoria}</div>
                                            ) : null}
                                </div>
                            </div>
                       

                            {/* FILA 1: Imagen */}
                            <div className="row mb-4">
                                <div className="col-12">
                                    <label className="form-label fw-bold" htmlFor="imagen">Imagen del Platillo</label>
                                    <input 
                                        className="form-control form-control-lg border-2"
                                        id="imagen"
                                        type="file"
                                        onChange={handleUploadFile}
                                    />
                                </div>

                                {/* Barra de Progreso - Estilo Bootstrap */}
                                {subiendo && (
                                    <div className="col-12 mt-3">
                                        <div className="progress" style={{ height: '25px' }}>
                                            <div 
                                                className="progress-bar progress-bar-striped progress-bar-animated bg-success" 
                                                role="progressbar" 
                                                style={{ width: `${progreso}%` }}
                                                aria-valuenow={progreso} 
                                                aria-valuemin="0" 
                                                aria-valuemax="100"
                                            >
                                                {Math.round(progreso)}%
                                            </div>
                                        </div>
                                        <p className="text-center small mt-1">Subiendo imagen, por favor espere...</p>
                                    </div>
                                )}

                                {/* Mensaje de Éxito */}
                                {urlimagen && (
                                    <div className="col-12 mt-3">
                                        <div className="alert alert-success d-flex align-items-center" role="alert">
                                            <i className="bi bi-check-circle-fill me-2"></i>
                                            <div>
                                                La imagen se subió correctamente. ¡Ya puedes guardar el platillo!
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* FILA 3: Descripción (Ancho completo) */}
                            <div className="row mb-4">
                                <div className="col-12">
                                    <label className="form-label fw-bold" htmlFor="descripcion">Descripción</label>
                                    <textarea
                                        className="form-control form-control-lg border-2"
                                        id="descripcion"
                                        placeholder="Describe el platillo aquí..."
                                        rows="4"
                                        value={formik.values.descripcion}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    ></textarea>
                                </div>
                                { formik.touched.descripcion && formik.errors.descripcion ? (
                                <div className="alert alert-danger mt-2" role="alert">
                                    <strong>Hubo un error:</strong>
                                    {formik.errors.descripcion}
                                    </div>
                                    ) : null }
                            </div>

                            {/* Botón de Acción */}
                            <div className="row mt-2">
                                <div className="col-12">
                                    <button 
                                        disabled={subiendo} // Bloquea el botón mientras se sube la imagen
                                        type="submit" 
                                        className={`btn btn-lg w-100 fw-bold text-white ${subiendo ? 'btn-secondary' : ''}`}
                                        style={{ backgroundColor: subiendo ? '#6c757d' : '#22C55E' }}
                                    >
                                        {subiendo ? 'SUBIENDO IMAGEN...' : 'GUARDAR EN EL MENÚ'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NuevoPlatillo;
