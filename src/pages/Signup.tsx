import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  SignupContainer,
  Logo,
  Title,
  SuccessMessage,
  SignupForm,
  Input,
  ErrorMessage,
  SignupButton,
  LoginLink,
  Terms,
} from './Signup.styles';

const Signup: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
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

    const success = await signup({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
    });

    if (success) {
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } else {
      setErrors({ general: 'Sign up failed. Please try again.' });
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

  return (
    <SignupContainer>
      <Logo src="/images/logo-removebg-preview.png" alt="Travel With Me" />
      <Title>Create new Account</Title>
      
      {showSuccess && (
        <SuccessMessage>
          <p>Sign up successful! Redirecting to login...</p>
        </SuccessMessage>
      )}

      <SignupForm onSubmit={handleSubmit}>
        <Input
          name="name"
          type="text"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Your Name"
          required
        />
        {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}

        <Input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Email Address"
          required
        />
        {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}

        <Input
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Phone Number"
          required
        />
        {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}

        <Input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Password"
          required
        />
        {errors.password && <ErrorMessage>{errors.password}</ErrorMessage>}

        <Input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          placeholder="Confirm Password"
          required
        />
        {errors.confirmPassword && <ErrorMessage>{errors.confirmPassword}</ErrorMessage>}

        <SignupButton type="submit" disabled={isLoading}>
          {isLoading ? 'Creating Account...' : 'Sign Up'}
        </SignupButton>

        <LoginLink onClick={() => navigate('/')}>
          Already have an account? Sign in
        </LoginLink>

        {errors.general && <ErrorMessage>{errors.general}</ErrorMessage>}
      </SignupForm>

      <Terms>
        By proceeding, you agree to our <a href="#terms">Terms of Use</a> and confirm
        you have read our <a href="#privacy">Privacy and Cookie Statement</a>.
      </Terms>
    </SignupContainer>
  );
};

export default Signup;