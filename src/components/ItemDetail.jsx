
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import ItemCount from './ItemCount';
import { Link } from 'react-router-dom';

export default function ItemDetail({ item }){
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAdd = (qty) => {
    addToCart(item, qty);
    setAdded(true);
  };

  return (
    <div className="item-detail">
      <img src={item.image || '/placeholder.png'} alt={item.title} />
      <div className="detail-info">
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <p>Precio: ${item.price}</p>
        <p>Stock: {item.stock}</p>
        {!added ? (
          <ItemCount stock={item.stock} initial={1} onAdd={handleAdd} />
        ) : (
          <div className="after-add">
            <Link to="/cart"><button>Ir al carrito</button></Link>
            <Link to="/"><button>Seguir comprando</button></Link>
          </div>
        )}
      </div>
    </div>
  )
}
