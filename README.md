# Authenticated Student Management System

A full-stack Student Management Application with secure user authentication and user-specific CRUD operations. Users can register, log in, and manage their student records securely.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Secure logout functionality.

### Student Management
- Add new student records.
- View student records.
- Update existing student details.
- Delete student records.
- User-specific data isolation.

### Security
- Passwords are stored as bcrypt hashes.
- JWT verification middleware protects student routes.
- Each user can access only their own student records.
- Environment variables are used for sensitive configuration.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Project Structure

```text
Task-5-Authenticated-Student-App/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Student.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KasiRayapudi/Task-5-Authenticated-Student-App.git
```

### 2. Navigate to the Project

```bash
cd Task-5-Authenticated-Student-App
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own configuration. Never upload your actual `.env` file to GitHub.

### 5. Start the Backend Server

```bash
node server.js
```

The backend server will run at:

`http://localhost:5000`

### 6. Start the Frontend

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
npx serve .
```

Open the local URL displayed in your terminal.

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Student APIs

All student endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get logged-in user's students |
| GET | `/api/students/:id` | Get a specific student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Authentication Workflow

1. A new user registers with their details.
2. The password is hashed using bcrypt.
3. The user logs in with their credentials.
4. The backend generates a JWT token.
5. The frontend stores the authentication session.
6. The token is sent with protected API requests.
7. Middleware verifies the token before allowing access.
8. Student records are retrieved and managed according to the authenticated user's ID.

## Data Isolation

Each student record is associated with its respective user account.

Users cannot view, update, or delete student records belonging to other users.

## Testing

The application was tested using Postman and the browser.

- User registration and login.
- JWT authentication.
- Unauthorized API access rejection.
- Adding, viewing, updating, and deleting student records.
- Logout and login functionality.
- Data persistence after logging in again.
- User-specific student record isolation.

## Future Enhancements

- Deploy the application to cloud hosting.
- Add role-based access control.
- Improve input validation.
- Add pagination and search functionality.

## Author

**Rayapudi Kasi**

B.Tech – Computer Science and Engineering (AI & ML)

GitHub: https://github.com/KasiRayapudi

LinkedIn: https://www.linkedin.com/in/rayapudi-kasi-571444306/

---

**Project:** Task 5 – Authenticated Student Management System

**Internship:** Full Stack Development
