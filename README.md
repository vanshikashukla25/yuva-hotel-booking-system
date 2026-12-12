# KAD Stays – Hotel Booking System

**Full Stack Hotel Booking and Enquiry Management Website**

Developed as part of the Yuvaa Internship 2026.

## Introduction

KAD Stays is a hotel booking website where users can explore available hotels, create an account and book a stay. The project was developed to understand how the frontend, backend and database work together in a full-stack web application.

## Features

- User registration and login
- Secure password storage
- User authentication using JWT
- Display of hotel details and prices
- Hotel search
- Booking with check-in and check-out dates
- Booking confirmation
- View personal bookings

## Technologies Used

**Frontend:** React.js, Vite, JavaScript, CSS

**Backend:** Node.js, Express.js

**Database:** Supabase PostgreSQL

**ORM:** Prisma

**Authentication:** JWT and bcryptjs

**Tools:** VS Code, GitHub and Postman

## Folder Structure

```text
yuva-hotel-booking-system/
│
├── backend/
│   ├── lib/
│   ├── middleware/
│   ├── prisma/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   └── src/
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── package.json
└── README.md
```

## How to Run the Project

### Backend

Open the terminal and run:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add the required database connection and JWT secret variables.

Then start the server:

```bash
npm run dev
```

The backend runs on port 5000.

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create a new account |
| POST | `/api/auth/login` | Login to an account |
| GET | `/api/hotels` | Get hotel details |
| POST | `/api/hotels` | Add a hotel |
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings/my` | View personal bookings |

## Database

The project uses Supabase PostgreSQL with Prisma ORM.

It has three main models:

- **User:** Stores registered user details.
- **Hotel:** Stores hotel information and prices.
- **Booking:** Stores booking dates, number of guests, total price and booking status.

## What I Learned

While working on this project, I got practical experience with React, Express, REST APIs, database connectivity, Prisma ORM and user authentication. I also learned how to connect frontend components with backend APIs and manage data in a PostgreSQL database.

---

**Project:** KAD Stays  
**Internship:** Yuvaa Internship 2026