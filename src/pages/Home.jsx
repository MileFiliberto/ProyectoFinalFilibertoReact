import React from 'react';
import ItemListContainer from '../components/ItemListContainer';

export default function Home() {
  return (
    <div className="home">
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>
        Bienvenidos a la tienda
      </h1>

      
      <ItemListContainer />
    </div>
  );
}

