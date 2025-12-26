import React, { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const usernameRef = useRef(null); // Section 2.1: useRef for DOM ref [cite: 31, 294]
  const [formData, setFormData] = useState({ email: '', password: '' });

  useEffect(() => {
    usernameRef.current.focus(); // Section 8: Auto-focus on mount [cite: 205]
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value })); // Section 4.1: Unified state [cite: 73, 81]
  };

  const handleLogin = (e) => {
    e.preventDefault();
    login();
    navigate('/dashboard'); // Section 5.2: Programmatic navigation [cite: 103, 547, 548]
  };

  return (
    <div className="auth-wrap">
      <div className="card-container login-card">
        <h2>BlogDash Login</h2>
        <form onSubmit={handleLogin}>
          <input 
            ref={usernameRef} 
            name="username" 
            placeholder="Username (useRef Focus)" 
            required 
          />
          <input 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="Email (Controlled)" 
          />
          <input 
            name="password" 
            type="password" 
            value={formData.password} 
            onChange={handleChange} 
            placeholder="Password" 
          />
          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}