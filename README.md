# 🎟️ Event Ticket Booking System

A secure, full-stack **Event Ticket Booking System** built using **Spring Boot**, **React.js**, and **MySQL**. The application enables users to browse events, book tickets, manage bookings, and allows administrators to manage events and monitor ticket sales through a secure, role-based dashboard.

---

# 🚀 Features

## 👤 User Features

- User Registration
- Secure Login using JWT Authentication
- Secure Logout (JWT Token Blacklisting)
- View User Profile
- Browse Available Events
- View Event Details
- Book Event Tickets
- Cancel Bookings
- View Booking History

## 👨‍💼 Admin Features

- Admin Login
- Create Events
- Update Events
- Delete Events
- Increase Available Seats
- View All Bookings
- View Ticket Sales
- View Estimated Revenue Per Event

---

# 🔐 Security Features

- JWT Authentication
- JWT Token Blacklisting on Logout
- Stateless Session Management
- BCrypt Password Encryption
- Spring Security
- Role-Based Authorization (USER / ADMIN)
- Global Exception Handling
- Request Validation
- Protected REST APIs
- CORS Configuration

---

# 🛠️ Tech Stack

| Layer | Technologies |
|--------|--------------|
| Backend | Java 17, Spring Boot 3, Spring Security, Spring Data JPA, Hibernate, JWT, Lombok |
| Frontend | React 18, React Router DOM, Axios, Bootstrap 5, Context API, React Toastify |
| Database | MySQL 8 |
| Build Tool | Maven |
| API Testing | Postman |

---

# 🏗️ System Architecture

```
React Frontend
       │
       ▼
Spring Boot REST APIs
       │
Spring Security + JWT
       │
Hibernate / JPA
       │
MySQL Database
```

---

# 📂 Project Structure

```
event-ticket-booking-system/
│
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/eventbooking/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── entity/
│       ├── dto/
│       ├── security/
│       ├── config/
│       └── exception/
│
├── frontend/
│   ├── package.json
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── pages/admin/
│       └── routes/
│
├── database/
│   └── schema.sql
│
├── docs/
│
├── postman/
│
└── README.md
```

---

# ⚙️ Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- MySQL 8+

---

# 💾 Database Setup

Create the database.

```sql
CREATE DATABASE event_management;
```

Update the configuration in:

```
backend/src/main/resources/application.properties
```

Example configuration(for reference these are not real):

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/event_management
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret=your-secure-jwt-secret
jwt.expiration=86400000
```

> **Note:** Never commit your actual database password or JWT secret to GitHub. Use environment variables or a local configuration file.

---

# ▶️ Backend Setup

```bash
cd backend

mvn clean install

mvn spring-boot:run
```

Backend runs at:

```
http://localhost:8080
```

---

# ▶️ Frontend Setup

```bash
cd frontend

npm install

npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

# 📚 REST API

Base URL

```
http://localhost:8080/api
```

## Authentication

| Method | Endpoint | Description |
|----------|----------------|----------------|
| POST | /auth/login | Login |
| POST | /auth/logout | Logout |

---

## User

| Method | Endpoint | Description |
|----------|---------------------|----------------|
| POST | /users/register | Register User |
| GET | /users/profile | View Profile |

---

## Events

| Method | Endpoint | Description |
|----------|------------------|----------------|
| GET | /events | View Events |
| GET | /events/{id} | View Event Details |

---

## Bookings

| Method | Endpoint | Description |
|----------|-------------------------|----------------|
| POST | /bookings | Book Tickets |
| GET | /bookings/my | My Bookings |
| PUT | /bookings/{id}/cancel | Cancel Booking |

---

## Admin

| Method | Endpoint | Description |
|----------|---------------------------|----------------|
| POST | /admin/events | Create Event |
| PUT | /admin/events/{id} | Update Event |
| DELETE | /admin/events/{id} | Delete Event |
| PATCH | /admin/events/{id}/seats | Increase Seats |
| GET | /admin/bookings | View All Bookings |
| GET | /admin/events/sales | View Ticket Sales & Estimated Revenue |

---

# 🔑 Authentication

Pass the JWT token in the Authorization header.

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 📦 Sample Login Response

```json
{
  "token": "<JWT_TOKEN>",
  "role": "ADMIN",
  "name": "Admin",
  "email": "admin@example.com"
}
```

---

# 🚪 Logout Flow

1. User clicks Logout.
2. JWT token is sent to the backend.
3. Token is stored in the **BlacklistedToken** table.
4. Future requests using the same token are rejected.
5. Frontend clears Local Storage.
6. User is redirected to the Login/Home page.

---

# 📮 Postman

Import the Postman collection from:

```
postman/Event-Ticket-Booking.postman_collection.json
```

Workflow:

1. Register or Login.
2. JWT token is returned.
3. Use the token for secured endpoints.

---

# 📈 Future Enhancements

- Online Payment Gateway Integration
- Email Notifications
- QR Code Based Tickets
- Event Search & Filtering
- Pagination
- Redis Caching
- Docker Support
- CI/CD Pipeline
- AWS Deployment
- Swagger / OpenAPI Documentation

---

# 📸 Screenshots

Add screenshots after deployment.

- Home Page
- Login Page
- Registration Page
- User Dashboard
- Admin Dashboard
- Event Management
- Booking Page
- My Bookings

---

# 📄 Environment Variables

Use local configuration or environment variables.

Example:

```properties
spring.datasource.username=your_username
spring.datasource.password=your_password

jwt.secret=your-secret-key
jwt.expiration=86400000
```

Do **not** commit:

- Database passwords
- JWT secrets
- API keys
- `.env` files
- Production credentials

---

# ⭐ Project Highlights

- Full Stack Application
- Layered Architecture
- JWT Authentication & Authorization
- Secure Logout with JWT Blacklisting
- Spring Security
- Role-Based Access Control
- Responsive React UI
- RESTful APIs
- Exception Handling
- Production-Oriented Design

