import { Component } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db, auth } from '../firebase';
import { signInAnonymously } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Formulario de pedidos con validacion de datos.
class FormularioPedido extends Component {
  constructor(props) {
    super(props);

    this.state = {
      nombre: '',
      correo: '',
      telefono: '',
      direccion: '',
      mensaje: ''
    };

    // Configuracion del validador.
    this.validator = new SimpleReactValidator({
      className: 'text-danger',
      messages: {
        required: 'Este campo es obligatorio.',
        email: 'Ingrese un correo valido.',
        min: 'El campo debe tener al menos :min caracteres.',
        numeric: 'Ingrese solamente numeros.'
      }
    });
  }

  // Actualiza los datos ingresados por el usuario.
  manejarCambio = (evento) => {
    const { name, value } = evento.target;

    this.setState({
      [name]: value,
      mensaje: ''
    });
  };


  // Valida y almacena el pedido en Firestore.
  manejarEnvio = async (evento) => {
    evento.preventDefault();

    if (!this.validator.allValid()) {
      this.validator.showMessages();
      this.setState({ mensaje: '' });
      return;
    }

    const { nombre, correo, telefono, direccion } = this.state;

    try {
      this.setState({ mensaje: 'Guardando pedido...' });

      // Comprueba si existe una sesion activa.
      await auth.authStateReady();

      // Autentica al usuario si no existe una sesion.
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }

      // Guarda los datos en Cloud Firestore.
      await addDoc(collection(db, 'pedidos'), {
        nombre: nombre,
        correo: correo,
        telefono: telefono,
        direccion: direccion,
        uid: auth.currentUser.uid,
        fecha: serverTimestamp()
      });

      this.validator.hideMessages();

      this.setState({
        nombre: '',
        correo: '',
        telefono: '',
        direccion: '',
        mensaje: 'Pedido guardado correctamente en Firebase.'
      });

    } catch (error) {
      console.error('Error al guardar el pedido:', error);

      this.setState({
        mensaje: 'Error al guardar el pedido. Intente nuevamente.'
      });
    }
  };


 
  render() {
    const { nombre, correo, telefono, direccion, mensaje } =
      this.state;

    return (
      <section className="formulario-pedido card border-0 shadow-sm">
        <div className="card-body p-4">

          <h2 className="fw-bold mb-4">
            📋 Formulario de pedido
          </h2>

          <p className="text-secondary">
            Completa tus datos para registrar tu pedido.
          </p>

          <form
            className="row g-3"
            onSubmit={this.manejarEnvio}
            noValidate
          >
            <div className="col-md-6">
              <label htmlFor="nombre" className="form-label">
                Nombre completo
              </label>

              <input
                id="nombre"
                type="text"
                name="nombre"
                className="form-control"
                placeholder="Ingrese su nombre"
                value={nombre}
                onChange={this.manejarCambio}
              />

              {this.validator.message(
                'nombre', nombre, 'required|min:3'
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="correo" className="form-label">
                Correo electrónico
              </label>

              <input
                id="correo"
                type="email"
                name="correo"
                className="form-control"
                placeholder="correo@example.com"
                value={correo}
                onChange={this.manejarCambio}
              />

              {this.validator.message(
                'correo', correo, 'required|email'
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="telefono" className="form-label">
                Teléfono
              </label>

              <input
                id="telefono"
                type="tel"
                name="telefono"
                className="form-control"
                placeholder="912345678"
                value={telefono}
                onChange={this.manejarCambio}
              />

              {this.validator.message(
                'telefono', telefono, 'required|numeric|min:9'
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="direccion" className="form-label">
                Dirección de entrega
              </label>

              <input
                id="direccion"
                type="text"
                name="direccion"
                className="form-control"
                placeholder="Ingrese su dirección"
                value={direccion}
                onChange={this.manejarCambio}
              />

              {this.validator.message(
                'direccion', direccion, 'required|min:5'
              )}
            </div>

            <div className="col-12 mt-4">
              <button
                type="submit"
                className="btn btn-success btn-lg w-100"
                disabled={mensaje === 'Guardando pedido...'}
              >
                Enviar pedido
              </button>
            </div>

            {mensaje && (
              <div className="col-12">
                <div
                  className={`alert ${
                    mensaje.startsWith('Error')
                      ? 'alert-danger'
                      : mensaje === 'Guardando pedido...'
                        ? 'alert-info'
                        : 'alert-success'
                  }`}
                  role="status"
                >
                  {mensaje}
                </div>
              </div>
            )}

          </form>
        </div>
      </section>
    );
  }
}
export default FormularioPedido;
