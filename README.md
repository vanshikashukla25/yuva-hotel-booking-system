# KAD Stays – Full Stack Hotel Booking & Enquiry Management System

KAD Stays is a full-stack hotel booking web application developed as part of the **Yuvaa Internship Program 2026**. The platform allows users to explore hotels, create accounts, make bookings and manage their reservations. It also provides role-based access control for administrative hotel management.

The project is built using React.js, Node.js, Express.js and PostgreSQL, with Prisma ORM for database operations.

## Project Overview

The main objective of KAD Stays is to provide a simple and user-friendly hotel booking experience through a modern web application.

The application follows a client-server architecture in which the React frontend communicates with the Express backend through REST APIs. User, hotel and booking information is stored in a PostgreSQL database hosted on Supabase.

## Features

### 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Guest and Admin role support.
- Role-based access control.

### 2. Hotel Management
- Display available hotels.
- View hotel details.
- Display hotel name, location, description, image, price and rating.
- Retrieve hotel records from the database.
- Admin-only hotel creation.
- Admin-only hotel updating and deletion.
- Input validation for hotel management operations.

### 3. Booking Management
- Create hotel bookings.
- Select check-in and check-out dates.
- Specify the number of guests.
- Calculate booking prices.
- Store booking details in the database.
- View personal booking history.

### 4. Admin Access Control
- Separate Guest and Admin roles.
- Authentication middleware for protected routes.
- Admin authorization middleware.
- Guests cannot perform administrative hotel management operations.
- Unauthorized requests receive appropriate HTTP responses.

### 5. Database Management
- PostgreSQL database hosted on Supabase.
- Prisma ORM for database queries.
- Relational database models.
- UUID-based record identification.
- Automatic timestamps for records.
- User, Hotel and Booking relationships.

### 6. Backend API
- RESTful API architecture.
- Express.js routing.
- JSON request and response handling.
- Authentication and authorization middleware.
- Input validation.
- Error handling.
- Database connectivity testing endpoint.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt |
| Database Hosting | Supabase |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Project Architecture

KAD Stays follows a client-server architecture.

- **Frontend:** React.js provides the user interface and communicates with backend APIs.
- **Backend:** Node.js and Express.js handle API requests, authentication, authorization and application logic.
- **Database:** PostgreSQL stores user, hotel and booking information.
- **ORM:** Prisma manages database operations and relationships.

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
          +---------+---------+
          |                   |
          v                   v
   AUTHENTICATION         API ROUTES
          |                   |
          +---------+---------+
                    |
                    v
                PRISMA ORM
                    |
                    v
             POSTGRESQL
               SUPABASE
```

## Database Design

The project uses three main database models.

### User Model

| Field | Description |
|---|---|
| id | Unique user identifier |
| name | User name |
| email | Unique email address |
| password | Hashed password |
| role | User role (GUEST/ADMIN) |
| createdAt | Account creation time |
| updatedAt | Last update time |

### Hotel Model

| Field | Description |
|---|---|
| id | Unique hotel identifier |
| name | Hotel name |
| location | Hotel location |
| description | Hotel description |
| imageUrl | Hotel image URL |
| pricePerNight | Price per night |
| rating | Hotel rating |
| createdAt | Record creation time |

### Booking Model

| Field | Description |
|---|---|
| id | Unique booking identifier |
| userId | Associated user ID |
| hotelId | Associated hotel ID |
| checkIn | Check-in date |
| checkOut | Check-out date |
| guests | Number of guests |
| totalPrice | Total booking price |
| status | Booking status |
| createdAt | Booking creation time |

### Database Relationships

- One user can have multiple bookings.
- One hotel can have multiple bookings.
- Each booking belongs to one user and one hotel.

## API Endpoints

Base URL:

```text
http://localhost:5000
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login to an account |

### Hotel APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/hotels` | Get all hotels | Public |
| POST | `/api/hotels` | Add a new hotel | Admin |
| PUT | `/api/hotels/:id` | Update hotel details | Admin |
| DELETE | `/api/hotels/:id` | Delete a hotel | Admin |

### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create a hotel booking |
| GET | `/api/bookings/my-bookings` | View personal bookings |

### Utility APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/api/health` | Check server status |
| GET | `/api/db-test` | Check database connectivity |

**Note:** Protected API endpoints require a valid JWT token in the Authorization header. Administrative hotel management endpoints require an authenticated ADMIN account.

## Project Structure

```text
yuva-hotel-booking-system/
│
├── backend/
│   ├── lib/
│   │   └── prisma.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hotelRoutes.js
│   │   └── bookingRoutes.js
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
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

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory with the following configuration:

```env
PORT=5000
JWT_SECRET=your_secure_jwt_secret
DATABASE_URL=your_database_connection_url
DIRECT_URL=your_direct_database_connection_url
```

Replace the placeholder values with your actual configuration.

**Important:** Never upload your `.env` file, database passwords or JWT secrets to GitHub.

### 3. Database Setup

- Create a PostgreSQL database using Supabase.
- Configure the database connection strings.
- Run the Prisma client generation command:

```bash
npx prisma generate
```

Apply existing database migrations:

```bash
npx prisma migrate deploy
```

### 4. Start the Backend

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Testing

Postman can be used to test the backend APIs.

Important testing scenarios include:

- Register a new guest account.
- Login using registered credentials.
- Retrieve the hotel list.
- Create a booking using an authenticated account.
- View personal bookings.
- Attempt hotel creation without an authentication token.
- Attempt hotel creation using a guest token.
- Verify that an administrator can access hotel management operations.

## Security Measures

- Passwords are hashed using bcrypt before being stored.
- JWT authentication is used to protect private API routes.
- Role-based middleware restricts administrative operations.
- Backend validation is applied to hotel management requests.
- Environment variables are used for sensitive configuration.
- Database operations are handled using Prisma ORM.

## Future Enhancements

The following features can be considered for future development:

- Advanced hotel search and filtering.
- Room availability and inventory management.
- Booking cancellation and status management.
- Admin analytics dashboard.
- Occupancy rate, Average Daily Rate (ADR) and Revenue per Available Room (RevPAR) reports.
- Email notifications for booking confirmations.
- Refresh-token rotation and revocation.
- Hotel image upload functionality.
- Automated unit and API testing.
- GitHub Actions CI/CD pipeline.
- Production deployment and performance optimization.

## Learning Outcomes

Working on KAD Stays provided practical experience in:

- Full-stack web application development.
- Building REST APIs using Express.js.
- Connecting React frontend applications with backend services.
- Working with PostgreSQL and Prisma ORM.
- Implementing JWT-based authentication.
- Understanding role-based authorization.
- Managing relational database models.
- Testing APIs using Postman.
- Using Git and GitHub for version control.
- Understanding frontend and backend integration.

## Project Information

**Project Name:** KAD Stays

**Program:** Yuvaa Internship 2026

**Project Type:** Full Stack Web Development

**Developer:** Vanshika Shukla

## GitHub Repository

[ KAD Stays – GitHub Repository](https://github.com/vanshikashukla25/yuva-hotel-booking-system)

---

Developed as part of the Yuvaa Internship Program 2026 to gain practical experience in full-stack web development and real-world application development.

