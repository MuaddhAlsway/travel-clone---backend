import { Link } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">AdminPanel</h2>
      <ul className="navLinks">
        <li><Link to="/admin">Dashboard</Link></li>
        <li><Link to="/admin/users">Users</Link></li>
        <li><Link to="/admin/blogs">Blogs</Link></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
