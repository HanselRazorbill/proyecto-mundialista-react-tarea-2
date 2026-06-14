// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Reemplaza esto con tus credenciales de la consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDePaR4THf9VOPBk3b1_T4Xf0YV-apIp2k",
  authDomain: "polla-mundial-istlc.firebaseapp.com",
  projectId: "polla-mundial-istlc",
  storageBucket: "polla-mundial-istlc.firebasestorage.app",
  messagingSenderId: "563562939078",
  appId: "1:563562939078:web:ac8bdcfe29d27c8c42cdc7",
  measurementId: "G-NTVZK3PCB1"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Autenticación y Proveedor de Google
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Exportar funciones útiles
export { signInWithPopup, signOut };