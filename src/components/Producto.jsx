// Componente hijo con diseño Bootstrap.
function Producto({ producto, onAgregar }) {
  return (
    <div className="col">
      <article className="card h-100 shadow-sm border-0">
        <div className="card-body d-flex flex-column">

          <h3 className="card-title h4 fw-bold">
            {producto.nombre}
          </h3>

          <p className="card-text text-secondary">
            {producto.descripcion}
          </p>

          <p className="fs-3 fw-bold text-primary mt-auto">
            ${producto.precio.toLocaleString('es-CL')}
          </p>

          <button
            type="button"
            className="btn btn-primary w-100"
            onClick={() => onAgregar(producto)}
          >
            Agregar al carrito
          </button>

        </div>
      </article>
    </div>
  );
}

export default Producto;
