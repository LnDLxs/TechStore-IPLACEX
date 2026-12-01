import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuracion del proyecto TechStore-IPLACEX.
const firebaseConfig = {
  apiKey: "AIzaSyB7AykmE6Z1pfUGkZ2QlM3l-hfTauisqXE",
  authDomain: "techstore-iplacex.firebaseapp.com",
  projectId: "techstore-iplacex",
  storageBucket: "techstore-iplacex.firebasestorage.app",
  messagingSenderId: "365214723651",
  appId: "1:365214723651:web:215ec46f4a94ea81faaef6"
};

// Inicializa la aplicacion Firebase.
const app = initializeApp(firebaseConfig);

// Inicializa y exporta Firestore Database.
const db = getFirestore(app);

// Inicializa Firebase Authentication.
const auth = getAuth(app);

export { app, db, auth };