# JOBTRACK – PROJECT DOCUMENTATION

## 1. Introduction

JobTrack is a web-based career platform developed using the MERN stack. It helps students and job seekers explore job opportunities, internships, and online learning resources.

The application also provides user registration, login, profile management, and job application tracking features.

## 2. Problem Statement

Students and job seekers often use multiple websites to search for jobs, internships, and learning opportunities. Managing application details and tracking application status can also become difficult.

JobTrack aims to provide a centralized platform where users can explore opportunities and maintain their job application records.

## 3. Objectives

- Develop a user-friendly career platform.
- Provide job and internship information.
- Implement user registration and login.
- Allow users to manage their profiles.
- Enable users to add and track job applications.
- Store application details in MongoDB.
- Build a responsive frontend using React.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database interaction |
| bcryptjs | Password hashing |
| JWT | Login token generation |
| GitHub | Version control |

## 5. System Architecture

JobTrack follows a client-server architecture.

**Frontend:**
React.js provides the user interface and handles navigation and user interactions.

**Backend:**
Node.js and Express.js handle API requests, authentication, and application operations.

**Database:**
MongoDB stores user and job application information.

### Architecture Flow

User
↓
React Frontend
↓
Express.js REST APIs
↓
Node.js Backend
↓
MongoDB Database

## 6. Modules Description

### 6.1 Home Module
- Displays the platform introduction.
- Provides navigation to jobs, internships, and courses.
- Includes links to explore opportunities.

### 6.2 Authentication Module
- Allows new users to register.
- Allows existing users to log in.
- Passwords are hashed using bcryptjs.
- JWT tokens are generated during successful login.

### 6.3 Jobs Module
- Displays sample job opportunities.
- Provides company, role, location, and work-mode information.
- Redirects users to company career pages.

### 6.4 Internships Module
- Displays internship opportunities.
- Provides stipend and location information.
- Includes external company career links.

### 6.5 Courses Module
- Displays online learning resources.
- Provides links to external learning platforms.

### 6.6 Profile Module
- Allows users to view and update profile details.
- Stores profile information in browser localStorage.

### 6.7 My Applications Module
- Retrieves job applications from MongoDB.
- Displays application information.
- Allows users to update application status.
- Provides an option to delete applications.

### 6.8 Dashboard Module
- Displays job application information retrieved from the backend.

## 7. Database Design

### User Collection

| Field | Description |
|---|---|
| name | User's name |
| email | User's email address |
| password | Hashed password |

### Job Collection

| Field | Description |
|---|---|
| company | Company name |
| role | Job role |
| location | Job location |
| salary | Salary information |
| appliedDate | Application date |
| status | Application status |
| jobLink | Job reference link |

## 8. API Implementation

### Authentication APIs

**POST /api/auth/register**

Registers a new user after validating the required details and hashing the password.

**POST /api/auth/login**

Verifies user credentials and generates a JWT token after successful authentication.

### Job Application APIs

**GET /api/jobs**

Retrieves job application records.

**POST /api/jobs**

Creates and stores a new job application.

**PUT /api/jobs/:id**

Updates an existing job application.

**DELETE /api/jobs/:id**

Deletes a job application.

## 9. Testing and Validation

The following testing activities were performed:

1. Tested backend server startup.
2. Verified MongoDB Atlas connection.
3. Tested user registration using Thunder Client.
4. Tested user login using Thunder Client.
5. Tested job application creation using POST API.
6. Tested job application retrieval using GET API.
7. Checked frontend navigation and page rendering.

Further testing of update and delete operations should be completed before final submission.

## 10. Code0 AI-Assisted Development

The Code0 VS Code extension was used during the development process.

Activities included:

1. Analysing the existing project structure and identifying missing functionality.
2. Understanding React state management and form-handling logic.
3. Reviewing frontend components and identifying UI improvements.

The explanations and suggestions were reviewed during development. API responses and database connectivity were independently verified using Thunder Client.

## 11. Limitations

- Job and internship listings are sample entries with external career links.
- Profile details are stored in browser localStorage.
- JWT tokens are generated, but protected backend routes are not implemented.
- Advanced job filtering and notifications are not currently available.

## 12. Future Enhancements

- Admin dashboard.
- Resume upload and management.
- Advanced search and filtering.
- Secure JWT-protected routes.
- MongoDB-based profile storage.
- Email notifications.
- AI-based job recommendations.

## 13. Conclusion

JobTrack demonstrates the development of a career platform using the MERN stack. It combines opportunity exploration, user authentication, profile management, and job application tracking in one application.

This project helped demonstrate practical knowledge of frontend development, backend API implementation, database integration, and AI-assisted software development.
