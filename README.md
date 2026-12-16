# KAD Stays – Full Stack Hotel Booking & Enquiry Management System

A full-stack hotel booking web application developed as part of the **Yuvaa Internship Program 2026**. KAD Stays provides users with a platform to explore hotels, create accounts, make bookings, and manage their reservations. It also includes role-based access control for administrative hotel management.

## Project Overview

KAD Stays is designed to simplify the hotel discovery and booking process through a user-friendly interface and a structured backend system.

The application connects a React-based frontend with a Node.js and Express backend, using PostgreSQL as the database through Prisma ORM.

## Features

### 1. User Authentication

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Guest and Admin role support.
- Role-based access control.

### 2. Hotel Management

- View available hotels.
- Display hotel information, including name, location, description, images, price and rating.
- Retrieve hotel records from the database.
- Admin-only hotel creation.
- Admin-only hotel updating and deletion.
- Input validation for hotel management operations.

### 3. Booking Management

- Create hotel bookings.
- Select check-in and check-out dates.
- Specify the number of guests.
- Calculate the booking price.
- Store booking information in the database.
- View personal bookings.
- Manage booking records through authenticated APIs.

### 4. Admin Access Control

- Separate Guest and Admin roles.
- Guests can access permitted booking features.
- Only authenticated administrators can perform hotel management operations.
- Unauthorized requests receive appropriate HTTP error responses.

### 5. Database Management

- PostgreSQL database hosted on Supabase.
- Prisma ORM for database operations.
- Relational data models for Users, Hotels and Bookings.
- UUID-based record identification.
- Automatic creation timestamps.

### 6. Backend API

- RESTful API architecture.
- Express.js routing.
- JSON request and response handling.
- Centralized authentication middleware.
- Error handling and HTTP status codes.
- Database connectivity testing endpoint.

## Technology Stack

| Layer             | Technologies              |
| ----------------- | ------------------------- |
| Frontend          | React.js, JavaScript, CSS |
| Backend           | Node.js, Express.js       |
| Database          | PostgreSQL                |
| Database ORM      | Prisma                    |
| Authentication    | JSON Web Token (JWT)      |
| Password Security | bcrypt                    |
| Database Hosting  | Supabase                  |
| API Testing       | Postman                   |
| Version Control   | Git and GitHub            |

## Project Architecture

The application follows a client-server architecture.

1. **Frontend:** React provides the user interface and communicates with backend APIs.
2. **Backend:** Express.js handles API requests, authentication, authorization and business logic.
3. **Database:** PostgreSQL stores user, hotel and booking information.
4. **ORM:** Prisma manages database queries and model relationships.

### Application Flow

```text
             USER
               |
               v
       REACT FRONTEND
               |
               v
       EXPRESS BACKEND
               |
       +-------+-------+
       |               |
       v               v
 AUTHENTICATION    API ROUTES
       |               |
       +-------+-------+
               |
               v
          PRISMA ORM
               |
               v
       POSTGRESQL DATABASE
          (SUPABASE)
```

## Database Models

The project uses the following main database entities:

### User

- id
- name
- email
- password
- role
- createdAt
- updatedAt

### Hotel

- id
- name
- location
- description
- imageUrl
- pricePerNight
- rating
- createdAt

### Booking

- id
- userId
- hotelId
- checkIn
- checkOut
- guests
- totalPrice
- status
- createdAt

### Database Relationships

- One user can have multiple bookings.
- One hotel can have multiple bookings.
- Each booking belongs to one user and one hotel.

## API Endpoints

Base URL: `http://localhost:5000`

### Authentication APIs

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Hotel APIs

| Method | Endpoint          | Description    | Access |
| ------ | ----------------- | -------------- | ------ |
| GET    | `/api/hotels`     | Get all hotels | Public |
| POST   | `/api/hotels`     | Add a hotel    | Admin  |
| PUT    | `/api/hotels/:id` | Update a hotel | Admin  |
| DELETE | `/api/hotels/:id` | Delete a hotel | Admin  |

### Booking APIs

| Method | Endpoint                    | Description            |
| ------ | --------------------------- | ---------------------- |
| POST   | `/api/bookings`             | Create a booking       |
| GET    | `/api/bookings/my-bookings` | View personal bookings |

*Note: Protected endpoints require a valid JWT access token in the Authorization header. Check the backend route files for the exact request fields and additional endpoints.*

## Project Structure

```text
yuva-hotel-booking-system/
│
├── backend/
│   ├── lib/
│   │   └── prisma.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hotelRoutes.js
│   │   └── bookingRoutes.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   ├── public/
│   └── package.json
│
├── postman/
├── README.md
└── package.json
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Supabase account
- Postman (for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/vanshikashukla25/yuva-hotel-booking-system.git
```

```bash
cd yuva-hotel-booking-system
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
JWT_SECRET=your_secure_jwt_secret
DATABASE_URL=your_database_connection_url
DIRECT_URL=your_direct_database_connection_url
```

Replace the placeholder values with your actual credentials. Never commit `.env` files or database passwords to GitHub.

### 3. Database Setup

Configure your PostgreSQL database in Supabase and provide the required connection strings.

Run Prisma commands from the backend directory:

```bash
npx prisma generate
```

To apply existing migrations to a fresh database:

```bash
npx prisma migrate deploy
```

### 4. Start Backend

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Testing

Postman can be used to test the backend APIs.

Important testing scenarios:

- Register a new guest account.
- Login and obtain an authentication token.
- Retrieve the hotel list.
- Create a booking using an authenticated account.
- Retrieve personal bookings.
- Attempt hotel creation without a token.
- Attempt hotel creation with a guest token.
- Verify that an administrator can access hotel management operations.

## Security Measures

- Passwords are hashed before being stored.
- JWT authentication protects private API routes.
- Role-based middleware restricts administrative operations.
- Backend validation is used for hotel management requests.
- Environment variables are used for sensitive configuration.
- Database access is handled through Prisma ORM.

## Future Enhancements

The following features can be added to extend the system:

- Advanced hotel search and filtering.
- Room availability and inventory management.
- Booking cancellation and status management.
- Admin analytics dashboard with occupancy, ADR and RevPAR.
- Email notifications for booking confirmations.
- Refresh-token rotation and revocation.
- Image upload functionality.
- Automated unit and API testing.
- GitHub Actions CI/CD pipeline.
- Production deployment and performance optimization.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building a full-stack web application.
- Developing REST APIs using Express.js.
- Connecting a React frontend to a backend.
- Working with PostgreSQL and Prisma ORM.
- Implementing JWT-based authentication.
- Understanding role-based authorization.
- Managing relational database models.
- Testing APIs using Postman.
- Using Git and GitHub for version control.

## Project Information

**Project Name:** KAD Stays
**Program:** Yuva Internship 2026
**Project Type:** Full Stack Web Development
**Developer:** Vanshika Shukla

## Repository

[GitHub – KAD Stays](https://github.com/vanshikashukla25/yuva-hotel-booking-system)

---

*Developed as an internship project to demonstrate practical full-stack web development skills and real-world application architecture.*
