import React, { createContext, useState } from 'react';

// 1. Create the Context (Section 6.2)
export const AuthContext = createContext(null);

// 2. Provide the Context (Section 6.2)
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  // The error occurred here because "React" was not defined for the JSX transform
  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};