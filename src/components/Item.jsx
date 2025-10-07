
import { Link } from 'react-router-dom';

export default function Item({ item }){
  return (
    <article className="item-card">
      <img src={item.image || '/placeholder.png'} alt={item.title} />
      <h3>{item.title}</h3>
      <p>${item.price}</p>
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </article>
  )
}
