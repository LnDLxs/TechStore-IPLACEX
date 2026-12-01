import ListaProductos from './components/ListaProductos';
import FormularioPedido from './components/FormularioPedido';
import Autenticacion from './components/Autenticacion';
import CargaImagen from './components/CargaImagen';
import './App.css';

// Componente principal de TechStore.
function App() {
  return (
    <div className="d-flex flex-column min-vh-100">

      <header className="encabezado text-center">
        <div className="container">
          <h1>TechStore</h1>
          <p className="lead mb-0">
            Tecnología que potencia tu mundo
          </p>
        </div>
      </header>

      <main className="container py-5 flex-grow-1">

        <Autenticacion />

        <ListaProductos />

        <FormularioPedido />

        <CargaImagen />

      </main>

      <footer className="pie-pagina text-center">
        <p className="mb-1">
          TechStore - Proyecto IPLACEX 2026
        </p>
        <small>
          Programación de Componentes
        </small>
      </footer>

    </div>
  );
}

export default App;
