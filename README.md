# 🩺 Book A Doctor

A full-stack doctor appointment booking system developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The application enables patients to book appointments, doctors to manage appointment requests, and administrators to approve doctor applications and monitor system activity.

---

## 📌 Project Overview

Book A Doctor is a healthcare appointment management platform designed to simplify the process of scheduling and managing doctor appointments. The system provides dedicated dashboards for Users, Doctors, and Administrators, ensuring efficient communication and appointment management.

---

## ✨ Features

### User Module

* User Registration and Login
* Secure Authentication using JWT
* View Available Doctors
* Book Appointments
* Track Appointment Status
* Receive Notifications
* Manage Profile Information

### Doctor Module

* Apply as Doctor
* View Appointment Requests
* Approve Appointments
* Reject Appointments
* Manage Appointment Status

### Admin Module

* View All Users
* View Doctor Applications
* Approve Doctor Applications
* Monitor Platform Statistics
* Manage System Activities

---

## 🛠️ Technology Stack

### Frontend

* React.js
* Bootstrap 5
* Axios
* React Router DOM
* React Toastify

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JSON Web Tokens (JWT)
* bcrypt

---

## 📂 Project Structure

```text
Book-A-Doctor
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── index.js
│   └── package.json
│
├── Documentation
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/gaddamgayathri/Book-A-Doctor.git
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server directory:

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Run the Backend

```bash
cd server
npm start
```

### 6. Run the Frontend

```bash
cd client
npm run dev
```

---

## 🔐 Authentication

The application uses JWT-based authentication to secure user sessions. Passwords are encrypted using bcrypt before being stored in the database.

Role-based access control is implemented for:

* User
* Doctor
* Admin

---

## 🧪 Testing

The following functionalities were tested successfully:

* User Registration
* User Login
* Doctor Application Submission
* Doctor Approval Workflow
* Appointment Booking
* Appointment Status Updates
* Notifications
* Dashboard Functionality

---

## 🚀 Future Enhancements

* Online Payment Integration
* Email Notifications
* SMS Notifications
* Video Consultation Support
* Appointment Rescheduling
* Doctor Profile Management
* Advanced Search & Filtering
* Two-Factor Authentication (2FA)

---

## 👩‍💻 Developer

**Gaddam Gayathri**
Anurag University
Full Stack Developer

---

## 📄 License

This project was developed for educational and learning purposes.
