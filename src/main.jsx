import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Importacion de Bootstrap.
import 'bootstrap/dist/css/bootstrap.min.css';

// Estilos personalizados de la aplicacion.
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
