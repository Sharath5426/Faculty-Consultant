# Tutor-Time

A MERN stack Student-Teacher Booking Appointment System that allows students to book appointments with teachers, teachers to manage schedules and approvals, and admins to manage users and appointments.

## Table of Contents
- [Project Summary](#project-summary)
- [Features](#features)
- [User Roles](#user-roles)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Running the Project](#running-the-project)
- [Login Credentials](#login-credentials)
- [Project Workflow](#project-workflow)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)

## Project Summary

The Tutor-Time application is designed to simplify appointment booking between students and teachers. It provides role-based access for:
- Admins: manage teachers and approve student registrations
- Teachers: manage appointments, approve requests, and communicate with students
- Students: register, book appointments, and message teachers

This project is built using React for the frontend and Node.js with Express and MongoDB for the backend.

## Features

- User registration and login for students, teachers, and admin
- Admin dashboard for teacher management and student approval
- Teacher dashboard for viewing and accepting appointment requests
- Student booking flow for choosing available appointments
- Email notifications for appointment requests and approvals
- JWT authentication and protected API routes
- Role-based access control

## User Roles

### Admin
- View all teachers
- Approve student registrations
- Create teacher accounts
- Manage teacher records

### Teacher
- View pending student appointment requests
- Approve or reject appointments
- Send messages to students
- View appointment schedule

### Student
- Register and login
- Browse available teachers and appointment slots
- Book appointments
- Send messages to teachers

## Technology Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hot Toast

**Backend**
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- Nodemailer

## Architecture

- Frontend: Single-page React application with route-based pages for admin, teacher, and student.
- Backend: Express REST API with MongoDB persistence.
- Authentication: JWT tokens stored in frontend localStorage and sent in Bearer authorization headers.
- Email: Nodemailer for SMTP email notifications.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rudrax14/MERN_STACK-StudentTeacher-Booking-Appointment.git
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Environment Configuration

### Backend `.env`

Create a `.env` file inside the `backend` folder with:

```env
DB_URL='mongodb://127.0.0.1:27017/classroom'
JWT_KEY='your_jwt_secret'
PORT=5000

MAIL_HOST=smtp.gmail.com
MAIL_USER='your_email@example.com'
MAIL_PASS='your_email_password'
```

> If using Gmail, use an app password or enable SMTP access.

### Frontend `.env` or `.env.local`

Create a `.env` file inside the `frontend` folder with:

```env
VITE_BACKEND_URL=http://localhost:5000
```

## Running the Project

### Start the backend

```bash
cd backend
npm run dev
```

### Start the frontend

```bash
cd frontend
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Login Credentials

The project includes a seeded admin account on backend startup:

- **Admin**
  - Email: `admin@gmail.com`
  - Password: `admin`

If the admin does not exist, it will be created automatically when the backend starts.

### Example student and teacher credentials (if seeded manually)

- **Student**
  - Email: `student@gmail.com`
  - Password: `pass123`

- **Teacher**
  - Email: `teacher@gmail.com`
  - Password: `pass123`

## Project Workflow

1. Admin logs in and creates teacher accounts.
2. Students register and log in.
3. Students request appointments with teachers.
4. Teachers approve or reject appointment requests.
5. Email notifications are sent for key actions.

## Future Improvements

- Add appointment calendar view
- Add search and filter for teachers and appointments
- Add mobile-responsive UI improvements
- Add real-time notifications and chat
- Add audit logs and analytics

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/YourFeature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/YourFeature`
5. Open a pull request.

## License

This project is provided as-is for learning and demo purposes.

