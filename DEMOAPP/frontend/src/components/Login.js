import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { AuthContext } from '../context/AuthContext';
import { login } from '../services/authService';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login: authLogin, showToast } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userData = await login(formData.username, formData.password);
      authLogin(userData);
      showToast('success', 'Success', 'Login successful!');
      navigate('/');
    } catch (error) {
      setError(error.message);
      showToast('error', 'Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="login-container">
          <Card className="login-card">
            <div className="login-header">
              <div className="login-logo">
                <i className="pi pi-graduation-cap"></i>
              </div>
              <h1 className="login-title">Welcome Back</h1>
              <p className="login-subtitle">Sign in to access your student management dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  <i className="pi pi-user"></i>
                  Username
                </label>
                <InputText
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <i className="pi pi-lock"></i>
                  Password
                </label>
                <Password
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your password"
                  required
                  feedback={false}
                  toggleMask
                />
              </div>

              {error && (
                <Message 
                  severity="error" 
                  text={error} 
                  className="error-message"
                />
              )}

              <Button
                type="submit"
                label={loading ? "Signing In..." : "Sign In"}
                icon={loading ? "pi pi-spin pi-spinner" : "pi pi-sign-in"}
                loading={loading}
                className="login-button"
              />
            </form>

            <div className="login-demo">
              <div className="demo-header">
                <i className="pi pi-info-circle"></i>
                <span>Demo Credentials</span>
              </div>
              <div className="demo-credentials">
                <div className="demo-account">
                  <strong>Admin Account:</strong>
                  <span>admin / admin123</span>
                </div>
                <div className="demo-account">
                  <strong>User Account:</strong>
                  <span>user / user123</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login; 