import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

// Configuracion independiente del proyecto local.
const localConfig = {
  apiKey: 'demo-api-key',
  authDomain: 'demo-techstore.firebaseapp.com',
  projectId: 'demo-techstore',
  storageBucket: 'demo-techstore.appspot.com',
  appId: 'demo-techstore-app'
};

// Evita inicializaciones duplicadas.
const existe = getApps().some(
  (app) => app.name === 'techstore-local'
);

const appLocal = existe
  ? getApp('techstore-local')
  : initializeApp(localConfig, 'techstore-local');

// Servicios locales de Firebase.
const authLocal = getAuth(appLocal);
const storageLocal = getStorage(appLocal);

// Conexion exclusiva con los emuladores locales.
if (!existe) {
  connectAuthEmulator(
    authLocal,
    'http://127.0.0.1:9099',
    { disableWarnings: true }
  );

  connectStorageEmulator(
    storageLocal,
    '127.0.0.1',
    9199
  );
}

export { appLocal, authLocal, storageLocal };
