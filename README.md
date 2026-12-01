
# TechStore - IPLACEX 2026

## Información del proyecto

- Autor: Alan Alexis Lillo Castro
- Institución: IPLACEX
- Escuela: Informática y Telecomunicaciones
- Asignatura: Programación de Componentes
- Evaluación: Examen final
- Año: 2026

## Descripción

TechStore es una aplicación de comercio electrónico orientada a la venta de productos tecnológicos, desarrollada como parte del examen final de Programación de Componentes.

La aplicación permite visualizar productos, agregarlos a un carrito de compras, calcular el total, registrar usuarios, iniciar sesión y almacenar los datos de pedidos mediante Firebase.

El proyecto cuenta con una versión web desplegada en Netlify y una versión móvil para Android generada mediante Apache Cordova.

## Enlaces del proyecto

- GitHub: https://github.com/LnDLxs/TechStore-IPLACEX
- Netlify: https://techstore-iplacex.netlify.app
- APK firmado: TechStore-release.apk

## Tecnologías utilizadas

- React 19.3.1
- Vite 8.4.0
- Bootstrap 5.3.9
- Firebase 13.4.0
- Simple React Validator 1.6.2
- JavaScript y JSX
- HTML5 y CSS3
- Node.js 24.21.0
- npm 11.19.0
- Git
- GitHub
- Netlify
- Apache Cordova 13.0.0
- Cordova Android 15.0.0
- Android Studio
- Android SDK API 36
- Android SDK Build Tools 36.0.0
- Java JDK 17
- Gradle 8.5 y Gradle Wrapper 8.14.2

## Ejercicio 1: Componentes React

Se desarrolló una aplicación utilizando componentes reutilizables y comunicación entre componentes padre e hijo.

El componente ListaProductos.jsx administra el catálogo de productos y el estado del carrito de compras.

El componente Producto.jsx recibe los datos mediante props y comunica las acciones del usuario al componente padre mediante callbacks.

Se utiliza map() para renderizar dinámicamente los productos y this.setState() para actualizar el carrito.

Funcionalidades implementadas:

- Listado dinámico de productos.
- Comunicación mediante props.
- Comunicación mediante callbacks.
- Manejo del estado con componentes de clase.
- Actualización mediante this.setState().
- Incorporación de productos al carrito.
- Cálculo automático del total.
- Vaciado del carrito.

## Ejercicio 2: Formularios y Firebase

Se implementó un formulario de pedidos utilizando React y la librería Simple React Validator.

Los campos solicitados son:

- Nombre completo.
- Correo electrónico.
- Teléfono.
- Dirección de entrega.

El formulario incorpora validaciones de campos obligatorios y utiliza Cloud Firestore para almacenar los datos.

Los pedidos se guardan en la colección pedidos mediante addDoc(), incorporando la fecha de registro y el identificador del usuario autenticado.

Se realizaron pruebas de envío de pedidos y se verificaron los documentos almacenados directamente en la consola de Firebase.

## Ejercicio 3: Bootstrap, Firebase y Android

La interfaz fue desarrollada utilizando Bootstrap y estilos CSS personalizados, permitiendo una visualización adaptable a computadores y dispositivos móviles.

### Firebase Authentication

Se implementaron las siguientes funcionalidades:

- Registro mediante correo electrónico y contraseña.
- Inicio de sesión.
- Visualización de la sesión activa.
- Cierre de sesión.
- Mensajes de confirmación y error.

### Firebase Storage

El almacenamiento de imágenes se implementó mediante Firebase Local Emulator Suite.

El componente CargaImagen.jsx permite:

- Seleccionar archivos de imagen.
- Validar el tipo de archivo.
- Limitar el tamaño a 5 MB.
- Autenticar usuarios de manera anónima en el emulador.
- Almacenar imágenes mediante uploadBytesResumable().
- Visualizar el progreso de carga.
- Recuperar la URL mediante getDownloadURL().
- Visualizar las imágenes almacenadas.

El archivo storage.rules establece restricciones de acceso según el identificador del usuario, el tamaño y el tipo de archivo.

