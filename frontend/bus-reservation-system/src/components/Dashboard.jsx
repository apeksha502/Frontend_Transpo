import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBuses: 0,
    totalRoutes: 0,
    totalUsers: 0,
    activeReservations: 0,
    totalSchedules: 0,
    availableSeats: 0,
  });

  const [recentReservations, setRecentReservations] = useState([]);

  useEffect(() => {
    // Fetch dashboard data from API
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Mock data - Replace with actual API calls
      setStats({
        totalBuses: 24,
        totalRoutes: 12,
        totalUsers: 156,
        activeReservations: 89,
        totalSchedules: 48,
        availableSeats: 320,
      });

      setRecentReservations([
        { id: 1, passengerName: 'John Doe', route: 'New York to Boston', date: '2024-01-15', status: 'Confirmed' },
        { id: 2, passengerName: 'Jane Smith', route: 'Chicago to Detroit', date: '2024-01-14', status: 'Pending' },
        { id: 3, passengerName: 'Bob Johnson', route: 'Miami to Orlando', date: '2024-01-13', status: 'Confirmed' },
        { id: 4, passengerName: 'Alice Brown', route: 'Los Angeles to San Francisco', date: '2024-01-12', status: 'Cancelled' },
        { id: 5, passengerName: 'Charlie Wilson', route: 'Seattle to Portland', date: '2024-01-11', status: 'Confirmed' },
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to Bus Reservation System Administration</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Buses</h3>
          <div className="stat-value">{stats.totalBuses}</div>
          <div className="stat-change">+2 this month</div>
        </div>

        <div className="stat-card">
          <h3>Total Routes</h3>
          <div className="stat-value">{stats.totalRoutes}</div>
          <div className="stat-change">+1 this month</div>
        </div>

        <div className="stat-card">
          <h3>Total Users</h3>
          <div className="stat-value">{stats.totalUsers}</div>
          <div className="stat-change">+12 this week</div>
        </div>

        <div className="stat-card">
          <h3>Active Reservations</h3>
          <div className="stat-value">{stats.activeReservations}</div>
          <div className="stat-change">+8 today</div>
        </div>

        <div className="stat-card">
          <h3>Total Schedules</h3>
          <div className="stat-value">{stats.totalSchedules}</div>
          <div className="stat-change">+5 this week</div>
        </div>

        <div className="stat-card">
          <h3>Available Seats</h3>
          <div className="stat-value">{stats.availableSeats}</div>
          <div className="stat-change">48% occupancy</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Recent Reservations</h2>
          <Link to="/reservations" className="btn btn-primary">
            View All
          </Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Passenger Name</th>
                <th>Route</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentReservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>#{reservation.id}</td>
                  <td>{reservation.passengerName}</td>
                  <td>{reservation.route}</td>
                  <td>{reservation.date}</td>
                  <td>
                    <span className={`status-badge status-${reservation.status.toLowerCase()}`}>
                      {reservation.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-secondary btn-sm">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <Link to="/buses" className="btn btn-primary">
            🚌 Manage Buses
          </Link>
          <Link to="/routes" className="btn btn-primary">
            🗺️ Manage Routes
          </Link>
          <Link to="/schedules" className="btn btn-primary">
            📅 Manage Schedules
          </Link>
          <button className="btn btn-success">
            📊 Generate Report
          </button>
        </div>
      </div>

      <style jsx>{`
        .quick-actions {
          margin-top: 30px;
        }
        
        .quick-actions h2 {
          margin-bottom: 15px;
          color: #333;
        }
        
        .action-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        
        .status-badge {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .status-confirmed {
          background-color: #d4edda;
          color: #155724;
        }
        
        .status-pending {
          background-color: #fff3cd;
          color: #856404;
        }
        
        .status-cancelled {
          background-color: #f8d7da;
          color: #721c24;
        }
        
        .btn-sm {
          padding: 4px 8px;
          font-size: 12px;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;