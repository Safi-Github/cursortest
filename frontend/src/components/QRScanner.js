import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';

const QRScanner = () => {
  const navigate = useNavigate();
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const scannerRef = useRef(null);
  const html5QrcodeScannerRef = useRef(null);

  useEffect(() => {
    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
    };

    const html5QrcodeScanner = new Html5QrcodeScanner(
      "qr-reader",
      config,
      false
    );

    html5QrcodeScannerRef.current = html5QrcodeScanner;

    const onScanSuccess = (decodedText, decodedResult) => {
      console.log(`QR Code detected: ${decodedText}`);
      setScanResult(decodedText);
      handleScanResult(decodedText);
      
      // Stop scanning after successful scan
      html5QrcodeScanner.clear();
    };

    const onScanError = (errorMessage) => {
      // Handle scan error - we can ignore this as it's normal during scanning
      console.warn(`QR Code scan error: ${errorMessage}`);
    };

    html5QrcodeScanner.render(onScanSuccess, onScanError);

    return () => {
      if (html5QrcodeScannerRef.current) {
        html5QrcodeScannerRef.current.clear().catch(console.error);
      }
    };
  }, []);

  const handleScanResult = (scannedText) => {
    try {
      // Check if the scanned text is a URL that matches our user pattern
      const urlPattern = /^https?:\/\/localhost:3000\/user\/(\d+)$/;
      const match = scannedText.match(urlPattern);
      
      if (match) {
        const userId = match[1];
        // Navigate to the user page
        navigate(`/user/${userId}`);
      } else {
        // Check if it's just a user ID number
        const userIdPattern = /^\d+$/;
        if (userIdPattern.test(scannedText)) {
          navigate(`/user/${scannedText}`);
        } else {
          setError(`Invalid QR code. Expected a user URL or ID, got: ${scannedText}`);
        }
      }
    } catch (err) {
      setError(`Error processing QR code: ${err.message}`);
    }
  };

  const handleRetry = () => {
    setScanResult(null);
    setError(null);
    
    // Restart the scanner
    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
    };

    const html5QrcodeScanner = new Html5QrcodeScanner(
      "qr-reader",
      config,
      false
    );

    html5QrcodeScannerRef.current = html5QrcodeScanner;

    const onScanSuccess = (decodedText, decodedResult) => {
      console.log(`QR Code detected: ${decodedText}`);
      setScanResult(decodedText);
      handleScanResult(decodedText);
      html5QrcodeScanner.clear();
    };

    const onScanError = (errorMessage) => {
      console.warn(`QR Code scan error: ${errorMessage}`);
    };

    html5QrcodeScanner.render(onScanSuccess, onScanError);
  };

  return (
    <div>
      <h2>QR Code Scanner</h2>
      <p>Point your camera at a QR code to scan user information</p>
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button className="btn" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      )}
      
      {scanResult && !error && (
        <div className="success-message">
          <p>QR Code scanned successfully!</p>
          <p>Redirecting to user information...</p>
        </div>
      )}
      
      <div className="scanner-container">
        <div id="qr-reader" style={{ width: '100%' }}></div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Make sure to allow camera access when prompted.
          <br />
          The QR code should contain a user URL or user ID.
        </p>
        
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          Back to User List
        </button>
      </div>
    </div>
  );
};

export default QRScanner;