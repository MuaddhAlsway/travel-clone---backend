import { useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentAdmin');
    setIsLoggedIn(false);
    navigate('/login', { replace: true }); // go to login page
  };

  return (
    <header className="header">
      <h3>MuTravel</h3>

      <div className="userSection">
        {isLoggedIn ? (
          <>
            <img
              src="https://via.placeholder.com/40"
              alt="User Avatar"
              className="avatar"
            />
            <button onClick={handleLogout} className="logoutBtn">
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={() => navigate('/signup')}>Sign Up</button>
            <button onClick={() => navigate('/login')}>Login</button>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
