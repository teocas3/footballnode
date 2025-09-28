import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ user, logout, cartCount }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            ⚽ Football Portal
          </Link>
          
          <nav className="nav">
            <ul className="nav-links">
              <li><Link to="/" className="nav-link">Home</Link></li>
              <li><Link to="/products" className="nav-link">Prodotti</Link></li>
            </ul>
            
            <div className="user-menu">
              <Link to="/cart" className="cart-icon">
                🛒
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>
              
              {user ? (
                <div className="user-info">
                  <span>Ciao, {user.name}!</span>
                  <button onClick={logout} className="logout-btn">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="auth-links">
                  <Link to="/login" className="btn btn-secondary">Login</Link>
                  <Link to="/register" className="btn btn-primary">Registrati</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
