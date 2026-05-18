# Mini Service Request Board – Backend

This is the backend API for the **Mini Service Request Board** technical assessment built for GlobalTNA.

The application provides a simple REST API where homeowners can create service requests and tradespeople can browse jobs, update job statuses, and manage requests.

The backend is built using **Node.js**, **Express.js**, and **MongoDB Atlas**.

---

# Features

- Create new service requests
- Fetch all job requests
- Filter jobs by category and status
- View individual job details
- Update job status
- Delete job requests
- MongoDB integration using Mongoose
- Input validation and error handling
- RESTful API structure

---

# Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

---

# Project Structure

```bash
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── jobController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── JobRequest.js
│
├── routes/
│   └── jobRoutes.js
│
├── .env
├── server.js
└── package.json
```

---

# API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/jobs | Fetch all jobs |
| GET | /api/jobs/:id | Fetch single job |
| POST | /api/jobs | Create new job |
| PATCH | /api/jobs/:id | Update job status |
| DELETE | /api/jobs/:id | Delete a job |

---

# Local Setup

## 1. Install Dependencies

```bash
cd backend
npm install
```

---

## 2. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000

MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/globaltna-job-board?retryWrites=true&w=majority
```

Replace:
- `<username>`
- `<password>`

with your MongoDB Atlas database credentials.

---

## 3. Start Development Server

```bash
npm run dev
```

The backend server will run on:

```text
http://localhost:5000
```

---

# Example API Requests

## Create a Job Request

```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title":"Leaking tap",
    "description":"Need a plumber for a leaking kitchen tap in Glasgow",
    "category":"Plumbing",
    "location":"Glasgow",
    "contactName":"Jane",
    "contactEmail":"jane@example.com"
  }'
```

---

## Update Job Status

```bash
curl -X PATCH http://localhost:5000/api/jobs/<jobId> \
  -H "Content-Type: application/json" \
  -d '{
    "status":"In Progress"
  }'
```

---

# Validation Rules

- `title` is required
- `description` is required
- `contactEmail` must be a valid email format
- `status` supports only:
  - Open
  - In Progress
  - Closed

---

# Notes

- MongoDB Atlas is used as the database.
- Mongoose is used for schema validation and database interaction.
- All API responses are returned in JSON format.
- Proper HTTP status codes and error handling are implemented.
- This backend is designed to work with a separate Next.js frontend application.

---

# Future Improvements

Possible future enhancements include:

- Authentication and authorization
- Search functionality
- Pagination
- Unit and integration tests
- API documentation
- Deployment using Render or Railway

---

# Author

Developed for the GlobalTNA Full-Stack Developer Intern Technical Assessment.