import React, { useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FirebaseContext } from '../../firebase';

const Platillo = ({ platillo, vista, eliminarPlatillo }) => {

    const { firebaseInstance } = useContext(FirebaseContext);
    const navigate = useNavigate();
    const existenciaRef = useRef(platillo.existencia);

    const { id, nombre, imagen, existencia, categoria, precio, descripcion } = platillo;

    // 🔄 Cambiar disponibilidad
    const actualizarDisponibilidad = async () => {

        const disponibilidad = (existenciaRef.current.value === "true");

        try {
            await firebaseInstance.db
                .collection('productos')
                .doc(id)
                .update({
                    existencia: disponibilidad
                });

        } catch (error) {
            console.log(error);
        }
    };

    // 📐 Clase según vista
    const claseColumna =
        vista === 'cuadricula'
            ? 'col-md-6 col-lg-4 mb-4'
            : 'col-12 mb-4';

return (
    <div className={claseColumna}>
        <div className="card shadow-sm border-0 h-100 p-3">

            <div className="row align-items-center">

                {/* Imagen */}
                <div className="col-md-3 text-center">
                    {imagen && (
                        <img
                            src={imagen}
                            alt={nombre}
                            className="img-fluid rounded"
                            style={{
                                height: "120px",
                                width: "120px",
                                objectFit: "cover",
                                borderRadius: "12px"
                            }}
                        />
                    )}
                </div>

                {/* Información */}
                <div className="col-md-9">

                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="fw-bold text-success mb-1">{nombre}</h5>

                        <span className={`badge ${existencia ? 'bg-success' : 'bg-danger'}`}>
                            {existencia ? 'Disponible' : 'Agotado'}
                        </span>
                    </div>

                    <small className="text-muted">{categoria}</small>

                    <p className="text-secondary small mt-2 mb-2">
                        {descripcion}
                    </p>

                    <div className="d-flex justify-content-between align-items-center">

                        <h6 className="fw-bold mb-0">$ {precio}</h6>

                        <select
                            className="form-select form-select-sm w-auto"
                            value={existencia.toString()}
                            ref={existenciaRef}
                            onChange={actualizarDisponibilidad}
                        >
                            <option value="true">Disponible</option>
                            <option value="false">No Disponible</option>
                        </select>
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-3">

                        <button
                            className="btn btn-warning btn-sm"
                            onClick={() => navigate(`/editar-platillo/${id}`)}
                        >
                            Editar
                        </button>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminarPlatillo(id)}
                        >
                            Eliminar
                        </button>

                    </div>

                </div>
            </div>

        </div>
    </div>
);
};

export default Platillo;