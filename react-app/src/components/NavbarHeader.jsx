import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoginModal from './LoginModal';

function NavbarHeader() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('default'); // 'default' | 'flights'
  const [loggedInEmail, setLoggedInEmail] = useState(null);
  const [greet, setGreet] = useState('Hello, User');
  const [showLogin, setShowLogin] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem('loggedInUser');
    setLoggedInEmail(email);
    if (email) {
      const raw = localStorage.getItem(email);
      try {
        const data = raw ? JSON.parse(raw) : null;
        if (data && data.name) setGreet(`Hello, ${data.name}`);
      } catch {}
    }

    if (localStorage.getItem('showLoginModal') === 'true') {
      setShowLogin(true);
      localStorage.removeItem('showLoginModal');
    }

    const handler = () => setShowLogin(true);
    window.addEventListener('show-login', handler);
    return () => window.removeEventListener('show-login', handler);
  }, []);

  function toggleMenu(name) {
    setOpenMenu((prev) => (prev === name ? null : name));
  }

  return (
    <>
      <nav>
        <div className="navbar">
          <ul>
            <li>
              <Link to="/"><img src="/images/imag-logo-removebg-preview.png" alt="logo" /></Link>
            </li>
            <li className="capsule" onClick={() => toggleMenu('discover')}>
              Discover
              <ul className="drop-down" style={{ display: openMenu === 'discover' ? 'block' : 'none' }}>
                <li>Traveller's choice</li>
                <li>Travel Stories</li>
              </ul>
            </li>
            <li className="capsule" onClick={() => toggleMenu('trips')}>
              Trips
              <ul className="drop-down" style={{ display: openMenu === 'trips' ? 'block' : 'none' }}>
                <li>View my Trips</li>
                <li>Start a New Trip</li>
                <li>Book with us</li>
              </ul>
            </li>
            <li className="capsule" onClick={() => toggleMenu('reviews')}>
              Reviews
              <ul className="drop-down" style={{ display: openMenu === 'reviews' ? 'block' : 'none' }}>
                <li>Write a review</li>
                <li>Share a Trip</li>
                <li>Post photos</li>
                <li>Add a place</li>
              </ul>
            </li>
            <li className="capsule">More</li>
            <li>
              {!loggedInEmail ? (
                <div id="auth-buttons">
                  <button
                    id="btn-log-in"
                    onClick={() => setShowLogin(true)}
                  >
                    Log in
                  </button>
                  <Link to="/signup"><button id="btn-sign-up">Sign up</button></Link>
                </div>
              ) : (
                <div className="user-dashboard" style={{ display: 'flex' }}>
                  <button id="btn-user-dashboard" onClick={() => navigate('/dashboard')}>
                    <i className="fas fa-user"></i>
                  </button>
                  <span className="tooltip" id="greetMessage">{greet}</span>
                </div>
              )}
            </li>
          </ul>
        </div>
      </nav>

      <section className="header">
        <h1 id="temp_text">{mode === 'flights' ? 'Find the best flight' : 'Where to?'}</h1>
        <div className="choices">
          <ul>
            <li className="underlined" onClick={() => setMode('default')}>
              <i className="fa fa-list" aria-hidden="true">&nbsp;</i>Search All
            </li>
            <li className="underlined" onClick={() => setMode('default')}>
              <i className="fa fa-bed" aria-hidden="true">&nbsp;</i>Hotels
            </li>
            <li className="underlined" onClick={() => setMode('default')}>
              <i className="fa fa-camera" aria-hidden="true">&nbsp;</i>Things to Do
            </li>
            <li className="underlined" onClick={() => setMode('default')}>
              <i className="fa fa-cutlery" aria-hidden="true">&nbsp;</i>Restaurants
            </li>
            <li className="underlined" onClick={() => setMode('flights')}>
              <i className="fa fa-plane" aria-hidden="true">&nbsp;</i>Flights
            </li>
            <li className="underlined" onClick={() => setMode('default')}>
              <i className="fa fa-home" aria-hidden="true">&nbsp;</i>Holiday Homes
            </li>
          </ul>
          {mode !== 'flights' ? (
            <div className="search-container default-search">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input id="search_element" type="text" name="search_bar" placeholder="Places to go, things to do, hotels..." />
              <button className="search-button" onClick={() => navigate('/flights')}>Search</button>
            </div>
          ) : (
            <div className="flights-container flights-search">
              <form onSubmit={(e) => { e.preventDefault(); navigate('/flights'); }}>
                <div className="input-group">
                  <i className="fas fa-plane-departure"></i>
                  <span className="fixed-text">&nbsp;From:</span>
                  <input type="text" className="input-placeholder" placeholder="Origin" />
                </div>
                <div className="input-group">
                  <i className="fas fa-plane-arrival"></i>
                  <span className="fixed-text">&nbsp;To:</span>
                  <input type="text" className="input-placeholder" placeholder="Destination" />
                </div>
                <div className="input-group">
                  <i className="fas fa-calendar-alt"></i>
                  <input type="text" className="input-placeholder" placeholder="\u00A01 Jan \u2192 10 Jan" />
                </div>
                <div className="input-group">
                  <i className="fas fa-user-friends"></i>
                  <input type="number" className="input-placeholder" placeholder="\u00A01 Traveler" />
                </div>
                <button type="submit" className="search-button" id="btn-src">Search</button>
              </form>
            </div>
          )}
        </div>
      </section>

      <LoginModal open={showLogin} onClose={() => setShowLogin(false)} onLoggedIn={(email) => setLoggedInEmail(email)} />
    </>
  );
}

export default NavbarHeader;
