# JobTrack – Job Application Tracking System

JobTrack is a full-stack MERN application designed to help job seekers organize, manage, and track their job applications in one place.

Users can register and log in securely, maintain job application records, update application statuses, search and filter applications, and monitor their job search progress through a dashboard.

## Features

- User registration and login with JWT authentication.
- Secure password hashing using bcrypt.
- Dashboard displaying job application statistics.
- Create, view, edit, and delete job applications.
- Search applications by company name.
- Filter applications by application status.
- Track company, job role, application date, source, job URL, notes, and resume URL.
- Responsive user interface.
- Frontend and backend input validation.
- Error handling for invalid requests and authentication failures.
- Protected routes for authenticated users.
- Custom 404 Not Found page.

## Application Screenshots

### Login Page
![JobTrack Login](screenshots/login.png)

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### My Applications
![My Applications](screenshots/applications.png)

### Add Application
![Add Application](screenshots/add-application.png)

### View Application
![View Application](screenshots/view-application.png)

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Development and Testing Tools
- Visual Studio Code
- Git and GitHub
- Postman
- npm

## Application Architecture

JobTrack follows a client-server architecture.

1. **Frontend:** React provides the user interface and handles user interactions.
2. **API communication:** Axios sends HTTP requests from the frontend to the backend.
3. **Backend:** Express.js handles API requests, validation, authentication, and business logic.
4. **Database:** MongoDB stores user and job application records using Mongoose models.
5. **Authentication:** JWT tokens are used to authenticate users and protect private API routes.

```text
                 JobTrack Application
                         |
              React Frontend (Vite)
                         |
                   Axios / REST API
                         |
              Node.js + Express.js
                         |
             Authentication Middleware
                         |
                Controllers / Routes
                         |
                    Mongoose
                         |
                     MongoDB
```

## Project Structure

```text
JobTrack/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── utils/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── applications.png
│   ├── add-application.png
│   └── view-application.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server running locally
- Git

### 1. Clone the repository

```bash
git clone https://github.com/preranamerukar/JobTrack.git
cd JobTrack
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
JWT_SECRET=your_secure_private_secret
JWT_EXPIRES_IN=1d
```

Replace the JWT secret with a strong, private value. Do not share or commit your `.env` file.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to use JobTrack.

**Note:** The application is configured for local development. MongoDB Community Server must be running locally for database operations.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get authenticated user |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/jobs` | Create an application |
| GET | `/api/jobs` | Get user applications |
| GET | `/api/jobs/:id` | Get application details |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

Job application endpoints require JWT authentication.

## Application Statuses

- Applied
- Interviewing
- Offer
- Rejected
- Withdrawn

## Testing and Validation

The application was manually tested for:

- User registration and login.
- Duplicate email handling.
- JWT authentication and protected routes.
- Unauthorized API access.
- Job application create, read, update, and delete operations.
- Input validation and invalid data handling.
- Search and status filtering.
- Dashboard statistics.
- Responsive layout.
- 404 page handling.
- Frontend production build.

Backend API testing included successful requests, invalid inputs, authentication failures, and user data isolation.

Dependency audits completed with zero reported vulnerabilities at the time of testing.

## AI-Assisted Development Experience

AI-assisted development tools were used during the development process to support selected setup and implementation activities.

Code suggestions were reviewed, understood, and independently checked through application execution, API testing, debugging, and validation.

The final implementation and testing decisions were reviewed before being incorporated into the project.

### Code0 Development Activities

The following activities describe the Code0-assisted work during the initial development phases:

1. **MERN project initialization:** Assisted with setting up the initial frontend and backend project structure and development configuration.
2. **Backend setup:** Assisted with Express server configuration, environment setup, and the initial health-check API.
3. **MongoDB integration:** Assisted with the initial MongoDB/Mongoose connection configuration and database setup.

These activities were independently checked by running the application, verifying the health endpoint, and testing database connectivity.

*Note: These descriptions should reflect the actual Code0 interactions. Do not claim Code0 was used for later implementation tasks that were completed using other tools.*

## Security

- Passwords are hashed using bcrypt.
- JWT authentication protects private routes and APIs.
- Environment variables store sensitive configuration.
- `.env` files are excluded from version control.
- Backend validation and user ownership checks protect job application data.

## Future Enhancements

- Resume upload functionality.
- Email notifications for interview reminders.
- Advanced job application analytics.
- Cloud deployment.

## Author

**Prerana Santosh Merukar**

Computer Engineering Student

GitHub: [preranamerukar](https://github.com/preranamerukar)

## Repository

[JobTrack – GitHub Repository](https://github.com/preranamerukar/JobTrack)
