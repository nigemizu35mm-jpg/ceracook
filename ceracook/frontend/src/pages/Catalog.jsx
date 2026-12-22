
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';

const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');

const productImages = [
  '/images/product-1.jpeg',
  '/images/product-2.jpeg',
];

export default function Catalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');

        if (!response.ok) return;

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error('Gagal mengambil katalog:', err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <section className="intro container">
        <p className="eyebrow">KATALOG</p>
        <h1>Banyak ukuran untuk dapur Anda.</h1>
        <p className="lead">
          Setiap oil pot dibentuk dan dibakar dengan tangan,
          dilengkapi saringan stainless steel yang bisa dilepas-pasang.
          Warna dan tekstur bisa sedikit berbeda dari satu produk
          ke produk lain.
        </p>
      </section>

      {products.map((p, i) => (
        <section
          key={p.id}
          className={`band ${i % 2 ? 'cream' : ''}`}
        >
          <article
            className={`container product ${i % 2 ? 'reverse' : ''}`}
          >
            <Photo
              src={productImages[i] || p.image}
              alt={p.name}
            />

            <div>
              <p className="eyebrow">PRODUK {i + 1}</p>
              <h2 className="big">{p.name}</h2>

              <p className="eyebrow">KAPASITAS</p>
              <p className="value">{p.capacity}</p>

              <p className="eyebrow">HARGA</p>
              <p className="value">{rupiah(p.price)}</p>

              <p className="desc">{p.description}</p>

              <Link to="/booking" className="btn">
                Booking Class
              </Link>
            </div>
          </article>
        </section>
      ))}
    </>
  );
}
