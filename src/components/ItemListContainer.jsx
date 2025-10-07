
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import ItemList from './ItemList';
import Loader from './Loader';

export default function ItemListContainer(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    const itemsRef = collection(db, 'productos');
    const q = categoryId ? query(itemsRef, where('category', '==', categoryId)) : itemsRef;
    getDocs(q).then(resp => {
      setItems(resp.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }).finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <Loader />;
  if (!items.length) return <p>No hay productos en esta categoría.</p>;

  return <ItemList items={items} />;
}
