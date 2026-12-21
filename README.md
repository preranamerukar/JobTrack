# JobTrack - Job Application Tracking System

JobTrack is a full-stack MERN application that helps users manage and track their job applications in one place. Users can securely register, log in, add job applications, update their application status, and monitor their job search progress through a dashboard.

## Features

- User registration and login with JWT authentication.
- Secure password hashing using bcrypt.
- Dashboard with application statistics.
- Add, view, edit, and delete job applications.
- Search applications by company name.
- Filter applications by application status.
- Track application details, including company, job role, date, source, job URL, notes, and resume URL.
- Responsive user interface.
- Form validation and error handling.
- Protected routes for authenticated users.
- Custom 404 Not Found page.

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

## Project Structure

```text
JobTrack/
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       └── utils/
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       └── routes/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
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
JWT_SECRET=your_secure_secret
JWT_EXPIRES_IN=1d
```

Replace `your_secure_secret` with a strong, private secret.

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Log in              |
| GET    | `/api/auth/me`       | Get logged-in user  |

### Job Applications

| Method | Endpoint        | Description             |
| ------ | --------------- | ----------------------- |
| POST   | `/api/jobs`     | Create an application   |
| GET    | `/api/jobs`     | Get user applications   |
| GET    | `/api/jobs/:id` | Get application details |
| PUT    | `/api/jobs/:id` | Update an application   |
| DELETE | `/api/jobs/:id` | Delete an application   |

Job application endpoints require JWT authentication.

## Application Statuses

- Applied
- Interviewing
- Offer
- Rejected
- Withdrawn

## Testing

The application was manually tested for:

- User registration and login.
- JWT authentication and protected routes.
- Job application CRUD operations.
- Form validation and duplicate email handling.
- Search and status filtering.
- Dashboard statistics.
- Responsive layout.
- 404 page handling.
- Production frontend build.

Dependency audits completed with zero reported vulnerabilities at the time of testing.

## Security

- Passwords are hashed using bcrypt.
- JWT authentication protects private routes and APIs.
- Environment variables store sensitive configuration.
- `.env` files should never be committed to GitHub.

## Future Enhancements

- Resume upload functionality.
- Email notifications for interview reminders.
- Advanced application analytics.
- Deployment with a cloud database.

## Author

**Priti Santosh Merukar**

Computer Engineering Student | Java Full Stack Developer

GitHub: [preranamerukar](https://github.com/preranamerukar)

---

⭐ If you find this project useful, consider giving the repository a star.
