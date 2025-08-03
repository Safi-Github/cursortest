# Student Information Card Application

A full-stack application that generates student information cards with QR codes. When scanned, the QR code routes to a specific student profile page.

## Features

- **Student Management**: Add, edit, and view student information
- **QR Code Generation**: Automatically generates QR codes for each student
- **QR Code Scanning**: Scan QR codes to navigate to student profiles
- **Secure Authentication**: JWT-based authentication with Spring Security
- **Modern UI**: Built with React and PrimeReact components

## Technology Stack

### Frontend
- React 18
- PrimeReact (UI Components)
- React Router (Navigation)
- Axios (HTTP Client)
- qrcode.react (QR Code Generation)

### Backend
- Spring Boot 3.x
- Spring Security with JWT
- Spring Data JPA
- H2 Database (for development)
- Maven

## Project Structure

```
DEMOAPP/
├── frontend/          # React application
├── backend/           # Spring Boot application
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Java 17 or higher
- Maven

### Backend Setup
1. Navigate to the backend directory
2. Run: `mvn spring-boot:run`
3. The API will be available at `http://localhost:8080`

### Frontend Setup
1. Navigate to the frontend directory
2. Run: `npm install`
3. Run: `npm start`
4. The application will be available at `http://localhost:3000`

## API Endpoints

- `POST /api/auth/login` - User authentication
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `GET /api/students/{id}` - Get student by ID
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

## QR Code Functionality

Each student gets a unique QR code that contains the URL: `http://localhost:3000/student/{studentId}`

When scanned, the QR code will navigate to the student's profile page showing their complete information. 