
import { useState } from 'react';

export default function ItemCount({ stock, initial = 1, onAdd }){
  const [qty, setQty] = useState(initial);

  const increase = () => setQty(q => Math.min(q + 1, stock));
  const decrease = () => setQty(q => Math.max(q - 1, 1));

  return (
    <div className="item-count">
      <button onClick={decrease} disabled={qty <= 1}>-</button>
      <span>{qty}</span>
      <button onClick={increase} disabled={qty >= stock}>+</button>
      <button onClick={() => onAdd(qty)} disabled={stock <= 0}>Agregar</button>
    </div>
  )
}
