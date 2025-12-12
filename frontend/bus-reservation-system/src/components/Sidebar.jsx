import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const username = localStorage.getItem('username') || 'User';
  const userRole = localStorage.getItem('userRole') || 'USER';

  const menuItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard', roles: ['USER', 'ADMIN'] },
    { path: '/buses', icon: '🚌', label: 'View All Buses', roles: ['ADMIN'] },
    { path: '/routes', icon: '🗺️', label: 'View All Routes', roles: ['ADMIN'] },
    { path: '/schedules', icon: '📅', label: 'View All Schedules', roles: ['USER', 'ADMIN'] },
    { path: '/users', icon: '👥', label: 'View All Users', roles: ['ADMIN'] },
  ];

  // Filter menu items based on user role
  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(userRole)
  );

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {isOpen ? '◀' : '▶'}
        </button>
        {isOpen && (
          <div className="sidebar-title">
            <h2>🚌 BUS RESERVATION SYSTEM</h2>
          </div>
        )}
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {filteredMenuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`sidebar-link ${
                  location.pathname === item.path ? 'active' : ''
                }`}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {isOpen && <span className="sidebar-label">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {isOpen && (
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {username.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <p className="user-name">{username}</p>
              <p className="user-role">{userRole}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;