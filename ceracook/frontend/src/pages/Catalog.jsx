
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';

const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');

const products = [
  {
    id: 1,
    name: 'Oil Pot 500 ml',
    capacity: '500 ml',
    price: 250000,
    description:
      'Oil pot handmade dengan saringan stainless steel yang bisa dilepas-pasang.',
    image: '/images/product-1.jpeg',
  },
  {
    id: 2,
    name: 'Oil Pot 1000 ml',
    capacity: '1000 ml',
    price: 350000,
    description:
      'Oil pot handmade berkapasitas lebih besar, cocok untuk kebutuhan dapur sehari-hari.',
    image: '/images/product-2.jpeg',
  },
];

export default function Catalog() {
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
              src={p.image}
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
