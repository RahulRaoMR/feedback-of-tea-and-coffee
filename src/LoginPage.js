import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from './services/auth';
import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    // Basic validation
    if (!formData.username || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const isAuthenticated = authService.login(formData.username, formData.password);
      
      if (isAuthenticated) {
        navigate('/home');
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('An error occurred during login');
      console.error('Login error:', err);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="logo-container">
          <img 
            src="/wolf-facs-2015.png"
            alt="Wolf Facs Logo" 
            className="logo" 
          />
        </div>
        <h2 className="login-title">LOGIN</h2>
        {error && <div className="error-message">{error}</div>}
        <form className="login-form" onSubmit={handleLogin}>
          <input 
            type="text" 
            name="username"
            placeholder="USER NAME" 
            value={formData.username}
            onChange={handleChange}
            className="login-input"
          />
          <input 
            type="password" 
            name="password"
            placeholder="PASSWORD" 
            value={formData.password}
            onChange={handleChange}
            className="login-input"
          />
          <button type="submit" className="submit-button">SUBMIT</button>
          
          <div className="separator">
            <span>OR</span>
          </div>
          
          <button 
            type="button" 
            className="create-account-button"
            onClick={() => navigate('/CreateAccountForm')}
          >
            CREATE ACCOUNT
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
