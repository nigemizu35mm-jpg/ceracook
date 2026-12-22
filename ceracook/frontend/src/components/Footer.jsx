import { Link } from 'react-router-dom';
import { links } from './links.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-logo">CERACOOK</p>
          <p>Oil pot keramik handmade dengan saringan stainless steel lepas-pasang. Dibuat di studio, dipakai di dapur.</p>
        </div>
        <div>
          <h4>HALAMAN</h4>
          {links.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </div>
        <div>
          <h4>KONTAK</h4>
          <span>Studio Ceracook</span>
          <span>Bandung, Indonesia</span>
          <span>Instagram: @ceracook_</span>
          <span>Email: ceracook@gmail.com</span>
        </div>
      </div>
      <div className="container copyright">© 2026 Ceracook. Semua hak dilindungi.</div>
    </footer>
  );
}
