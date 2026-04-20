import React, { useState, useEffect } from 'react';
import { Routes, Route } from "react-router-dom";

import Dashboard from "./components/pages/Dashboard";
import Ordenes from "./components/pages/Ordenes";
import Historial from "./components/pages/Historial";
import Menu from "./components/pages/Menu";
import NuevoPlatillo from "./components/pages/NuevoPlatillo";
import EditarPlatillo from "./components/pages/EditarPlatillo";

import Sidebar from "./components/ui/Sidebar";
import OrderBot from './components/ui/OrderBot';
import Login from './components/pages/Login';

import firebaseInstance, { FirebaseContext } from './firebase';

function App() {

    const [usuario, setUsuario] = useState(undefined);

    useEffect(() => {
        const unsubscribe = firebaseInstance.auth.onAuthStateChanged((user) => {
            setUsuario(user);
        });

        return () => unsubscribe();
    }, []);

    return (
        <FirebaseContext.Provider value={{ firebaseInstance }}>

            {/* 🔄 Validando sesión */}
            {usuario === undefined ? (
                <div className="d-flex vh-100 justify-content-center align-items-center">
                    <h4>Cargando...</h4>
                </div>
            ) : !usuario ? (
                /* 🔒 No logueado */
                <Login />
            ) : (
                /* ✅ Logueado */
                <div className="d-flex min-vh-100">

                    {/* Sidebar */}
                    <div
                        style={{ width: '280px', minWidth: '280px' }}
                        className="bg-dark"
                    >
                        <Sidebar />
                    </div>

                    {/* Contenido principal */}
                    <div className="flex-grow-1 bg-light w-100">
                        <div className="p-4">

                            <Routes>
                                {/* Dashboard */}
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/dashboard" element={<Dashboard />} />

                                {/* Órdenes activas */}
                                <Route path="/ordenes" element={<Ordenes />} />

                                {/* Historial */}
                                <Route path="/historial" element={<Historial />} />

                                {/* Control de menú */}
                                <Route path="/menu" element={<Menu />} />
                                <Route path="/nuevo-platillo" element={<NuevoPlatillo />} />
                                <Route path="/editar-platillo/:id" element={<EditarPlatillo />} />
                            </Routes>

                        </div>
                    </div>

                    {/* Bot flotante IA */}
                    <OrderBot />

                </div>
            )}

        </FirebaseContext.Provider>
    );
}

export default App;