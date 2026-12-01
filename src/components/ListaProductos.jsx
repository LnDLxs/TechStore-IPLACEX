import { Component } from 'react';
import Producto from './Producto';

// Componente padre: administra los productos y el carrito.
class ListaProductos extends Component {
  state = {
    productos: [
      {
        id: 1,
        nombre: 'Teclado gamer',
        descripcion: 'Teclado mecanico RGB',
        precio: 29990
      },
      {
        id: 2,
        nombre: 'Mouse gamer',
        descripcion: 'Mouse inalambrico de alta precision',
        precio: 19990
      },
      {
        id: 3,
        nombre: 'Audifonos gamer',
        descripcion: 'Audifonos con microfono integrado',
        precio: 39990
      }
    ],
    carrito: []
  };

  // Callback para agregar productos al carrito.
  agregarAlCarrito = (producto) => {
    this.setState((prevState) => ({
      carrito: [...prevState.carrito, producto]
    }));
  };

  // Elimina todos los productos del carrito.
  vaciarCarrito = () => {
    this.setState({ carrito: [] });
  };

  render() {
    const { productos, carrito } = this.state;

    // Calcula el precio total del carrito.
    const total = carrito.reduce(
      (suma, producto) => suma + producto.precio, 0
    );

    return (
      <section>
        <h2 className="fw-bold mb-4">Productos disponibles</h2>

       <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
          {productos.map((producto) => (
            <Producto
              key={producto.id}
              producto={producto}
              onAgregar={this.agregarAlCarrito}
            />
          ))}
        </div>


<section className="carrito card border-0 shadow-sm mb-5">
  <div className="card-body p-4">

    <h2 className="fw-bold mb-3">
      🛒 Carrito de compras
    </h2>

    <p className="text-secondary">
      Productos agregados: {carrito.length}
    </p>

    {carrito.length === 0 ? (
      <div className="alert alert-light border">
        El carrito está vacío.
      </div>
    ) : (
      <ul className="list-group mb-4">
        {carrito.map((producto, index) => (
          <li
            key={`${producto.id}-${index}`}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>{producto.nombre}</span>

            <span className="fw-bold text-primary">
              ${producto.precio.toLocaleString('es-CL')}
            </span>
          </li>
        ))}
      </ul>
    )}

    <hr />

    <h3 className="fw-bold text-primary mb-3">
      Total: ${total.toLocaleString('es-CL')}
    </h3>

    <button
      type="button"
      className="btn btn-outline-danger"
      onClick={this.vaciarCarrito}
    >
      Vaciar carrito
    </button>

  </div>
</section>

      </section>
    );
  }
}

export default ListaProductos;
