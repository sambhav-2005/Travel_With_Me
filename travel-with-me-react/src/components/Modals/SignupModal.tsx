import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  ModalOverlay,
  Modal,
  CloseButton,
  Logo,
  Title,
  GoogleButton,
  EmailButton,
  Terms,
  SignupForm,
  Input,
  Label,
  SignupButton,
  Message,
  LoginLink,
} from './Modal.styles';

interface SignupModalProps {
  onClose: () => void;
  onSwitchToLogin: () => void;
}

const SignupModal: React.FC<SignupModalProps> = ({ onClose, onSwitchToLogin }) => {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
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
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setMessage('');

    const success = await signup({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });

    if (success) {
      setMessage('Sign up successful! Redirecting to login...');
      setTimeout(() => {
        onClose();
        onSwitchToLogin();
      }, 2000);
    } else {
      setMessage('Sign up failed. Please try again.');
    }
    setIsLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleGoogleSignup = () => {
    // Implement Google signup
    console.log('Google signup clicked');
  };

  return (
    <ModalOverlay onClick={onClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <Logo src="/images/imag-logo-removebg-preview.png" alt="logo" />
        <Title>Sign in to unlock the best of Travel With Me</Title>
        
        <GoogleButton onClick={handleGoogleSignup}>
          <img src="/images/G_color_40x40.png" alt="Google" height="20px" />
          <span>Continue with Google</span>
        </GoogleButton>
        
        <EmailButton onClick={onSwitchToLogin}>
          <i className="fas fa-envelope"></i>
          Continue with email
        </EmailButton>

        <SignupForm onSubmit={handleSubmit}>
          <Label htmlFor="name">Your Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Your Name"
            required
          />
          {errors.name && <Message className="error">{errors.name}</Message>}

          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Email Address"
            required
          />
          {errors.email && <Message className="error">{errors.email}</Message>}

          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Phone Number"
            required
          />
          {errors.phone && <Message className="error">{errors.phone}</Message>}

          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Password"
            required
          />
          {errors.password && <Message className="error">{errors.password}</Message>}

          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            placeholder="Confirm Password"
            required
          />
          {errors.confirmPassword && <Message className="error">{errors.confirmPassword}</Message>}

          <SignupButton type="submit" disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </SignupButton>

          <LoginLink onClick={onSwitchToLogin}>
            Already have an account? Sign in
          </LoginLink>

          {message && (
            <Message className={message.includes('successful') ? 'success' : 'error'}>
              {message}
            </Message>
          )}
        </SignupForm>

        <Terms>
          By proceeding, you agree to our <a href="#terms">Terms of Use</a> and confirm
          you have read our <a href="#privacy">Privacy and Cookie Statement</a>.
        </Terms>
      </Modal>
    </ModalOverlay>
  );
};

export default SignupModal;