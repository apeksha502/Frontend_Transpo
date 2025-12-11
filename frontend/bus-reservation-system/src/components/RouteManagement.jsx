import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const RouteManagement = () => {
  const [routes, setRoutes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
  });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      // Mock data - Replace with actual API call
      const mockRoutes = [
        { id: 1, origin: 'New York', destination: 'Boston', distance: '215 miles' },
        { id: 2, origin: 'Chicago', destination: 'Detroit', distance: '282 miles' },
        { id: 3, origin: 'Los Angeles', destination: 'San Francisco', distance: '382 miles' },
        { id: 4, origin: 'Miami', destination: 'Orlando', distance: '235 miles' },
        { id: 5, origin: 'Seattle', destination: 'Portland', distance: '173 miles' },
      ];
      setRoutes(mockRoutes);
    } catch (error) {
      toast.error('Failed to fetch routes');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.origin || !formData.destination) {
      toast.error('Please fill all fields');
      return;
    }

    if (editingId) {
      // Update route
      setRoutes(routes.map(route => 
        route.id === editingId ? { ...route, ...formData } : route
      ));
      toast.success('Route updated successfully');
    } else {
      // Add new route
      const newRoute = {
        id: routes.length + 1,
        ...formData,
        distance: 'Calculating...'
      };
      setRoutes([...routes, newRoute]);
      toast.success('Route added successfully');
    }

    resetForm();
  };

  const handleEdit = (route) => {
    setFormData({
      origin: route.origin,
      destination: route.destination,
    });
    setEditingId(route.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this route?')) {
      setRoutes(routes.filter(route => route.id !== id));
      toast.success('Route deleted successfully');
    }
  };

  const resetForm = () => {
    setFormData({
      origin: '',
      destination: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="route-management">
      <div className="page-header">
        <h1>Route Management</h1>
        <p>Manage bus routes and destinations</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Routes List</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add New Route'}
          </button>
        </div>

        {showForm && (
          <div className="form-section">
            <h3>{editingId ? 'Edit Route' : 'Add New Route'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Origin City *</label>
                <input
                  type="text"
                  name="origin"
                  className="form-control"
                  value={formData.origin}
                  onChange={handleInputChange}
                  placeholder="e.g., New York"
                />
              </div>

              <div className="form-group">
                <label>Destination City *</label>
                <input
                  type="text"
                  name="destination"
                  className="form-control"
                  value={formData.destination}
                  onChange={handleInputChange}
                  placeholder="e.g., Boston"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-success">
                  {editingId ? 'Update Route' : 'Add Route'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Distance</th>
                <th>Active Schedules</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.id}>
                  <td>#{route.id}</td>
                  <td>{route.origin}</td>
                  <td>{route.destination}</td>
                  <td>{route.distance}</td>
                  <td>
                    <span className="schedule-count">3</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleEdit(route)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(route.id)}
                      >
                        Delete
                      </button>
                      <button className="btn btn-primary btn-sm" onClick={() => navigate(`/schedules?routeId=${route.id}`)}>
                        View Schedules
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .schedule-count {
          background-color: #007bff;
          color: white;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .form-section {
          background-color: #f8f9fa;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 20px;
        }
        
        .form-section h3 {
          margin-bottom: 20px;
          color: #333;
        }
        
        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }
        
        .action-buttons {
          display: flex;
          gap: 5px;
          flex-wrap: wrap;
        }
      `}</style>
    </div>
  );
};

export default RouteManagement;