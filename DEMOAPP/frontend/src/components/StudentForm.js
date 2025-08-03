import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputMask } from 'primereact/inputmask';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { QRCodeSVG } from 'qrcode.react';
import { Dialog } from 'primereact/dialog';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Divider } from 'primereact/divider';
import { AuthContext } from '../context/AuthContext';
import { getStudentById, createStudent, updateStudent, getStudentQrUrl } from '../services/studentService';

const StudentForm = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    studentId: '',
    email: '',
    phone: '',
    dateOfBirth: null,
    address: '',
    department: '',
    course: '',
    enrollmentYear: new Date().getFullYear(),
    profileImage: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [qrDialogVisible, setQrDialogVisible] = useState(false);
  const [qrUrl, setQrUrl] = useState('');
  
  const { showToast } = useContext(AuthContext);
  const navigate = useNavigate();

  const departments = [
    'Computer Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Engineering',
    'Business',
    'Arts',
    'Literature',
    'History'
  ];

  const courses = [
    'Bachelor of Science',
    'Bachelor of Arts',
    'Bachelor of Engineering',
    'Master of Science',
    'Master of Arts',
    'PhD'
  ];

  useEffect(() => {
    if (isEditMode) {
      loadStudent();
    }
  }, [id]);

  const loadStudent = async () => {
    setLoading(true);
    try {
      const student = await getStudentById(id);
      setFormData({
        ...student,
        dateOfBirth: student.dateOfBirth ? new Date(student.dateOfBirth) : null
      });
    } catch (error) {
      showToast('error', 'Error', error.message);
      navigate('/students');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDateChange = (e) => {
    setFormData(prev => ({
      ...prev,
      dateOfBirth: e.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      if (isEditMode) {
        await updateStudent(id, formData);
        showToast('success', 'Success', 'Student updated successfully');
      } else {
        await createStudent(formData);
        showToast('success', 'Success', 'Student created successfully');
      }
      navigate('/students');
    } catch (error) {
      setError(error.message);
      showToast('error', 'Error', error.message);
    } finally {
      setSaving(false);
    }
  };

  const generateQRCode = async () => {
    try {
      const qrData = await getStudentQrUrl(id);
      setQrUrl(qrData.qrUrl);
      setQrDialogVisible(true);
    } catch (error) {
      showToast('error', 'Error', error.message);
    }
  };

  const downloadQRCode = () => {
    const svg = document.querySelector('#qr-code svg');
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      
      const downloadLink = document.createElement('a');
      downloadLink.download = `qr-${formData.studentId}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <ProgressSpinner size="large" />
          <p className="loading-text">Loading student information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="student-form-page">
      <div className="student-form-container">
        <Card className="student-form-card">
          <div className="form-header">
            <div className="form-header-icon">
              <i className={`pi ${isEditMode ? 'pi-user-edit' : 'pi-user-plus'}`}></i>
            </div>
            <div className="form-header-content">
              <h1 className="form-title">{isEditMode ? 'Edit Student' : 'Add New Student'}</h1>
              <p className="form-subtitle">
                {isEditMode ? 'Update student information' : 'Create a new student profile'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="student-form">
            {/* Personal Information Section */}
            <div className="form-section">
              <div className="section-header">
                <i className="pi pi-user section-icon"></i>
                <h3 className="section-title">Personal Information</h3>
              </div>
              
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="firstName" className="form-label">
                    First Name <span className="required">*</span>
                  </label>
                  <InputText
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter first name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="lastName" className="form-label">
                    Last Name <span className="required">*</span>
                  </label>
                  <InputText
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter last name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="studentId" className="form-label">
                    Student ID
                  </label>
                  <InputText
                    id="studentId"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Auto-generated if empty"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <InputText
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="student@university.edu"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="phone" className="form-label">
                    Phone Number
                  </label>
                  <InputMask
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    mask="(999) 999-9999"
                    className="form-input"
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="dateOfBirth" className="form-label">
                    Date of Birth
                  </label>
                  <Calendar
                    id="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleDateChange}
                    dateFormat="mm/dd/yy"
                    className="form-input"
                    showIcon
                    placeholder="Select date"
                  />
                </div>
              </div>
            </div>

            <Divider />

            {/* Academic Information Section */}
            <div className="form-section">
              <div className="section-header">
                <i className="pi pi-graduation-cap section-icon"></i>
                <h3 className="section-title">Academic Information</h3>
              </div>
              
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="department" className="form-label">
                    Department
                  </label>
                  <Dropdown
                    id="department"
                    name="department"
                    value={formData.department}
                    options={departments}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Select Department"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="course" className="form-label">
                    Course
                  </label>
                  <Dropdown
                    id="course"
                    name="course"
                    value={formData.course}
                    options={courses}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Select Course"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enrollmentYear" className="form-label">
                    Enrollment Year
                  </label>
                  <InputText
                    id="enrollmentYear"
                    name="enrollmentYear"
                    type="number"
                    value={formData.enrollmentYear}
                    onChange={handleChange}
                    className="form-input"
                    min="2000"
                    max="2030"
                    placeholder="2024"
                  />
                </div>
              </div>
            </div>

            <Divider />

            {/* Address Section */}
            <div className="form-section">
              <div className="section-header">
                <i className="pi pi-map-marker section-icon"></i>
                <h3 className="section-title">Address Information</h3>
              </div>
              
              <div className="form-field full-width">
                <label htmlFor="address" className="form-label">
                  Address
                </label>
                <InputText
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter full address"
                />
              </div>
            </div>

            {error && (
              <Message 
                severity="error" 
                text={error}
                className="error-message"
              />
            )}

            <div className="form-actions">
              <Button
                type="submit"
                label={isEditMode ? 'Update Student' : 'Create Student'}
                icon="pi pi-check"
                loading={saving}
                className="submit-button"
              />
              <Button
                type="button"
                label="Cancel"
                icon="pi pi-times"
                className="cancel-button"
                onClick={() => navigate('/students')}
              />
              {isEditMode && (
                <Button
                  type="button"
                  label="Generate QR Code"
                  icon="pi pi-qrcode"
                  className="qr-button"
                  onClick={generateQRCode}
                />
              )}
            </div>
          </form>
        </Card>
      </div>

      <Dialog
        header={
          <div className="dialog-header">
            <i className="pi pi-qrcode"></i>
            <span>QR Code</span>
          </div>
        }
        visible={qrDialogVisible}
        onHide={() => setQrDialogVisible(false)}
        className="qr-dialog"
        footer={
          <div className="dialog-footer">
            <Button
              label="Download"
              icon="pi pi-download"
              className="download-button"
              onClick={downloadQRCode}
            />
            <Button
              label="Close"
              icon="pi pi-times"
              className="close-button"
              onClick={() => setQrDialogVisible(false)}
            />
          </div>
        }
      >
        <div className="qr-dialog-content">
          <div id="qr-code" className="qr-code-container">
            <QRCodeSVG value={qrUrl} size={200} />
          </div>
          <p className="qr-description">
            Scan this QR code to view the student profile
          </p>
        </div>
      </Dialog>
    </div>
  );
};

export default StudentForm; 