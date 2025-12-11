import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const BusManagement = () => {
  const [buses, setBuses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    busNumber: '',
    busName: '',
    totalSeats: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchBuses();
  }, []);

  const fetchBuses = async () => {
    try {
      // Mock data - Replace with actual API call
      const mockBuses = [
        { id: 1, busNumber: 'BUS001', busName: 'Express Deluxe', totalSeats: 50 },
        { id: 2, busNumber: 'BUS002', busName: 'Comfort Travel', totalSeats: 45 },
        { id: 3, busNumber: 'BUS003', busName: 'City Shuttle', totalSeats: 30 },
        { id: 4, busNumber: 'BUS004', busName: 'Luxury Coach', totalSeats: 40 },
        { id: 5, busNumber: 'BUS005', busName: 'Economy Express', totalSeats: 35 },
      ];
      setBuses(mockBuses);
    } catch (error) {
      toast.error('Failed to fetch buses');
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
    
    // Validate form
    if (!formData.busNumber || !formData.busName || !formData.totalSeats) {
      toast.error('Please fill all fields');
      return;
    }

    if (editingId) {
      // Update existing bus
      setBuses(buses.map(bus => 
        bus.id === editingId ? { ...bus, ...formData } : bus
      ));
      toast.success('Bus updated successfully');
    } else {
      // Add new bus
      const newBus = {
        id: buses.length + 1,
        ...formData,
        totalSeats: parseInt(formData.totalSeats)
      };
      setBuses([...buses, newBus]);
      toast.success('Bus added successfully');
    }

    resetForm();
  };

  const handleEdit = (bus) => {
    setFormData({
      busNumber: bus.busNumber,
      busName: bus.busName,
      totalSeats: bus.totalSeats.toString(),
    });
    setEditingId(bus.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this bus?')) {
      setBuses(buses.filter(bus => bus.id !== id));
      toast.success('Bus deleted successfully');
    }
  };

  const resetForm = () => {
    setFormData({
      busNumber: '',
      busName: '',
      totalSeats: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="bus-management">
      <div className="page-header">
        <h1>Bus Management</h1>
        <p>Manage your fleet of buses</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Buses List</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add New Bus'}
          </button>
        </div>

        {showForm && (
          <div className="form-section">
            <h3>{editingId ? 'Edit Bus' : 'Add New Bus'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Bus Number *</label>
                <input
                  type="text"
                  name="busNumber"
                  className="form-control"
                  value={formData.busNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., BUS001"
                />
              </div>

              <div className="form-group">
                <label>Bus Name *</label>
                <input
                  type="text"
                  name="busName"
                  className="form-control"
                  value={formData.busName}
                  onChange={handleInputChange}
                  placeholder="e.g., Express Deluxe"
                />
              </div>

              <div className="form-group">
                <label>Total Seats *</label>
                <input
                  type="number"
                  name="totalSeats"
                  className="form-control"
                  value={formData.totalSeats}
                  onChange={handleInputChange}
                  placeholder="e.g., 50"
                  min="1"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-success">
                  {editingId ? 'Update Bus' : 'Add Bus'}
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
                <th>Bus Number</th>
                <th>Bus Name</th>
                <th>Total Seats</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((bus) => (
                <tr key={bus.id}>
                  <td>#{bus.id}</td>
                  <td>{bus.busNumber}</td>
                  <td>{bus.busName}</td>
                  <td>{bus.totalSeats}</td>
                  <td>
                    <span className="status-badge status-active">
                      Active
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleEdit(bus)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(bus.id)}
                      >
                        Delete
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
        }
      `}</style>
    </div>
  );
};

export default BusManagement;