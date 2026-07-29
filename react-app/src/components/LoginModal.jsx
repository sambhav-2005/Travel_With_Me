import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose }) => {
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleEmailLogin = () => {
    setShowEmailLogin(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    try {
      login(email, password);
      setMessage({ text: 'Login successful!', type: 'success' });
      setTimeout(() => {
        onClose();
        navigate('/');
      }, 1200);
    } catch (error) {
      setMessage({ text: error.message, type: 'error' });
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('loginOverlay')) {
      onClose();
      setShowEmailLogin(false);
      setMessage({ text: '', type: '' });
    }
  };

  return (
    <>
      {!showEmailLogin ? (
        <div className="overlay" onClick={handleOverlayClick}>
          <div className="modal">
            <span className="close" onClick={onClose}>&times;</span>
            <img className="logo" src="/images/imag-logo-removebg-preview.png" alt="logo" />
            <h2>Sign in to unlock the best of Travel With Me</h2>
            <button className="google-btn">
              <img src="/images/G_color_40x40.png" alt="Google" height="20px" />
              <span>Continue with Google</span>
            </button>
            <button className="email-btn" onClick={handleEmailLogin}>
              <i className="fas fa-envelope"></i>Continue with email
            </button>
            <p className="terms">
              By proceeding, you agree to our <a href="#">Terms of Use</a> and confirm
              you have read our <a href="#">Privacy and Cookie Statement</a>.
            </p>
          </div>
        </div>
      ) : (
        <div className="loginOverlay" onClick={handleOverlayClick}>
          <div className="login">
            <span className="closeLogin" onClick={() => {
              onClose();
              setShowEmailLogin(false);
            }}>&times;</span>
            <img className="logo" src="/images/imag-logo-removebg-preview.png" alt="logo" />
            <h2>Welcome back!</h2>
            <form onSubmit={handleLogin}>
              <label htmlFor="Email">Email address</label>
              <input
                id="user_email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label htmlFor="password">Password</label>
              <input
                id="user_password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" id="enableLogin">Login</button>
              {message.text && (
                <div className={`login-message ${message.type}`}>
                  {message.text}
                </div>
              )}
              <p className="terms">
                By proceeding, you agree to our <a href="#">Terms of Use</a> and confirm
                you have read our <a href="#">Privacy and Cookie Statement</a>.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginModal;
