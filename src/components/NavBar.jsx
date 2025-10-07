
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

export default function NavBar(){
  return (
    <header className="site-header">
      <div className="container header-inner">
        <h1 className="brand"><Link to="/">E-Shop</Link></h1>
        <nav>
          <ul className="nav-list">
            <li><Link to="/category/electronics">Electrónica</Link></li>
            <li><Link to="/category/ropa">Ropa</Link></li>
            <li><Link to="/category/accesorios">Accesorios</Link></li>
          </ul>
        </nav>
        <CartWidget />
      </div>
    </header>
  );
}
