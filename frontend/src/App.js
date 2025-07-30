import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';
import QRScanner from './components/QRScanner';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navigation">
          <div className="container">
            <h1>User Card App</h1>
            <div>
              <Link to="/">
                <button>Home</button>
              </Link>
              <Link to="/add-user">
                <button>Add User</button>
              </Link>
              <Link to="/scanner">
                <button>Scan QR</button>
              </Link>
            </div>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/user/:id" element={<UserCard />} />
            <Route path="/add-user" element={<UserForm />} />
            <Route path="/edit-user/:id" element={<UserForm />} />
            <Route path="/scanner" element={<QRScanner />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;