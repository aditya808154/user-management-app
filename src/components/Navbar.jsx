import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2><Link to="/">AdminPanel</Link></h2>
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Dashboard</Link>
        <Link to="/users" className={location.pathname === '/users' ? 'active' : ''}>All Users List</Link>
        <Link to="/add-user" className="btn-primary">+ Add New User</Link>
      </div>
    </nav>
  );
}