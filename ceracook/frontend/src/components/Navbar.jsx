import { Link, NavLink } from 'react-router-dom';
import { links } from './links.js';

export default function Navbar() {
  return (
    <header className="navbar container">
      <Link to="/" className="logo">CERACOOK</Link>
      <nav>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end>{label}</NavLink>
        ))}
        <Link to="/booking" className="btn">Booking Class</Link>
      </nav>
    </header>
  );
}
