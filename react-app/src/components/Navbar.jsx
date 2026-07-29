import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const closeDropdowns = () => {
    setActiveDropdown(null);
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  return (
    <nav onClick={closeDropdowns}>
      <div className="navbar">
        <ul>
          <li>
            <Link to="/">
              <img src="/images/imag-logo-removebg-preview.png" alt="logo" />
            </Link>
          </li>
          <li
            className="capsule"
            onClick={(e) => {
              e.stopPropagation();
              toggleDropdown('discover');
            }}
          >
            Discover
            <ul className="drop-down" style={{ display: activeDropdown === 'discover' ? 'block' : 'none' }}>
              <li>Traveller's choice</li>
              <li>Travel Stories</li>
            </ul>
          </li>
          <li
            className="capsule"
            onClick={(e) => {
              e.stopPropagation();
              toggleDropdown('trips');
            }}
          >
            Trips
            <ul className="drop-down" style={{ display: activeDropdown === 'trips' ? 'block' : 'none' }}>
              <li>View my Trips</li>
              <li>Start a New Trip</li>
              <li>Book with us</li>
            </ul>
          </li>
          <li
            className="capsule"
            onClick={(e) => {
              e.stopPropagation();
              toggleDropdown('reviews');
            }}
          >
            Reviews
            <ul className="drop-down" style={{ display: activeDropdown === 'reviews' ? 'block' : 'none' }}>
              <li>Write a review</li>
              <li>Share a Trip</li>
              <li>Post photos</li>
              <li>Add a place</li>
            </ul>
          </li>
          <li className="capsule">More</li>
          <li>
            {user ? (
              <div className="user-dashboard">
                <button id="btn-user-dashboard" onClick={handleDashboardClick}>
                  <i className="fas fa-user"></i>
                </button>
                <span className="tooltip" id="greetMessage">
                  Hello, {user.name}
                </span>
              </div>
            ) : (
              <div id="auth-buttons">
                <button id="btn-log-in" onClick={(e) => {
                  e.stopPropagation();
                  document.getElementById('login-modal')?.showModal();
                }}>
                  Log in
                </button>
                <Link to="/signup">
                  <button id="btn-sign-up">Sign up</button>
                </Link>
              </div>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
