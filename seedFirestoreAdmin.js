
/*
  Script para poblar Firestore con productos de ejemplo usando firebase-admin.
  Requisitos: colocar serviceAccountKey.json en la raíz del proyecto.
  Ejecutar: node seedFirestoreAdmin.js
*/
const admin = require('firebase-admin');
const fs = require('fs');

if (!fs.existsSync('./serviceAccountKey.json')) {
  console.error('Falta serviceAccountKey.json en la raíz. Descargalo desde Firebase Console.');
  process.exit(1);
}

const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const products = [
  { title: 'Remera deportiva', price: 35000, category: 'ropa', stock: 25, description: 'Remera de alta calidad', image: '' },
  { title: 'Shorts deportivos', price: 25000, category: 'ropa', stock: 18, description: 'Shorts transpirables', image: '' },
  { title: 'Zapatillas running', price: 60000, category: 'electronics', stock: 10, description: 'Correr con comodidad', image: '' },
  { title: 'Auriculares inalámbricos', price: 100000, category: 'electronics', stock: 12, description: 'Sonido inmersivo', image: '' },
  { title: 'Gorra deportiva', price: 10000, category: 'accesorios', stock: 30, description: 'Gorra ajustable', image: '' },
  { title: 'Mochila deportiva', price: 30000, category: 'accesorios', stock: 7, description: 'Mochila resistente', image: '' }
];

async function seed() {
  const colRef = db.collection('productos');
  for (const p of products) {
    const docRef = await colRef.add(p);
    console.log('Creado:', docRef.id);
  }
  console.log('Seed completado');
  process.exit(0);
}
99
seed().catch(e => { console.error(e); process.exit(1); });
