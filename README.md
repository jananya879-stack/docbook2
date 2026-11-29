# DocBook – Doctor Appointment Booking System

Full-stack MERN capstone starter/implementation. Patient and doctor account registration, authentication, doctor directory, appointment booking/cancellation, role-aware appointment lists, admin reporting endpoints and a React UI.

## Tech
- React + Vite + React Router, Context API, Fetch API
- Node.js + Express
- MongoDB + Mongoose
- bcryptjs, JWT, CORS

## Run locally
1. Install Node.js (LTS) and MongoDB Community, or use a MongoDB Atlas database.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and a strong `JWT_SECRET`.
3. From this project directory run:
   ```bash
   npm install
   npm run install:all
   npm run dev
   ```
4. Open the Vite URL (normally http://localhost:5173). API runs on http://localhost:5000.

## Roles and workflows
- Register Patient or Doctor using `/login` page's Register mode. Doctor accounts create a simple profile automatically.
- Patients can browse and book slots, then cancel their own bookings.
- Doctors can list appointments for their account. Doctor profile and status management endpoints are included.
- Admin endpoints are protected and expect an admin account inserted into the database. Never self-register admin through the API.

## API
Health: `GET /api/health`

### Auth
- `POST /api/auth/register` `{name,email,password,role:'patient'|'doctor',specialization?}`
- `POST /api/auth/login` `{email,password}`

### Doctors
- `GET /api/doctors?specialization=...`
- `GET /api/doctors/:id`
- `PUT /api/doctors/profile/me` (doctor auth)

### Appointments (Bearer JWT)
- `POST /api/appointments` patient: `{doctor,date:'YYYY-MM-DD',time:'HH:mm',reason?}`
- `GET /api/appointments/mine`
- `PATCH /api/appointments/:id/cancel`
- `PATCH /api/appointments/:id/status` doctor/admin: `{status:'completed'|'booked'}`

### Admin (Bearer JWT, admin role)
- `GET /api/admin/stats`
- `GET /api/admin/users`
- `GET /api/admin/report`

## Double-booking protection
Appointment model uses a partial unique compound index `{doctor,date,time}` for booked appointments. MongoDB enforces the index; API maps duplicate-key errors to HTTP 409.

## Postman testing
1. Register a patient and copy token.
2. Register a doctor and obtain doctor profile ID from `GET /api/doctors`.
3. POST an appointment using the patient token.
4. Repeat the same doctor/date/time booking: expect 409 conflict.
5. GET appointments/mine, cancel one, and confirm the slot becomes bookable again.
6. Add an admin user directly in MongoDB with a bcrypt-hashed password, login, then test admin routes.

## Important
This is a student demo, not a production healthcare system. Add validation, email verification, audit logging, rate limits, privacy controls, time-zone handling, secure deployment settings, and appropriate legal/security review before real patient use.
