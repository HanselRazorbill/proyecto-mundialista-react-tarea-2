// src/App.jsx
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { auth, signOut } from './firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import './App.css';

import Match from './components/Match';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <>
      {/* Mostrar header de usuario si está logueado */}
      {user && (
        <header style={{ padding: '10px', background: 'var(--accent-bg)', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          <p>⚽ Hola, <strong>{user.displayName}</strong></p>
          <button onClick={handleLogout} style={{ padding: '5px 10px', cursor: 'pointer' }}>Cerrar Sesión</button>
        </header>
      )}

      <Routes>
  {/* Ruta pública */}
  <Route path="/login" element={<Login />} />

  {/* Ruta privada / protegida */}
  <Route 
    path="/polla" 
    element={
      <ProtectedRoute>
        <Match />
      </ProtectedRoute>
    } 
  />

  {/* Redirección por defecto si entran a cualquier otra ruta */}
  <Route path="*" element={<Navigate to={user ? "/polla" : "/login"} replace />} />
</Routes>

    </>
  );
}

export default App;