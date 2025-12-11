import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const ScheduleManagement = () => {
  const [schedules, setSchedules] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    busId: '',
    routeId: '',
    departureTime: '',
    fare: '',
    availableSeats: '',
  });

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      // Mock data - Replace with actual API call
      const mockSchedules = [
        { 
          id: 1, 
          busNumber: 'BUS001', 
          busName: 'Express Deluxe',
          origin: 'New York', 
          destination: 'Boston',
          departureTime: '2024-01-15 08:00',
          fare: 45.99,
          availableSeats: 15,
          totalSeats: 50
        },
        { 
          id: 2, 
          busNumber: 'BUS002', 
          busName: 'Comfort Travel',
          origin: 'Chicago', 
          destination: 'Detroit',
          departureTime: '2024-01-15 10:30',
          fare: 32.50,
          availableSeats: 22,
          totalSeats: 45
        },
        { 
          id: 3, 
          busNumber: 'BUS003', 
          busName: 'City Shuttle',
          origin: 'Los Angeles', 
          destination: 'San Francisco',
          departureTime: '2024-01-15 14:00',
          fare: 55.00,
          availableSeats: 8,
          totalSeats: 30
        },
      ];
      setSchedules(mockSchedules);
    } catch (error) {
      toast.error('Failed to fetch schedules');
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
    
    if (!formData.busId || !formData.routeId || !formData.departureTime || !formData.fare) {
      toast.error('Please fill all required fields');
      return;
    }

    // Add new schedule
    const newSchedule = {
      id: schedules.length + 1,
      busNumber: 'BUS00' + (schedules.length + 1),
      busName: 'New Bus',
      origin: 'City A',
      destination: 'City B',
      departureTime: formData.departureTime,
      fare: parseFloat(formData.fare),
      availableSeats: parseInt(formData.availableSeats) || 50,
      totalSeats: 50
    };
    
    setSchedules([...schedules, newSchedule]);
    toast.success('Schedule added successfully');
    resetForm();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      setSchedules(schedules.filter(schedule => schedule.id !== id));
      toast.success('Schedule deleted successfully');
    }
  };

  const resetForm = () => {
    setFormData({
      busId: '',
      routeId: '',
      departureTime: '',
      fare: '',
      availableSeats: '',
    });
    setShowForm(false);
  };

  const calculateOccupancy = (availableSeats, totalSeats) => {
    const occupied = totalSeats - availableSeats;
    return Math.round((occupied / totalSeats) * 100);
  };

  return (
    <div className="schedule-management">
      <div className="page-header">
        <h1>Schedule Management</h1>
        <p>Manage bus schedules and departure times</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Schedules List</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add New Schedule'}
          </button>
        </div>

        {showForm && (
          <div className="form-section">
            <h3>Add New Schedule</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Bus *</label>
                  <select
                    name="busId"
                    className="form-control"
                    value={formData.busId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Bus</option>
                    <option value="1">BUS001 - Express Deluxe</option>
                    <option value="2">BUS002 - Comfort Travel</option>
                    <option value="3">BUS003 - City Shuttle</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Route *</label>
                  <select
                    name="routeId"
                    className="form-control"
                    value={formData.routeId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Route</option>
                    <option value="1">New York → Boston</option>
                    <option value="2">Chicago → Detroit</option>
                    <option value="3">Los Angeles → San Francisco</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Departure Date & Time *</label>
                  <input
                    type="datetime-local"
                    name="departureTime"
                    className="form-control"
                    value={formData.departureTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Fare ($) *</label>
                  <input
                    type="number"
                    name="fare"
                    className="form-control"
                    value={formData.fare}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Available Seats</label>
                <input
                  type="number"
                  name="availableSeats"
                  className="form-control"
                  value={formData.availableSeats}
                  onChange={handleInputChange}
                  placeholder="Auto-calculated from bus capacity"
                  min="0"
                />
                <small className="form-text">Leave empty to use bus capacity</small>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-success">
                  Create Schedule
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
                <th>Bus Details</th>
                <th>Route</th>
                <th>Departure Time</th>
                <th>Fare</th>
                <th>Seats</th>
                <th>Occupancy</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((schedule) => {
                const occupancy = calculateOccupancy(schedule.availableSeats, schedule.totalSeats);
                return (
                  <tr key={schedule.id}>
                    <td>#{schedule.id}</td>
                    <td>
                      <div className="bus-details">
                        <strong>{schedule.busNumber}</strong>
                        <small>{schedule.busName}</small>
                      </div>
                    </td>
                    <td>
                      <div className="route-details">
                        <div className="route-from">{schedule.origin}</div>
                        <div className="route-arrow">→</div>
                        <div className="route-to">{schedule.destination}</div>
                      </div>
                    </td>
                    <td>
                      <div className="datetime-cell">
                        <div className="date">{schedule.departureTime.split(' ')[0]}</div>
                        <div className="time">{schedule.departureTime.split(' ')[1]}</div>
                      </div>
                    </td>
                    <td>
                      <div className="fare-cell">
                        ${schedule.fare.toFixed(2)}
                      </div>
                    </td>
                    <td>
                      <div className="seats-cell">
                        <div className="seats-info">
                          <span className="available">{schedule.availableSeats}</span>
                          <span className="separator">/</span>
                          <span className="total">{schedule.totalSeats}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="occupancy-cell">
                        <div className="occupancy-bar">
                          <div 
                            className="occupancy-fill"
                            style={{ width: `${occupancy}%` }}
                          ></div>
                        </div>
                        <span className="occupancy-percentage">{occupancy}%</span>
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn btn-primary btn-sm">
                          View Bookings
                        </button>
                        <button className="btn btn-secondary btn-sm">
                          Edit
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(schedule.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 15px;
        }
        
        .form-text {
          display: block;
          margin-top: 5px;
          font-size: 12px;
          color: #666;
        }
        
        .bus-details {
          display: flex;
          flex-direction: column;
        }
        
        .bus-details small {
          font-size: 12px;
          color: #666;
        }
        
        .route-details {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .route-from, .route-to {
          font-weight: 500;
        }
        
        .route-arrow {
          color: #666;
        }
        
        .datetime-cell {
          display: flex;
          flex-direction: column;
        }
        
        .date {
          font-size: 12px;
          color: #666;
        }
        
        .time {
          font-weight: 500;
        }
        
        .fare-cell {
          font-weight: 600;
          color: #28a745;
        }
        
        .seats-cell {
          font-family: monospace;
        }
        
        .seats-info .available {
          color: #28a745;
          font-weight: 600;
        }
        
        .seats-info .total {
          color: #666;
        }
        
        .seats-info .separator {
          color: #ccc;
          margin: 0 2px;
        }
        
export { default } from './ScheduleManagement';
          align-items: center;
          gap: 10px;
        }
        
        .occupancy-bar {
          flex: 1;
          height: 8px;
          background-color: #e9ecef;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .occupancy-fill {
          height: 100%;
          background-color: #007bff;
          border-radius: 4px;
          transition: width 0.3s ease;
        }
        
        .occupancy-percentage {
          font-size: 12px;
          font-weight: 600;
          min-width: 40px;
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

export { default } from './ScheduleManagement';