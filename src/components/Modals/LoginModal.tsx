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
  LoginForm,
  Input,
  Label,
  LoginButton,
  Message,
} from './Modal.styles';

interface LoginModalProps {
  onClose: () => void;
  onSwitchToSignup: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onSwitchToSignup }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    const success = await login(email, password);
    if (success) {
      setMessage('Login successful!');
      setTimeout(() => {
        onClose();
        window.location.reload();
      }, 1000);
    } else {
      setMessage('Invalid email or password.');
    }
    setIsLoading(false);
  };

  const handleGoogleLogin = () => {
    // Implement Google login
    console.log('Google login clicked');
  };

  return (
    <ModalOverlay onClick={onClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <Logo src="/images/imag-logo-removebg-preview.png" alt="logo" />
        <Title>Welcome back!</Title>
        
        <LoginForm onSubmit={handleSubmit}>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          
          <LoginButton type="submit" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </LoginButton>
          
          {message && (
            <Message className={message.includes('successful') ? 'success' : 'error'}>
              {message}
            </Message>
          )}
        </LoginForm>

        <Terms>
          By proceeding, you agree to our <a href="#terms">Terms of Use</a> and confirm
          you have read our <a href="#privacy">Privacy and Cookie Statement</a>.
        </Terms>
      </Modal>
    </ModalOverlay>
  );
};

export default LoginModal;