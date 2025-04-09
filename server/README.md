# Server Application

The backend of the User Profile Management System built with Node.js, Express, and MongoDB.

## Features

- User Authentication
- JWT Token Generation
- Password Hashing
- Protected Routes
- Error Handling
- MongoDB Integration
- RESTful API

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the server directory with:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

3. Start the server:
   ```bash
   npm start
   ```

## Project Structure

```
server/
├── config/           # Configuration files
├── controllers/      # Route controllers
│   └── authController.js
├── models/          # Mongoose models
│   └── User.js
├── routes/          # API routes
│   └── authRoutes.js
├── middleware/      # Custom middleware
│   └── auth.js
└── server.js        # Main server file
```

## API Documentation

### Authentication Endpoints

#### Register User
- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "name": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Success Response:**
  ```json
  {
    "_id": "string",
    "name": "string",
    "email": "string",
    "token": "string"
  }
  ```

#### Login User
- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Success Response:**
  ```json
  {
    "_id": "string",
    "name": "string",
    "email": "string",
    "token": "string"
  }
  ```

#### Get User Profile
- **URL:** `/api/auth/profile`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>`
- **Success Response:**
  ```json
  {
    "_id": "string",
    "name": "string",
    "email": "string"
  }
  ```

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation
- `PORT` - Server port number

## Dependencies

- express
- mongoose
- jsonwebtoken
- bcryptjs
- dotenv
- cors

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Input validation
- Error handling middleware

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request 