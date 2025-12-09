import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Header.css';

function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loginStatus = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(loginStatus);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
  };

  return (
    <header className="header-container">
      <nav className="navHeader">
        <div className="logo">
          <Link to="/">MUTRAVEL</Link>
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Service</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/contactus">Contact</Link></li>
        </ul>

        <div className="admin">
          {!isLoggedIn ? (
            <>
              <Link to="/signup"><button>Sign Up</button></Link>
              {/* Pass state to login page for "user" login */}
              <Link to="/login" state={{ redirectTo: '/' }}>
                <button className="b1">Login</button>
              </Link>
            </>
          ) : (
            <div className="userAvatar">
              <span className="avatar">👤</span>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
