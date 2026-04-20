import { useState } from "react";
import firebaseInstance from "../../firebase";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [modoRegistro, setModoRegistro] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            if (modoRegistro) {
                await firebaseInstance.auth.createUserWithEmailAndPassword(email, password);
            } else {
                await firebaseInstance.auth.signInWithEmailAndPassword(email, password);
            }
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div 
            className="d-flex justify-content-center align-items-center vh-100"
            style={{ background: "linear-gradient(135deg, #14532d, #166534)" }}
        >
            <div 
                className="bg-white shadow-lg p-5"
                style={{ width: "380px", borderRadius: "20px" }}
            >
                <div className="text-center mb-4">
                    <div style={{ fontSize: "45px" }}>🍽️</div>
                    <h2 className="fw-bold mt-2" style={{ color: "#166534" }}>
                        {modoRegistro ? "Crear Cuenta" : "Iniciar Sesión"}
                    </h2>
                    <p className="text-muted small">
                        {modoRegistro 
                            ? "Regístrate para acceder al panel" 
                            : "Accede al panel de control"}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ borderRadius: "12px" }}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Contraseña (mínimo 6 caracteres)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ borderRadius: "12px" }}
                            required
                        />
                    </div>

                    {error && (
                        <div className="alert alert-danger text-center py-2 small">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn w-100 fw-bold"
                        style={{
                            backgroundColor: "#166534",
                            color: "white",
                            borderRadius: "12px",
                            padding: "10px"
                        }}
                    >
                        {modoRegistro ? "Registrarse" : "Ingresar"}
                    </button>

                </form>

                <div className="text-center mt-3">
                    <small>
                        {modoRegistro ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
                        <span
                            style={{ color: "#166534", cursor: "pointer", fontWeight: "bold" }}
                            onClick={() => setModoRegistro(!modoRegistro)}
                        >
                            {modoRegistro ? "Inicia sesión" : "Regístrate aquí"}
                        </span>
                    </small>
                </div>

            </div>
        </div>
    );
}

export default Login;