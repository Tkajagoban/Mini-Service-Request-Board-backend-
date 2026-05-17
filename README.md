# Mini Service Request Board (Backend)

This backend is an Express + MongoDB API for a mini service request board. It provides a small REST API for creating and managing homeowner job requests.

## Features

- `GET /api/jobs` — list all jobs, with optional `category` and `status` filters
- `GET /api/jobs/:id` — fetch one job
- `POST /api/jobs` — create a new job request
- `PATCH /api/jobs/:id` — update a job status only
- `DELETE /api/jobs/:id` — delete a job request

## Setup

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create a `.env` file in `backend` with:

```text
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/<database>?retryWrites=true&w=majority
```

3. Start the server:

```bash
npm run dev
```

## Example requests

Create a job:

```bash
curl -X POST http://localhost:5000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{"title":"Leaking tap","description":"Need a plumber for a leaking kitchen tap in Glasgow","category":"Plumbing","location":"Glasgow","contactName":"Jane","contactEmail":"jane@example.com"}'
```

Update status:

```bash
curl -X PATCH http://localhost:5000/api/jobs/<jobId> \
  -H "Content-Type: application/json" \
  -d '{"status":"In Progress"}'
```

## Notes

- `title` and `description` are required.
- `contactEmail` is validated with a simple email format check.
- `status` supports: `Open`, `In Progress`, `Closed`.
