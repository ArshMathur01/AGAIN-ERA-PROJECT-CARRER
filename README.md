# Again Wise Authentication System

This is a complete, production-ready authentication system built with Node.js, Express, and PostgreSQL.

## Features

-   **Secure Authentication**: JWT-based auth with HttpOnly cookies.
-   **Password Security**: bcrypt hashing (Argon2 ready).
-   **Protection**: Helmet, Rate Limiting, CORS, XSS sanitization.
-   **Email Services**: Verification and Password Reset via Nodemailer.
-   **Scalable Database**: PostgreSQL with optimized schema.

## Prerequisites

-   Node.js (v14+)
-   PostgreSQL (v12+)

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    cd backend
    npm install
    ```

2.  **Database Setup**
    -   Create a PostgreSQL database named `againwise_auth`.
    -   Run the SQL script in `backend/database.sql` to create the schema.
    ```bash
    psql -U postgres -d againwise_auth -f backend/database.sql
    ```

3.  **Environment Variables**
    -   Copy `.env.example` to `.env`.
    ```bash
    cp backend/.env.example backend/.env
    ```
    -   Update the values in `backend/.env` with your database credentials and email settings.

4.  **Run the Server**
    ```bash
    cd backend
    npm start
    ```
    The server will start on `http://localhost:5000`.

5.  **Run the Frontend**
    -   Open `index.html` in your browser or use a live server (e.g., VS Code Live Server) on port 5500.

## API Endpoints

-   `POST /api/auth/signup`: Register a new user.
-   `POST /api/auth/login`: Login and receive a cookie.
-   `POST /api/auth/logout`: Logout and clear cookie.
-   `GET /api/auth/me`: Get current user info (Protected).
-   `POST /api/auth/forgot-password`: Request password reset.
-   `POST /api/auth/reset-password`: Reset password with token.

## Security Notes

-   **JWT Secret**: Change `JWT_SECRET` in `.env` to a strong random string.
-   **Production**: Set `NODE_ENV=production` in `.env` to enable secure cookies (requires HTTPS).
