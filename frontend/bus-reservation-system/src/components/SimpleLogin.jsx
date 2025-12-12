import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const SimpleLogin = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Demo credentials
      if ((username === 'admin' && password === 'admin123') || 
          (username === 'user' && password === 'user123')) {
        
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('username', username);
        localStorage.setItem('userRole', username === 'admin' ? 'ADMIN' : 'USER');
        
        setIsAuthenticated(true);
        toast.success(`Welcome ${username}!`);
        navigate('/dashboard');
      } else {
        toast.error('Invalid credentials. Try admin/admin123 or user/user123');
      }
    } catch (error) {
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg" style={{ width: '400px' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <h2 className="text-primary">
              <i className="bi bi-bus-front me-2"></i>
              Bus System
            </h2>
            <p className="text-muted">Sign in to continue</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 mb-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <div className="text-center mt-4">
              <p className="text-muted mb-2">Demo Credentials:</p>
              <div className="d-flex justify-content-center gap-3">
                <span className="badge bg-primary">
                  Admin: admin/admin123
                </span>
                <span className="badge bg-secondary">
                  User: user/user123
                </span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SimpleLogin;