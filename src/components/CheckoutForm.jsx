
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function CheckoutForm(){
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [orderId, setOrderId] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = {
      buyer: form,
      items: cart,
      total: totalPrice(),
      date: new Date()
    };
    const docRef = await addDoc(collection(db, 'orders'), order);
    setOrderId(docRef.id);
    clearCart();
  };

  if (orderId) return <h2>Compra finalizada. ID: {orderId}</h2>;

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <input required placeholder="Nombre" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input required placeholder="Teléfono" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
      <button type="submit">Confirmar compra</button>
    </form>
  )
}
