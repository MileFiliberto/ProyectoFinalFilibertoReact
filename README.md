
# ProyectoFinalFiliberto - E-Shop (React + Firestore)

## Qué incluye
- SPA en React (Vite)
- Firestore (consultas de productos, creación de ordenes)
- Context API para carrito
- Componentes: ItemList, ItemDetail, Cart, Checkout
- Seed script para subir productos (requiere serviceAccountKey.json)

## Instalar y correr
1. `npm install`
2. Crear un archivo `.env` con las variables VITE_FIREBASE_* (las keys del proyecto Firebase)
3. `npm run dev`

## Seed (cargar productos de ejemplo)
Para ejecutar el seed necesitarás un **service account** de Firebase (JSON):
1. Ve a Firebase Console → Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada. Descarga el JSON y guárdalo como `serviceAccountKey.json` en la raíz del proyecto.
2. Ejecuta: `node seedFirestoreAdmin.js`
3. Esto va a crear una colección `productos` con items de ejemplo.

> Nota: NO subas `serviceAccountKey.json` a un repositorio público.

