// src/components/Login.jsx
import { auth, googleProvider, signInWithPopup } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      // Abre el Pop-up de Google
      await signInWithPopup(auth, googleProvider);
      // Si el login es exitoso, redirige a la Polla Mundialista
      navigate("/polla");
    } catch (error) {
      console.error("Error al iniciar sesión con Google: ", error);
    }
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Bienvenido a la Polla Mundialista 🏆</h2>
      <p>Debes iniciar sesión para poder registrar tus pronósticos.</p>
      <button 
        onClick={handleLogin} 
        style={{ padding: "10px 20px", marginTop: "20px", cursor: "pointer" }}
      >
        🌐 Iniciar Sesión con Google
      </button>
    </div>
  );
};

export default Login;