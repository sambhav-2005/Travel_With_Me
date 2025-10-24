import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Flights from './pages/Flights';
import './App.css';

function AppContent() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Check if we should show login modal from navigation state
    if (location.state?.showLoginModal) {
      setShowLoginModal(true);
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Don't show Navbar/Footer on signup, dashboard, and flights pages
  const hideNavAndFooter = ['/signup', '/dashboard', '/flights'].includes(location.pathname);

  // Expose function to open login modal globally
  useEffect(() => {
    const handleOpenLoginModal = () => setShowLoginModal(true);
    
    // Add event listener for login button clicks
    document.addEventListener('openLoginModal', handleOpenLoginModal);
    
    // Add click handler for login buttons
    const handleClick = (e) => {
      if (e.target.id === 'btn-log-in' || e.target.closest('#btn-log-in')) {
        e.stopPropagation();
        setShowLoginModal(true);
      }
    };
    
    document.addEventListener('click', handleClick, true);
    
    return () => {
      document.removeEventListener('openLoginModal', handleOpenLoginModal);
      document.removeEventListener('click', handleClick, true);
    };
  }, []);

  return (
    <div className="App">
      {!hideNavAndFooter && <Navbar />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/flights" element={<Flights />} />
      </Routes>
      
      {!hideNavAndFooter && <Footer />}
      
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
