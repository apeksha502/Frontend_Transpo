import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // Mock data - Replace with actual API call
      const mockUsers = [
        { id: 1, username: 'admin', email: 'admin@system.com', role: 'ADMIN', createdAt: '2024-01-01', status: 'Active' },
        { id: 2, username: 'john_doe', email: 'john@example.com', role: 'USER', createdAt: '2024-01-10', status: 'Active' },
        { id: 3, username: 'jane_smith', email: 'jane@example.com', role: 'USER', createdAt: '2024-01-12', status: 'Active' },
        { id: 4, username: 'bob_wilson', email: 'bob@example.com', role: 'USER', createdAt: '2024-01-05', status: 'Inactive' },
        { id: 5, username: 'alice_brown', email: 'alice@example.com', role: 'USER', createdAt: '2024-01-15', status: 'Active' },
      ];
      setUsers(mockUsers);
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
      toast.success('User role updated successfully');
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  const handleStatusToggle = async (userId) => {
    try {
      setUsers(users.map(user => 
        user.id === userId ? { 
          ...user, 
          status: user.status === 'Active' ? 'Inactive' : 'Active' 
        } : user
      ));
      toast.success('User status updated');
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="user-management">
      <div className="page-header">
        <h1>User Management</h1>
        <p>Manage system users and their permissions</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Users List</h2>
          <div className="filter-controls">
            <input
              type="text"
              placeholder="Search users..."
              className="form-control search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="form-control role-filter"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="USER">User</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>#{user.id}</td>
                  <td>
                    <div className="user-info-cell">
                      <div className="user-avatar-small">👤</div>
                      <span>{user.username}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      className="form-control role-select"
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    >
                      <option value="USER">User</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </td>
                  <td>
                    <span className={`status-badge status-${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>{user.createdAt}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className={`btn btn-sm ${user.status === 'Active' ? 'btn-warning' : 'btn-success'}`}
                        onClick={() => handleStatusToggle(user.id)}
                      >
                        {user.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="btn btn-secondary btn-sm">
                        Reset Password
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <div className="pagination-info">
            Showing {filteredUsers.length} of {users.length} users
          </div>
        </div>
      </div>

      <div className="stats-summary">
        <div className="stat-item">
          <h3>Total Users</h3>
          <div className="stat-value">{users.length}</div>
        </div>
        <div className="stat-item">
          <h3>Active Users</h3>
          <div className="stat-value">
            {users.filter(u => u.status === 'Active').length}
          </div>
        </div>
        <div className="stat-item">
          <h3>Admins</h3>
          <div className="stat-value">
            {users.filter(u => u.role === 'ADMIN').length}
          </div>
        </div>
      </div>

      <style jsx>{`
        .filter-controls {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        
        .search-input {
          width: 200px;
        }
        
        .role-filter {
          width: 150px;
        }
        
        .user-info-cell {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .user-avatar-small {
          width: 30px;
          height: 30px;
          background-color: #f0f0f0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .role-select {
          width: 100px;
          padding: 4px 8px;
        }
        
        .status-badge {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .status-active {
          background-color: #d4edda;
          color: #155724;
        }
        
        .status-inactive {
          background-color: #f8d7da;
          color: #721c24;
        }
        
        .table-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          border-top: 1px solid #dee2e6;
        }
        
        .stats-summary {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        
        .stat-item {
          background: white;
          border-radius: 8px;
          padding: 20px;
          text-align: center;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .stat-item h3 {
          font-size: 14px;
          color: #666;
          margin-bottom: 10px;
        }
        
        .stat-item .stat-value {
          font-size: 32px;
          font-weight: 700;
          color: #007bff;
        }
        
        .action-buttons {
          display: flex;
          gap: 5px;
          flex-wrap: wrap;
        }
        
        .btn-warning {
          background-color: #ffc107;
          color: #212529;
        }
        
        .btn-warning:hover {
          background-color: #e0a800;
        }
      `}</style>
    </div>
  );
};

export default UserManagement;