### Justificación del uso de Firebase Emulator

Desde el 3 de febrero de 2026, Firebase exige que los proyectos utilicen el plan Blaze para acceder a Cloud Storage en la nube.

Debido al carácter académico del proyecto y con el objetivo de evitar habilitar servicios sujetos a facturación, se utilizó Firebase Local Emulator Suite, herramienta oficial de Google para desarrollar y probar los servicios de Firebase localmente.

Firebase Authentication y Cloud Firestore funcionan mediante los servicios cloud configurados para TechStore.

Firebase Storage funciona exclusivamente en el entorno de desarrollo local. En las versiones de producción de Netlify y Android se presenta un mensaje informativo sobre esta implementación.

Se comprobó exitosamente la carga, recuperación y visualización de imágenes mediante el emulador.

Durante las pruebas se presentó un error EPERM al exportar los respaldos del emulador en Windows. Este inconveniente no impidió realizar las operaciones de almacenamiento durante la sesión activa, aunque no se garantiza la persistencia de los archivos después de detener los emuladores.

## Estructura del proyecto

    techstore/
    |-- public/
    |-- src/
    |   |-- assets/
    |   |-- components/
    |   |   |-- Autenticacion.jsx
    |   |   |-- CargaImagen.jsx
    |   |   |-- FormularioPedido.jsx
    |   |   |-- ListaProductos.jsx
    |   |   |-- Producto.jsx
    |   |-- App.jsx
    |   |-- App.css
    |   |-- firebase.js
    |   |-- firebaseLocal.js
    |   |-- index.css
    |   |-- main.jsx
    |-- .firebaserc
    |-- .gitignore
    |-- firebase.json
    |-- storage.rules
    |-- index.html
    |-- package.json
    |-- package-lock.json
    |-- vite.config.js
    |-- README.md

## Instalación y ejecución local

Requisitos:

- Node.js y npm.
- Git.
- Firebase CLI para las pruebas de almacenamiento local.
- Acceso al repositorio o al código fuente entregado.

Clonar el repositorio, si se dispone de acceso:

    git clone https://github.com/LnDLxs/TechStore-IPLACEX.git

Ingresar al proyecto:

    cd TechStore-IPLACEX

Instalar las dependencias:

    npm ci

Ejecutar la aplicación:

    npm run dev

Abrir la dirección indicada por Vite, normalmente:

    http://localhost:5173

## Ejecutar Firebase Storage Emulator

Instalar Firebase CLI si no se encuentra disponible:

    npm install -g firebase-tools

Desde la carpeta del proyecto ejecutar:

    firebase emulators:start --only auth,storage --project demo-techstore

Servicios configurados:

| Servicio | Dirección |
| --- | --- |
| Authentication Emulator | 127.0.0.1:9099 |
| Storage Emulator | 127.0.0.1:9199 |
| Emulator UI | 127.0.0.1:4000 |

En una segunda terminal ejecutar:

    npm run dev

Ingresar a TechStore y desplazarse hasta la sección Almacenamiento de imágenes.

Seleccionar una imagen de hasta 5 MB y presionar Subir imagen.

Comprobar que la barra de progreso alcance el 100% y aparezca el mensaje de almacenamiento exitoso.

Los archivos almacenados pueden visualizarse en:

    http://localhost:4000/storage

## Compilación de la versión web

Para generar los archivos de producción:

    npm run build

Los archivos compilados se generan en la carpeta dist.

## Despliegue en Netlify

La aplicación web fue publicada mediante la integración entre GitHub y Netlify.

Configuración utilizada:

- Framework: Vite.
- Rama de producción: main.
- Comando de compilación: npm run build.
- Directorio de publicación: dist.
- Acceso de producción: público.

Dirección de la aplicación:

https://techstore-iplacex.netlify.app

Se comprobó el acceso desde una ventana de navegación privada y se realizaron pruebas de autenticación, carrito y envío de pedidos.

## Generación de la aplicación Android

Para la versión móvil se creó un proyecto independiente denominado techstore-android.

