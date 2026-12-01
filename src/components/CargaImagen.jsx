import { useState } from 'react';
import { signInAnonymously } from 'firebase/auth';
import {
  ref,
  uploadBytesResumable,
  getDownloadURL
} from 'firebase/storage';

import { authLocal, storageLocal } from '../firebaseLocal';

// Componente de almacenamiento local de TechStore.
function CargaImagen() {
  const [archivo, setArchivo] = useState(null);
  const [progreso, setProgreso] = useState(0);
  const [url, setUrl] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(false);
  const [cargando, setCargando] = useState(false);

  // Valida el tipo y tamaño del archivo.
  const seleccionarArchivo = (evento) => {
    const seleccionado = evento.target.files[0];

    setArchivo(null);
    setMensaje('');
    setError(false);
    setProgreso(0);
    setUrl('');

    if (!seleccionado) return;

    if (!seleccionado.type.startsWith('image/')) {
      setError(true);
      setMensaje('Solo se permiten archivos de imagen.');
      return;
    }

    if (seleccionado.size > 5 * 1024 * 1024) {
      setError(true);
      setMensaje('La imagen no puede superar los 5 MB.');
      return;
    }

    setArchivo(seleccionado);
  };

  // Autentica y almacena la imagen en el emulador.
  const subirImagen = async () => {
    if (!archivo) {
      setError(true);
      setMensaje('Seleccione una imagen.');
      return;
    }

    setCargando(true);
    setError(false);
    setMensaje('Subiendo imagen...');
    setProgreso(0);
    setUrl('');

    try {
      await authLocal.authStateReady();

      if (!authLocal.currentUser) {
        await signInAnonymously(authLocal);
      }

      const uid = authLocal.currentUser.uid;

      const referencia = ref(
        storageLocal,
        `imagenes/${uid}/${Date.now()}-${archivo.name}`
      );

      const tarea = uploadBytesResumable(
        referencia,
        archivo,
        { contentType: archivo.type }
      );

      // Controla el progreso de la carga.
      tarea.on(
        'state_changed',
        (snapshot) => {
          const porcentaje =
            (snapshot.bytesTransferred /
              snapshot.totalBytes) * 100;

          setProgreso(Math.round(porcentaje));
        }
      );

      await tarea;

      // Recupera la URL de la imagen almacenada.
      const descarga = await getDownloadURL(referencia);

      setUrl(descarga);
      setMensaje('Imagen almacenada correctamente.');
    } catch (error) {
      console.error(error);
      setError(true);
      setMensaje('Error al almacenar la imagen.');
    } finally {
      setCargando(false);
    }
  };

  // El almacenamiento emulado solo funciona localmente.
  if (!import.meta.env.DEV) {
    return (
      <section className="alert alert-info">
        Firebase Storage se demuestra mediante
        Local Emulator Suite en el entorno de desarrollo.
        Consulte el archivo README.md.
      </section>
    );
  }

  return (
    <section className="card border-0 shadow-sm mt-5">
      <div className="card-body p-4">

        <h2 className="fw-bold mb-3">
          📷 Almacenamiento de imágenes
        </h2>

        <p className="text-secondary">
          Selecciona una imagen de hasta 5 MB.
        </p>

        <span className="badge bg-warning text-dark mb-3">
          Firebase Storage - Emulador local
        </span>

        <input
          type="file"
          className="form-control mb-3"
          accept="image/*"
          onChange={seleccionarArchivo}
          disabled={cargando}
        />

        <button
          type="button"
          className="btn btn-primary w-100 mb-3"
          onClick={subirImagen}
          disabled={cargando}
        >
          {cargando ? 'Subiendo imagen...' : 'Subir imagen'}
        </button>

        <div className="progress mb-3">
          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${progreso}%` }}
            aria-valuenow={progreso}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            {progreso}%
          </div>
        </div>

        {mensaje && (
          <div
            className={`alert ${
              error ? 'alert-danger' :
              cargando ? 'alert-info' : 'alert-success'
            }`}
            role="status"
          >
            {mensaje}
          </div>
        )}

        {url && (
          <div className="text-center">

            <img
              src={url}
              alt="Imagen almacenada en Firebase"
              className="img-fluid rounded mb-3"
              style={{ maxHeight: '300px' }}
            />

            <div>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-success"
              >
                Ver imagen almacenada
              </a>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default CargaImagen;
