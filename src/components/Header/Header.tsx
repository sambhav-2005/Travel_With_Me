import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  HeaderContainer,
  Navbar,
  Logo,
  NavList,
  NavItem,
  Dropdown,
  AuthButtons,
  UserDashboard,
  Tooltip,
} from './Header.styles';
import LoginModal from '../Modals/LoginModal';
import SignupModal from '../Modals/SignupModal';

const Header: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);

  const handleDropdownToggle = (dropdownName: string) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const handleLogout = () => {
    logout();
    setActiveDropdown(null);
  };

  return (
    <>
      <HeaderContainer>
        <Navbar>
          <NavList>
            <NavItem>
              <Link to="/">
                <Logo src="/images/imag-logo-removebg-preview.png" alt="Travel With Me" />
              </Link>
            </NavItem>

            <NavItem
              className="capsule"
              onClick={() => handleDropdownToggle('discover')}
            >
              Discover
              <Dropdown className={activeDropdown === 'discover' ? 'active' : ''}>
                <li>Traveller's choice</li>
                <li>Travel Stories</li>
              </Dropdown>
            </NavItem>

            <NavItem
              className="capsule"
              onClick={() => handleDropdownToggle('trips')}
            >
              Trips
              <Dropdown className={activeDropdown === 'trips' ? 'active' : ''}>
                <li>View my Trips</li>
                <li>Start a New Trip</li>
                <li>Book with us</li>
              </Dropdown>
            </NavItem>

            <NavItem
              className="capsule"
              onClick={() => handleDropdownToggle('reviews')}
            >
              Reviews
              <Dropdown className={activeDropdown === 'reviews' ? 'active' : ''}>
                <li>Write a review</li>
                <li>Share a Trip</li>
                <li>Post photos</li>
                <li>Add a place</li>
              </Dropdown>
            </NavItem>

            <NavItem className="capsule">More</NavItem>

            <NavItem>
              {isAuthenticated ? (
                <UserDashboard>
                  <button onClick={() => window.location.href = '/dashboard'}>
                    <i className="fas fa-user"></i>
                  </button>
                  <Tooltip>Hello, {user?.name}</Tooltip>
                </UserDashboard>
              ) : (
                <AuthButtons>
                  <button onClick={() => setShowLoginModal(true)}>Log in</button>
                  <button onClick={() => setShowSignupModal(true)}>Sign up</button>
                </AuthButtons>
              )}
            </NavItem>
          </NavList>
        </Navbar>
      </HeaderContainer>

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onSwitchToSignup={() => {
            setShowLoginModal(false);
            setShowSignupModal(true);
          }}
        />
      )}

      {showSignupModal && (
        <SignupModal
          onClose={() => setShowSignupModal(false)}
          onSwitchToLogin={() => {
            setShowSignupModal(false);
            setShowLoginModal(true);
          }}
        />
      )}
    </>
  );
};

export default Header;