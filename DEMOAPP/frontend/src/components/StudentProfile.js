import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Card } from "primereact/card";
import { Tag } from "primereact/tag";
import { Button } from "primereact/button";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { QRCodeSVG } from "qrcode.react";
import { Divider } from "primereact/divider";
import {
  getStudentByStudentId,
  getStudentQrUrl,
} from "../services/studentService";

const StudentProfile = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  useEffect(() => {
    loadStudent();
  }, [studentId]);

  const loadStudent = async () => {
    try {
      const data = await getStudentByStudentId(studentId);
      setStudent(data);

      // Generate QR URL for this student
      const qrData = await getStudentQrUrl(data.id);
      setQrUrl(qrData.qrUrl);
    } catch (error) {
      setError("Student not found or QR code is invalid");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Not provided";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getDepartmentColor = (department) => {
    const colors = {
      "Computer Science": "blue",
      Mathematics: "green",
      Physics: "purple",
      Chemistry: "orange",
      Biology: "teal",
      Engineering: "red",
      Business: "indigo",
      Arts: "pink",
      Literature: "brown",
      History: "gray",
    };
    return colors[department] || "gray";
  };

  const downloadQRCode = () => {
    const svg = document.querySelector("#profile-qr-code svg");
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.download = `qr-${studentId}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <ProgressSpinner size="large" />
          <p className="loading-text">Loading student profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="student-profile-page">
        <div className="student-profile-container">
          <Card className="error-card">
            <div className="error-content">
              <div className="error-icon">
                <i className="pi pi-exclamation-triangle"></i>
              </div>
              <Message
                severity="error"
                text={error}
                className="error-message"
              />
              <Button
                label="Go Back"
                icon="pi pi-arrow-left"
                className="back-button"
                onClick={() => window.history.back()}
              />
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="student-profile-page">
      <div className="student-profile-container">
        <Card className="student-profile-card">
          {/* Header Section */}
          <div className="profile-header">
            <div className="profile-info">
              <div className="profile-avatar">
                <i className="pi pi-user"></i>
              </div>
              <div className="profile-details">
                <h1 className="profile-name">
                  {student.firstName} {student.lastName}
                </h1>
                <p className="profile-id">Student ID: {student.studentId}</p>
                <div className="profile-tags">
                  {student.department && (
                    <Tag
                      value={student.department}
                      severity={getDepartmentColor(student.department)}
                      className="department-tag"
                    />
                  )}
                  {student.course && (
                    <Tag value={student.course} severity="info" className="course-tag" />
                  )}
                </div>
              </div>
            </div>
            <div className="profile-qr">
              <div id="profile-qr-code" className="qr-code-container">
                <QRCodeSVG value={qrUrl} size={120} />
              </div>
              <Button
                label="Download QR"
                icon="pi pi-download"
                className="download-qr-button"
                onClick={downloadQRCode}
              />
            </div>
          </div>

          <Divider />

          {/* Personal Information Section */}
          <div className="profile-section">
            <div className="section-header">
              <i className="pi pi-user section-icon"></i>
              <h3 className="section-title">Personal Information</h3>
            </div>
            <div className="info-grid">
              <div className="info-item">
                <label className="info-label">Email Address</label>
                <p className="info-value">{student.email || "Not provided"}</p>
              </div>

              <div className="info-item">
                <label className="info-label">Phone Number</label>
                <p className="info-value">{student.phone || "Not provided"}</p>
              </div>

              <div className="info-item">
                <label className="info-label">Date of Birth</label>
                <p className="info-value">{formatDate(student.dateOfBirth)}</p>
              </div>

              <div className="info-item">
                <label className="info-label">Address</label>
                <p className="info-value">{student.address || "Not provided"}</p>
              </div>
            </div>
          </div>

          <Divider />

          {/* Academic Information Section */}
          <div className="profile-section">
            <div className="section-header">
              <i className="pi pi-graduation-cap section-icon"></i>
              <h3 className="section-title">Academic Information</h3>
            </div>
            <div className="info-grid">
              <div className="info-item">
                <label className="info-label">Department</label>
                <p className="info-value">
                  {student.department || "Not provided"}
                </p>
              </div>

              <div className="info-item">
                <label className="info-label">Course</label>
                <p className="info-value">{student.course || "Not provided"}</p>
              </div>

              <div className="info-item">
                <label className="info-label">Enrollment Year</label>
                <p className="info-value">
                  {student.enrollmentYear || "Not provided"}
                </p>
              </div>
            </div>
          </div>

          {/* Footer Section */}
          <div className="profile-footer">
            <div className="footer-content">
              <div className="footer-info">
                <i className="pi pi-qrcode"></i>
                <p>This profile was accessed via QR code scan</p>
              </div>
              <div className="footer-actions">
                <Button
                  label="Go Back"
                  icon="pi pi-arrow-left"
                  className="back-button"
                  onClick={() => window.history.back()}
                />
                <Button
                  label="Download QR Code"
                  icon="pi pi-download"
                  className="download-button"
                  onClick={downloadQRCode}
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StudentProfile;
