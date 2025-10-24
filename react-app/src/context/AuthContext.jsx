import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      const userData = JSON.parse(localStorage.getItem(loggedInUser));
      setUser({ email: loggedInUser, ...userData });
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const validUser = localStorage.getItem(email);
    if (!validUser) {
      throw new Error('No account found with this email.');
    }

    const userData = JSON.parse(validUser);
    if (userData.password !== password) {
      throw new Error('Incorrect password.');
    }

    localStorage.setItem('loggedInUser', email);
    setUser({ email, ...userData });
    return true;
  };

  const signup = (userData) => {
    const { email, password, name, phone } = userData;
    
    // Check if user already exists
    if (localStorage.getItem(email)) {
      throw new Error('An account with this email already exists.');
    }

    // Store user data
    localStorage.setItem(email, JSON.stringify({ name, email, phone, password }));
    return true;
  };

  const logout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
