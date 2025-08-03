import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toast } from 'primereact/toast';
import { ProgressSpinner } from 'primereact/progressspinner';

// Components
import Navbar from './components/Navbar';
import Login from './components/Login';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentProfile from './components/StudentProfile';
import QRScanner from './components/QRScanner';
import Dashboard from './components/Dashboard';

// Context
import { AuthContext } from './context/AuthContext';

// Services
import { checkAuthStatus } from './services/authService';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const userData = await checkAuthStatus(token);
          setUser(userData);
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('token', userData.token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  const showToast = (severity, summary, detail) => {
    toast.current.show({ severity, summary, detail });
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <ProgressSpinner />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, showToast }}>
      <Router>
        <div className="App">
          <Toast ref={toast} />
          <Navbar />
          <div className="main-container">
            <Routes>
              <Route 
                path="/login" 
                element={user ? <Navigate to="/" /> : <Login />} 
              />
              <Route 
                path="/" 
                element={user ? <Dashboard /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/students" 
                element={user ? <StudentList /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/students/new" 
                element={user ? <StudentForm /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/students/edit/:id" 
                element={user ? <StudentForm /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/student/:studentId" 
                element={<StudentProfile />} 
              />
              <Route 
                path="/scanner" 
                element={user ? <QRScanner /> : <Navigate to="/login" />} 
              />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App; 