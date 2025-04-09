# User Profile Management System

A full-stack web application for user registration, authentication, and profile management built with the MERN stack.

## Project Structure

```
user_profile_management/
├── client/                 # React frontend application
│   ├── public/            # Static files
│   └── src/               # Source files
│       ├── components/    # React components
│       ├── context/       # Context API
│       └── ...
├── server/                # Express backend application
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   └── ...
└── README.md             # This file
```

## Features

- User Registration with validation
- Secure Login with JWT authentication
- Profile Management
- Password strength indicator
- Responsive UI with Material-UI
- Protected Routes
- Error Handling

## Tech Stack

- **Frontend:**
  - React.js
  - Material-UI
  - React Router
  - Axios
  - Context API

- **Backend:**
  - Node.js
  - Express.js
  - MongoDB
  - JWT Authentication
  - Bcrypt for password hashing

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vishal8685864098/user_profile_management.git
   cd user_profile_management
   ```

2. Install dependencies for both client and server:
   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. Set up environment variables:
   - Create `.env` file in the server directory
   - Create `.env` file in the client directory
   - See respective README files for required variables

4. Start the applications:
   ```bash
   # Start the server (from server directory)
   npm start

   # Start the client (from client directory)
   npm start
   ```

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected routes
- Input validation
- Password strength requirements

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

Vishal - [GitHub](https://github.com/vishal8685864098) 