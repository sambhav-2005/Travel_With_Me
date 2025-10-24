import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.name.trim().length === 0) {
      newErrors.name = 'This field cannot be left blank';
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(formData.phone)) {
      newErrors.phone = 'Enter a valid 10 digit phone number';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be atleast 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      try {
        signup(formData);
        setShowSuccess(true);
        setTimeout(() => {
          navigate('/', { state: { showLoginModal: true } });
        }, 2000);
      } catch (error) {
        setErrors({ email: error.message });
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="img">
          <img src="/images/logo-removebg-preview.png" alt="logo" />
        </div>
        <h2>Create new Account</h2>
        {showSuccess && (
          <div id="successMessage">
            <p>Sign up successful! Redirecting to login...</p>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          <small style={{ color: 'red' }}>{errors.name}</small>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          <small style={{ color: 'red' }}>{errors.email}</small>

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
          <small style={{ color: 'red' }}>{errors.phone}</small>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <small style={{ color: 'red' }}>{errors.password}</small>

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <small style={{ color: 'red' }}>{errors.confirmPassword}</small>

          <button type="submit">Sign Up</button>
          <a className="login-link" href="/">
            Already have an account? Sign in
          </a>
          <p className="terms">
            By proceeding, you agree to our <a href="#">Terms of Use</a> and confirm
            you have read our <a href="#">Privacy and Cookie Statement</a>.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
