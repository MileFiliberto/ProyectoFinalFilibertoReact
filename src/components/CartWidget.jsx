
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartWidget(){
  const { totalItems } = useCart();
  return (
    <Link to="/cart" className="cart-widget">
      🛒 <span className="cart-count">{totalItems()}</span>
    </Link>
  )
}
