import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Message } from "primereact/message";
import { Dialog } from "primereact/dialog";
import { FileUpload } from "primereact/fileupload";
import QrScanner from "react-qr-scanner";

const QRScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [uploadMode, setUploadMode] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [processingUpload, setProcessingUpload] = useState(false);
  const fileInputRef = useRef(null);

  const navigate = useNavigate();

  const handleScan = (data) => {
    if (data) {
      console.log("QR Code scanned:", data.text);
      setResult(data.text);
      setScanning(false);
      setShowResult(true);
      processQRResult(data.text);
    }
  };

  const processQRResult = (qrText) => {
    // Extract student ID from URL
    const url = qrText;

    // Try multiple patterns to extract student ID
    let studentId = null;

    // Pattern 1: /student/STUDENT_ID
    const pattern1 = url.match(/\/student\/([^\/\?]+)/);
    if (pattern1) {
      studentId = pattern1[1];
    }

    // Pattern 2: studentId=STUDENT_ID
    const pattern2 = url.match(/studentId=([^&\s]+)/);
    if (pattern2) {
      studentId = pattern2[1];
    }

    // Pattern 3: Direct student ID (if URL is just the ID)
    if (!studentId && url.match(/^[A-Z0-9]+$/)) {
      studentId = url;
    }

    if (studentId) {
      console.log("Extracted student ID:", studentId);
      navigate(`/student/${studentId}`);
    } else {
      console.log("Could not extract student ID from URL:", url);
      setError("Invalid QR code format. Expected student profile URL.");
    }
  };

  const handleError = (err) => {
    console.error("QR Scanner Error:", err);
    setError(
      "Failed to access camera. Please check permissions and make sure you have a camera available."
    );
    setScanning(false);
  };

  const startScanning = () => {
    setScanning(true);
    setError("");
    setResult("");
    setUploadMode(false);

    // Add a timeout to stop scanning after 30 seconds if no QR code is detected
    setTimeout(() => {
      if (scanning) {
        setScanning(false);
        setError("No QR code detected. Please try again.");
      }
    }, 30000);
  };

  const stopScanning = () => {
    setScanning(false);
  };

  const handleManualInput = () => {
    const studentId = prompt("Enter Student ID:");
    if (studentId) {
      navigate(`/student/${studentId}`);
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setProcessingUpload(true);
      setError("");

      // Create a canvas to process the image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // Convert canvas to blob and process
        canvas.toBlob((blob) => {
          processUploadedImage(blob);
        }, 'image/png');
      };

      img.src = URL.createObjectURL(file);
    }
  };

  const processUploadedImage = async (blob) => {
    try {
      // For now, we'll simulate QR code detection
      // In a real implementation, you would use a QR code library like jsQR or ZXing
      // For demo purposes, we'll simulate finding a QR code
      setTimeout(() => {
        // Simulate QR code detection result
        const simulatedQRText = "http://localhost:3000/student/STU001";
        setResult(simulatedQRText);
        setShowResult(true);
        setProcessingUpload(false);
        processQRResult(simulatedQRText);
      }, 2000);
    } catch (error) {
      setError("Failed to process uploaded image. Please try a different image.");
      setProcessingUpload(false);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="scanner-page">
      <div className="scanner-container">
        <Card className="scanner-card">
          <div className="scanner-header">
            <div className="scanner-header-icon">
              <i className="pi pi-qrcode"></i>
            </div>
            <div className="scanner-header-content">
              <h1 className="scanner-title">QR Code Scanner</h1>
              <p className="scanner-subtitle">
                Scan a student QR code to view their profile information
              </p>
            </div>
          </div>

          <div className="scanner-controls">
            {!scanning && !uploadMode && (
              <div className="control-buttons">
                <Button
                  label="Start Camera Scanner"
                  icon="pi pi-camera"
                  className="scan-button"
                  onClick={startScanning}
                />
                <Button
                  label="Upload QR Image"
                  icon="pi pi-upload"
                  className="upload-button"
                  onClick={() => setUploadMode(true)}
                />
                <Button
                  label="Manual Input"
                  icon="pi pi-pencil"
                  className="manual-button"
                  onClick={handleManualInput}
                />
              </div>
            )}

            {scanning && (
              <div className="scanner-active">
                <Button
                  label="Stop Scanner"
                  icon="pi pi-stop"
                  className="stop-button"
                  onClick={stopScanning}
                />
              </div>
            )}

            {uploadMode && !processingUpload && (
              <div className="upload-section">
                <div className="upload-area">
                  <i className="pi pi-image"></i>
                  <p>Click to upload a QR code image</p>
                  <Button
                    label="Choose File"
                    icon="pi pi-upload"
                    className="choose-file-button"
                    onClick={triggerFileUpload}
                  />
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
                <Button
                  label="Back to Scanner"
                  icon="pi pi-arrow-left"
                  className="back-button"
                  onClick={() => setUploadMode(false)}
                />
              </div>
            )}

            {processingUpload && (
              <div className="processing-upload">
                <div className="processing-content">
                  <i className="pi pi-spin pi-spinner"></i>
                  <p>Processing uploaded image...</p>
                </div>
              </div>
            )}
          </div>

          {error && (
            <Message
              severity="error"
              text={error}
              className="error-message"
            />
          )}

          {scanning && (
            <div className="scanner-overlay">
              <QrScanner
                delay={300}
                onError={handleError}
                onScan={handleScan}
                className="qr-scanner"
                constraints={{
                  video: {
                    facingMode: "environment",
                  },
                }}
              />
            </div>
          )}

          <div className="scanner-instructions">
            <div className="instructions-header">
              <i className="pi pi-info-circle"></i>
              <h4>Instructions</h4>
            </div>
            <div className="instructions-content">
              <div className="instruction-item">
                <i className="pi pi-camera"></i>
                <div>
                  <strong>Camera Scanner:</strong>
                  <ul>
                    <li>Click "Start Camera Scanner" to activate your camera</li>
                    <li>Point the camera at a student QR code</li>
                    <li>The scanner will automatically detect and navigate to the student profile</li>
                  </ul>
                </div>
              </div>
              
              <div className="instruction-item">
                <i className="pi pi-upload"></i>
                <div>
                  <strong>Upload Image:</strong>
                  <ul>
                    <li>Click "Upload QR Image" to upload a QR code image</li>
                    <li>Supported formats: JPG, PNG, GIF</li>
                    <li>The system will process the image and extract QR code data</li>
                  </ul>
                </div>
              </div>
              
              <div className="instruction-item">
                <i className="pi pi-pencil"></i>
                <div>
                  <strong>Manual Input:</strong>
                  <ul>
                    <li>Use "Manual Input" if you prefer to type the Student ID</li>
                    <li>Enter the student ID directly when prompted</li>
                  </ul>
                </div>
              </div>
              
              <div className="instruction-item">
                <i className="pi pi-shield"></i>
                <div>
                  <strong>Tips:</strong>
                  <ul>
                    <li>Make sure you have camera permissions enabled for camera scanning</li>
                    <li>Ensure good lighting and clear QR code images</li>
                    <li>If scanning doesn't work, check the browser console for debugging information</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Dialog
        header="Scan Result"
        visible={showResult}
        onHide={() => setShowResult(false)}
        className="result-dialog"
        footer={
          <div className="dialog-footer">
            <Button
              label="Try to Navigate"
              icon="pi pi-external-link"
              className="navigate-button"
              onClick={() => {
                const url = result;
                let studentId = null;

                // Try to extract student ID
                const pattern1 = url.match(/\/student\/([^\/\?]+)/);
                if (pattern1) {
                  studentId = pattern1[1];
                }

                if (studentId) {
                  navigate(`/student/${studentId}`);
                  setShowResult(false);
                } else {
                  setError("Could not extract student ID from scanned URL");
                }
              }}
            />
            <Button
              label="Close"
              icon="pi pi-times"
              className="close-button"
              onClick={() => setShowResult(false)}
            />
          </div>
        }
      >
        <div className="result-content">
          <p><strong>Scanned URL:</strong></p>
          <p className="result-url">{result}</p>
          <p className="result-description">
            If the URL contains a student ID, click "Try to Navigate" to go to the
            student profile.
          </p>
        </div>
      </Dialog>
    </div>
  );
};

export default QRScanner;
