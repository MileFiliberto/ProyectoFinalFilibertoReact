
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart(){
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();

  if (!cart.length) return <div><h2>Carrito vacío</h2><Link to="/">Seguir comprando</Link></div>;

  return (
    <div className="cart-page">
      <h2>Carrito</h2>
      <ul>
        {cart.map(p => (
          <li key={p.id}>
            <img src={p.image || '/placeholder.png'} alt={p.title} width="60" />
            <strong>{p.title}</strong> - {p.quantity} x ${p.price}
            <button onClick={() => removeFromCart(p.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <div className="cart-actions">
        <p>Total: ${totalPrice()}</p>
        <button onClick={clearCart}>Vaciar carrito</button>
        <Link to="/checkout"><button>Finalizar compra</button></Link>
      </div>
    </div>
  )
}
