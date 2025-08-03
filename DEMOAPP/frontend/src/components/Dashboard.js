import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { DataView } from 'primereact/dataview';
import { Tag } from 'primereact/tag';
import { ProgressSpinner } from 'primereact/progressspinner';
import { AuthContext } from '../context/AuthContext';
import { getStudents } from '../services/studentService';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      showToast('error', 'Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const getDepartmentColor = (department) => {
    const colors = {
      'Computer Science': 'blue',
      'Mathematics': 'green',
      'Physics': 'purple',
      'Chemistry': 'orange',
      'Biology': 'teal'
    };
    return colors[department] || 'gray';
  };

  const studentTemplate = (student) => {
    return (
      <div className="student-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>
              {student.firstName} {student.lastName}
            </h3>
            <p style={{ margin: '0 0 4px 0', color: '#666' }}>
              <strong>ID:</strong> {student.studentId}
            </p>
            <p style={{ margin: '0 0 4px 0', color: '#666' }}>
              <strong>Email:</strong> {student.email}
            </p>
            <p style={{ margin: '0 0 8px 0', color: '#666' }}>
              <strong>Phone:</strong> {student.phone}
            </p>
            <Tag 
              value={student.department} 
              severity={getDepartmentColor(student.department)}
              style={{ marginRight: '8px' }}
            />
            <Tag 
              value={student.course} 
              severity="info"
            />
          </div>
          <div>
            <Button
              icon="pi pi-eye"
              className="p-button-text p-button-sm"
              onClick={() => navigate(`/student/${student.studentId}`)}
              tooltip="View Profile"
            />
            <Button
              icon="pi pi-qrcode"
              className="p-button-text p-button-sm"
              onClick={() => navigate(`/students/edit/${student.id}`)}
              tooltip="Generate QR Code"
            />
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <ProgressSpinner />
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>
          <i className="pi pi-home" style={{ marginRight: '8px' }}></i>
          Dashboard
        </h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <Card className="p-shadow-2">
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-users" style={{ fontSize: '2rem', color: '#007bff', marginBottom: '0.5rem' }}></i>
              <h3 style={{ margin: '0.5rem 0', color: '#333' }}>{students.length}</h3>
              <p style={{ margin: 0, color: '#666' }}>Total Students</p>
            </div>
          </Card>
          
          <Card className="p-shadow-2">
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-id-card" style={{ fontSize: '2rem', color: '#28a745', marginBottom: '0.5rem' }}></i>
              <h3 style={{ margin: '0.5rem 0', color: '#333' }}>Active</h3>
              <p style={{ margin: 0, color: '#666' }}>All Students Active</p>
            </div>
          </Card>
          
          <Card className="p-shadow-2">
            <div style={{ textAlign: 'center' }}>
              <i className="pi pi-qrcode" style={{ fontSize: '2rem', color: '#ffc107', marginBottom: '0.5rem' }}></i>
              <h3 style={{ margin: '0.5rem 0', color: '#333' }}>QR Ready</h3>
              <p style={{ margin: 0, color: '#666' }}>All Cards Generated</p>
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <Button
            label="Add New Student"
            icon="pi pi-plus"
            className="p-button-primary"
            onClick={() => navigate('/students/new')}
          />
          <Button
            label="View All Students"
            icon="pi pi-users"
            className="p-button-outlined"
            onClick={() => navigate('/students')}
          />
          <Button
            label="QR Scanner"
            icon="pi pi-qrcode"
            className="p-button-outlined"
            onClick={() => navigate('/scanner')}
          />
        </div>
      </div>

      <Card title="Recent Students" className="p-shadow-4">
        <DataView
          value={students.slice(0, 5)}
          layout="list"
          itemTemplate={studentTemplate}
          paginator
          rows={5}
          emptyMessage="No students found"
        />
      </Card>
    </div>
  );
};

export default Dashboard; 