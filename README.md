# JobTrack – MERN Career Platform

## 1. Project Overview

JobTrack is a MERN stack-based career platform designed to help users explore job opportunities, internships, and learning resources. It also provides user authentication, profile management, and a job application tracking system.

The platform aims to make the job search and application management process easier for students and job seekers across India.

## 2. Features

- User Registration and Login
- Password Hashing using bcrypt
- JWT-based login token generation
- Explore Job Opportunities
- Explore Internship Opportunities
- Access Learning Resources and Courses
- User Profile Management
- Add Job Applications
- View Saved Applications
- Update Application Status
- Delete Applications
- MongoDB Database Integration
- Responsive User Interface

## 3. Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- MongoDB
- Mongoose

### Authentication
- bcryptjs
- JSON Web Token (JWT)

### Development Tools
- Visual Studio Code
- Thunder Client
- Git and GitHub
- Code0 VS Code Extension

## 4. Project Structure

```text
JobTrack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── Footer.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Jobs.jsx
│       │   ├── Internships.jsx
│       │   ├── Courses.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Profile.jsx
│       │   └── Applications.jsx
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── models/
│   │   ├── Job.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── jobs.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Installation and Setup

### Prerequisites

- Node.js
- MongoDB Atlas account or MongoDB connection
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/manishadoosa26-web/JobTrack-MERN.git
cd JobTrack-MERN
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the server folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Replace the values with your own credentials. Never upload the `.env` file to GitHub.

### Step 4: Start Backend

```bash
node server.js
```

Backend runs at:

http://localhost:5000

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 6: Start Frontend

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## 6. API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |

### Job Application APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/jobs | Retrieve applications |
| POST | /api/jobs | Add an application |
| PUT | /api/jobs/:id | Update application |
| DELETE | /api/jobs/:id | Delete application |

## 7. Database Models

### User Model
- Name
- Email
- Password (hashed)

### Job Model
- Company
- Role
- Location
- Salary
- Applied Date
- Status
- Job Link

## 8. Testing

The following activities were performed during development:

- Tested user registration API using Thunder Client.
- Tested user login API using Thunder Client.
- Verified MongoDB connection.
- Tested job application creation using POST API.
- Tested application retrieval using GET API.
- Checked frontend navigation and login functionality.

Update and delete API functionality should also be tested before final submission.

## 9. AI-Assisted Development – Code0

Code0 VS Code extension was used during development for:

1. Analysing the existing project structure and identifying implementation gaps.
2. Understanding React useState and form-handling logic.
3. Reviewing App.jsx and App.css and identifying UI and functionality improvements.

The generated explanations and suggestions were reviewed during development. Backend connectivity, authentication APIs, and job application APIs were independently checked using Thunder Client.

## 10. Future Enhancements

- Advanced job search and filters
- Admin dashboard
- Resume upload functionality
- Email notifications
- Personalized job recommendations
- Secure protected routes
- Saving user profiles in MongoDB

## 11. Conclusion

JobTrack provides a centralized platform for exploring career opportunities and managing job applications. The project demonstrates the practical implementation of MongoDB, Express.js, React.js, and Node.js in a real-world application.