import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { FirebaseContext } from '../../firebase';

const Sidebar = () => {

    const { firebaseInstance } = useContext(FirebaseContext);

    const handleLogout = async () => {
        await firebaseInstance.auth.signOut();
    };

    return ( 
        <div 
            className="d-flex flex-column flex-shrink-0 p-3 text-white"
            style={{ 
                width: '280px',
                height: '100vh',
                backgroundColor: '#111827',
                position: 'fixed'
            }}
        >
            
            <a href="/" className="d-flex align-items-center mb-3 text-white text-decoration-none">
                <span className="fs-4 fw-bold">
                    <span style={{ color: '#22C55E' }}>Ordena</span> Ya!!!
                </span>
            </a>

            <hr />

            <ul className="nav nav-pills flex-column mb-auto">

                {/* Dashboard */}
                <li className="nav-item mb-2">
                    <NavLink 
                        to="/dashboard"
                        className={({ isActive }) => 
                            isActive ? "nav-link active fw-bold" : "nav-link text-white"
                        }
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? '#22C55E' : 'transparent'
                        })}
                    >
                        <i className="bi bi-speedometer2 me-2"></i> Dashboard
                    </NavLink>
                </li>

                {/* Ordenes */}
                <li className="nav-item mb-2">
                    <NavLink 
                        to="/ordenes"
                        end
                        className={({ isActive }) => 
                            isActive ? "nav-link active fw-bold" : "nav-link text-white"
                        }
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? '#22C55E' : 'transparent'
                        })}
                    >
                        <i className="bi bi-list-check me-2"></i> Ordenes Pendientes
                    </NavLink>
                </li>

                {/* Historial */}
                <li className="nav-item mb-2">
                    <NavLink 
                        to="/historial"
                        className={({ isActive }) => 
                            isActive ? "nav-link active fw-bold" : "nav-link text-white"
                        }
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? '#22C55E' : 'transparent'
                        })}
                    >
                        <i className="bi bi-clock-history me-2"></i> Historial de Órdenes

                    </NavLink>
                </li>

                {/* Menu */}
                <li className="nav-item mb-2">
                    <NavLink 
                        to="/menu"
                        className={({ isActive }) => 
                            isActive ? "nav-link active fw-bold" : "nav-link text-white"
                        }
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? '#22C55E' : 'transparent'
                        })}
                    >
                        <i className="bi bi-book me-2"></i> Menú / Platillos
                    </NavLink>
                </li>

                {/* Nuevo Platillo */}
                <li>
                    <NavLink 
                        to="/nuevo-platillo"
                        className={({ isActive }) => 
                            isActive ? "nav-link active fw-bold" : "nav-link text-white"
                        }
                        style={({ isActive }) => ({
                            backgroundColor: isActive ? '#22C55E' : 'transparent'
                        })}
                    >
                        <i className="bi bi-plus-circle me-2"></i> Nuevo Platillo
                    </NavLink>
                </li>

            </ul>

            <button
                onClick={handleLogout}
                className="nav-link text-white bg-danger border-0 mt-3"
                style={{ width: "100%", textAlign: "left" }}
            >
                <i className="bi bi-box-arrow-right me-2"></i> Salir
            </button>

            <hr />

            <div className="text-center pb-3">
                <small className="text-secondary">Admin Panel v3.0</small>
            </div>
        </div>
    );
};

export default Sidebar;