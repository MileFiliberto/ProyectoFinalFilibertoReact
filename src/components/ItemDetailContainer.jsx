
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import Loader from './Loader';
import ItemDetail from './ItemDetail';

export default function ItemDetailContainer(){
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const docRef = doc(db, 'productos', id);
    getDoc(docRef).then(resp => {
      if (resp.exists()) setItem({ id: resp.id, ...resp.data() });
      else setItem(null);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!item) return <p>Producto no encontrado.</p>;

  return <ItemDetail item={item} />;
}
