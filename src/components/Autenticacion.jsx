import { useState, useEffect } from 'react';
import { auth } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  EmailAuthProvider,
  linkWithCredential
} from 'firebase/auth';

// Componente de autenticacion de TechStore.
function Autenticacion() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(false);
  const [cargando, setCargando] = useState(false);

  // Detecta los cambios de autenticacion.
  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
    });

    return cancelar;
  }, []);

  // Registra un usuario mediante correo y contraseña.
  const registrar = async () => {
    setCargando(true);
    setMensaje('');
    setError(false);

    try {
      await auth.authStateReady();

      if (auth.currentUser?.isAnonymous) {
        const credencial = EmailAuthProvider.credential(
          correo.trim(), contrasena
        );

        const resultado = await linkWithCredential(
          auth.currentUser, credencial
        );

        setUsuario(resultado.user);
      } else {
        await createUserWithEmailAndPassword(
          auth, correo.trim(), contrasena
        );
      }

      setMensaje('Usuario registrado correctamente.');
      setCorreo('');
      setContrasena('');

    } catch (error) {
      console.error(error.code);
      setError(true);
      setMensaje('No se pudo registrar el usuario.');
    } finally {
      setCargando(false);
    }
  };

  // Inicia sesion con una cuenta existente.
  const iniciarSesion = async () => {
    setCargando(true);
    setMensaje('');
    setError(false);

    try {
      await signInWithEmailAndPassword(
        auth, correo.trim(), contrasena
      );

      setMensaje('Sesion iniciada correctamente.');
      setCorreo('');
      setContrasena('');

    } catch (error) {
      console.error(error.code);
      setError(true);
      setMensaje('Correo o contraseña incorrectos.');
    } finally {
      setCargando(false);
    }
  };

  // Cierra la sesion del usuario.
  const cerrarSesion = async () => {
    setError(false);

    try {
      await signOut(auth);
      setMensaje('Sesion cerrada correctamente.');
    } catch (error) {
      console.error(error.code);
      setError(true);
      setMensaje('Error al cerrar la sesion.');
    }
  };

  return (
    <section className="card border-0 shadow-sm mb-5">
      <div className="card-body p-4">

        <h2 className="fw-bold mb-3">
          👤 Mi cuenta
        </h2>

        {usuario && !usuario.isAnonymous ? (
          <div>
            <p className="text-success fw-bold">
              Sesión activa
            </p>

            <p>Bienvenido: {usuario.email}</p>

            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={cerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div>
            <p className="text-secondary">
              Regístrate o inicia sesión en TechStore.
            </p>

            <div className="row g-3">

              <div className="col-md-6">
                <label
                  htmlFor="correoCuenta"
                  className="form-label"
                >
                  Correo electrónico
                </label>

                <input
                  id="correoCuenta"
                  type="email"
                  className="form-control"
                  placeholder="correo@example.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="contrasenaCuenta"
                  className="form-label"
                >
                  Contraseña
                </label>

                <input
                  id="contrasenaCuenta"
                  type="password"
                  className="form-control"
                  placeholder="Mínimo 6 caracteres"
                  value={contrasena}
                  onChange={(e) =>
                    setContrasena(e.target.value)
                  }
                />
              </div>

              <div className="col-12 d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={registrar}
                  disabled={cargando}
                >
                  Registrarse
                </button>

                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={iniciarSesion}
                  disabled={cargando}
                >
                  Iniciar sesión
                </button>
              </div>

            </div>
          </div>
        )}

        {mensaje && (
          <div
            className={`alert mt-3 mb-0 ${
              error ? 'alert-danger' : 'alert-success'
            }`}
            role="status"
          >
            {mensaje}
          </div>
        )}

      </div>
    </section>
  );
}

export default Autenticacion;
