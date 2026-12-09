import { Link, useLocation } from 'react-router-dom';
import { Home, Users, GraduationCap } from 'lucide-react';
import '../styles/navbar.css';

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <GraduationCap size={32} className="brand-icon" />
          <span className="brand-text">Student Management</span>
        </div>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              <Home size={20} />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/students" className={`nav-link ${isActive('/students')}`}>
              <Users size={20} />
              <span>Students</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
