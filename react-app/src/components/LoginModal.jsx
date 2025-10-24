import React, { useEffect, useMemo, useState } from 'react';

function LoginModal({ open, onClose, onLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    if (!open) {
      setEmail('');
      setPassword('');
      setMessage('');
      setType('');
    }
  }, [open]);

  function handleLogin() {
    setMessage('');
    setType('');

    const raw = localStorage.getItem(email.trim());
    if (!raw) {
      setMessage('No account found with this email.');
      setType('error');
      return;
    }
    try {
      const user = JSON.parse(raw);
      if (user.password === password) {
        localStorage.setItem('loggedInUser', email.trim());
        setMessage('Login successful!');
        setType('success');
        onLoggedIn?.(email.trim());
        setTimeout(() => {
          onClose?.();
        }, 800);
      } else {
        setMessage('Incorrect password.');
        setType('error');
      }
    } catch {
      setMessage('Unexpected error. Try again.');
      setType('error');
    }
  }

  if (!open) return null;

  return (
    <div className="loginOverlay" id="login" onClick={(e) => { if (e.target.id === 'login') onClose?.(); }}>
      <div className="login">
        <span className="closeLogin" onClick={() => onClose?.()}>&times;</span>
        <img className="logo" src="/images/imag-logo-removebg-preview.png" alt="logo" />
        <h2>Welcome back!</h2>
        <label htmlFor="Email">Email address</label>
        <input id="user_email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="user_password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button id="enableLogin" onClick={handleLogin}>Login</button>
        <div id="login-message" className={`login-message ${type}`}>{message}</div>
        <p className="terms">
          By proceeding, you agree to our <a href="#">Terms of Use</a> and confirm you have read our <a href="#">Privacy and Cookie Statement</a>.
        </p>
      </div>
    </div>
  );
}

export default LoginModal;
