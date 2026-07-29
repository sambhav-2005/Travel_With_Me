import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Dashboard</h2>
        <ul>
          <li><i className="fas fa-user"></i> Profile</li>
          <li><i className="fas fa-suitcase-rolling"></i> My Trips</li>
          <li><i className="fas fa-star"></i> Reviews</li>
          <li><i className="fas fa-cog"></i> Settings</li>
          <li onClick={handleLogout}><i className="fas fa-sign-out-alt"></i> Logout</li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
          <h1>Welcome, <span id="dashboardUser">{user.name}</span></h1>
        </header>

        <section className="cards">
          <div className="card">
            <i className="fas fa-map"></i>
            <h3>Plan a Trip</h3>
            <p>Create and organize your upcoming adventures.</p>
          </div>
          <div className="card">
            <i className="fas fa-heart"></i>
            <h3>Saved Places</h3>
            <p>Check out your favorite destinations.</p>
          </div>
          <div className="card">
            <i className="fas fa-comment"></i>
            <h3>Write a Review</h3>
            <p>Share your travel experiences with others.</p>
          </div>
        </section>

        <section className="travel-history">
          <h2>Travel History</h2>
          <div className="history-list">
            <div className="history-card">
              <img src="/images/paris.jpg" alt="Paris" />
              <div>
                <h3>Paris, France</h3>
                <p>Visited: June 2023</p>
              </div>
            </div>
            <div className="history-card">
              <img src="/images/dubai.jpg" alt="Dubai" />
              <div>
                <h3>Dubai, UAE</h3>
                <p>Visited: December 2023</p>
              </div>
            </div>
            <div className="history-card">
              <img src="/images/goa.jpg" alt="Goa" />
              <div>
                <h3>Goa, India</h3>
                <p>Visited: March 2024</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
