
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero container">
        <div>
          <p className="eyebrow">OIL POT KERAMIK HANDMADE</p>
          <h1 className="display">CERACOOK</h1>
          <p className="tagline">Alat pilihan terbaik dapurmu!</p>
          <p className="lead">
            Oil pot keramik buatan tangan dengan saringan stainless steel
            yang bisa dilepas-pasang, minyak goreng di dapur Anda tetap
            bersih dan mudah disimpan.
          </p>

          <div className="actions">
            <Link to="/katalog" className="btn">Lihat Katalog</Link>
            <Link to="/booking" className="btn gold">Booking Class</Link>
          </div>
        </div>

        <div className="hero-media">
          <Photo
            src="/images/hero.jpeg"
            alt="Oil pot keramik Ceracook"
          />
          <span className="rings" aria-hidden="true" />
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="feature container">

        <div className="feature-media hero-media">
          <Photo
            src="/images/feature.jpeg"
            alt="Produk keramik handmade Ceracook"
          />
          
        </div>

        <div className="feature-box">
          <p className="eyebrow">
            SEDERHANA, KOKOH, DIBUAT UNTUK DIPAKAI SETIAP HARI
          </p>

          <h2>Bentuknya mengikuti fungsi sehari-hari.</h2>

          <p>
            Setiap oil pot dibentuk dan dipoles dengan tangan.
            Tidak ada bagian yang rumit, sehingga mudah dibersihkan
            dan tetap nyaman dipakai dari hari ke hari.
          </p>

          <Link to="/katalog" className="btn">Lihat Katalog</Link>
        </div>

      </section>
    </>
  );
}
