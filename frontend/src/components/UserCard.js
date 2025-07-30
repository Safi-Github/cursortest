import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { userAPI } from '../services/api';

const UserCard = () => {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUserWithQRCode();
  }, [id]);

  const fetchUserWithQRCode = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getUserWithQRCode(id);
      setUserData(response.data);
    } catch (err) {
      setError('Failed to fetch user data');
      console.error('Error fetching user:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!userData) return <div className="error-message">User not found</div>;

  const { user, qrCode } = userData;

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/">
          <button className="btn btn-secondary">← Back to Users</button>
        </Link>
      </div>
      
      <div className="user-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="user-info">
          <h2>{user.name}</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Position:</strong> {user.position}</p>
          <p><strong>Company:</strong> {user.company}</p>
          <p><strong>Address:</strong> {user.address}</p>
          
          <div style={{ marginTop: '20px' }}>
            <Link to={`/edit-user/${user.id}`}>
              <button className="btn">Edit User</button>
            </Link>
          </div>
        </div>
        
        <div className="qr-code">
          <h3>QR Code</h3>
          <img 
            src={qrCode} 
            alt={`QR Code for ${user.name}`}
            style={{ width: '200px', height: '200px' }}
          />
          <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
            Scan this QR code to view this user's information
          </p>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button 
          className="btn btn-secondary"
          onClick={() => window.print()}
        >
          Print Card
        </button>
      </div>
    </div>
  );
};

export default UserCard;