Desde el proyecto React se ejecutó:

    npm run build -- --base=./

Posteriormente se creó el proyecto Cordova:

    cordova create techstore-android cl.iplacex.techstore TechStore

Los archivos compilados de React fueron copiados desde dist hacia www del proyecto Cordova.

Desde la carpeta techstore-android se ejecutaron los siguientes comandos:

    cordova platform add android@15.0.0

    cordova requirements android

    cordova build android --debug

Se comprobó la instalación y ejecución del APK de depuración mediante el emulador Android.

Para generar el APK Release se ejecutó en PowerShell:

    cordova build android --release "--" --packageType=apk

El archivo generado fue:

    platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk

## Firma digital del APK

El procedimiento de firma digital incluyó:

1. Generación de una clave privada mediante Keytool.
2. Creación de un certificado RSA de 2048 bits.
3. Alineación del APK mediante Zipalign.
4. Verificación de la alineación.
5. Firma digital mediante APK Signer.
6. Verificación de los esquemas de firma v2 y v3.
7. Instalación y prueba del APK definitivo.

Archivo final:

    TechStore-release.apk

Identificador de aplicación:

    cl.iplacex.techstore

El APK fue instalado y probado exitosamente en el emulador Android Medium_Phone_API_37.0.

Para instalar el APK firmado en un dispositivo Android compatible mediante ADB:

    adb install TechStore-release.apk

Si existe una versión previa firmada con otra clave, debe desinstalarse antes. Esto elimina los datos locales de dicha aplicación.

Por motivos de seguridad, las claves privadas y contraseñas utilizadas para firmar el APK no se incluyen en el repositorio.

## Pruebas realizadas

- Visualización de productos.
- Comunicación entre componentes React.
- Actualización del carrito.
- Cálculo del total de compra.
- Vaciado del carrito.
- Validación de campos obligatorios.
- Inicio y cierre de sesión.
- Envío de pedidos.
- Almacenamiento de documentos en Cloud Firestore.
- Carga de imágenes en Firebase Storage Emulator.
- Recuperación y visualización de imágenes.
- Diseño adaptable a dispositivos móviles.
- Instalación del APK de depuración.
- Firma y verificación del APK Release.
- Instalación del APK firmado.
- Pruebas de autenticación y carrito en Android.
- Acceso público y pruebas funcionales en Netlify.

## Consideraciones de seguridad

El archivo .gitignore excluye las dependencias instaladas, archivos de compilación, respaldos del emulador, variables de entorno privadas y almacenes de claves.

La aplicación no requiere compartir contraseñas personales ni claves privadas para revisar el código fuente.

Las pruebas fueron realizadas utilizando datos ficticios con fines académicos.

## Referencias oficiales

- React:
  https://react.dev/

- Vite:
  https://vite.dev/

- Bootstrap:
  https://getbootstrap.com/

- Firebase:
  https://firebase.google.com/docs

- Firebase Storage Emulator:
  https://firebase.google.com/docs/emulator-suite/connect_storage

- Requisitos de facturación de Firebase Storage:
  https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024

- Apache Cordova:
  https://cordova.apache.org/docs/en/latest/

- Cordova Android 15.0.0:
  https://cordova.apache.org/announcements/2026/03/06/cordova-android-15.0.0.html

- Android Developers:
  https://developer.android.com/

- Zipalign:
  https://developer.android.com/tools/zipalign

- APK Signer:
  https://developer.android.com/tools/apksigner

- GitHub:
  https://docs.github.com/

- Netlify:
  https://docs.netlify.com/

## Conclusión

El desarrollo de TechStore permitió aplicar los conocimientos adquiridos durante la asignatura Programación de Componentes, integrando componentes React, gestión del estado, formularios, validaciones, servicios Firebase y tecnologías de despliegue web y móvil.

Como resultado se obtuvo una aplicación web funcional publicada en Netlify y una aplicación Android compilada, alineada, firmada digitalmente e instalada correctamente.

Proyecto desarrollado con fines académicos para IPLACEX, 2026.

