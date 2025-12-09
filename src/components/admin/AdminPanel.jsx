import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import UsersTable from './UsersTable';
import BlogAdminPanel from './BlogAdminPanel';
import ManagePlaces from './ManagePlace';
import './Admin.css';

function AdminPanel({ setIsLoggedIn, places, setPlaces, blogs, setBlogs }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentAdmin');
    setIsLoggedIn(false);
    navigate('/login', { replace: true });
  };

  return (
    <div className="adminWrapper">
      <div className="sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li><Link to="/">🏠 Home</Link></li>
          <li><Link to="/admin">Dashboard</Link></li>
          <li><Link to="/admin/blogs">Manage Blogs</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
          <li><Link to="/admin/places">Manage Places</Link></li>
        </ul>
      </div>

      <div className="mainContent">
        <div className="header">
          <h1>Admin Panel</h1>
          <button onClick={handleLogout} className="logoutBtn">Logout</button>
        </div>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="blogs" element={<BlogAdminPanel blogs={blogs} setBlogs={setBlogs} />} />
          <Route path="users" element={<UsersTable />} />
          <Route path="places" element={<ManagePlaces places={places} setPlaces={setPlaces} />} />
        </Routes>
      </div>
    </div>
  );
}

export default AdminPanel;
