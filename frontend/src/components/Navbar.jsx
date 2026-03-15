import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">
          CourseHub
        </Link>
        <div className="nav-links">
          {user ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="text-muted">Welcome, {user.name}</span>
                <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '0.2rem 0.5rem', borderRadius: '12px', fontSize: '0.7rem', textTransform: 'capitalize' }}>{user.role}</span>
              </div>
              <button className="btn-secondary" onClick={logout} style={{ padding: '0.5rem 1rem' }}>
                Logout
              </button>
            </>

          ) : (
            <>
              <Link to="/login" className="btn-secondary" style={{padding: '0.5rem 1rem'}}>Login</Link>
              <Link to="/register" className="btn-primary" style={{padding: '0.5rem 1rem'}}>Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
