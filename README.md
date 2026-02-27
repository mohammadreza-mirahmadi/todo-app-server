# Todo List — Server

> REST API for the Todo List application. Built with Node.js, Express, and MongoDB.

## Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express 5
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **Email:** Nodemailer (for forgot password)

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/users` | ❌ | Register |
| POST | `/api/users/login` | ❌ | Login |
| POST | `/api/users/forgot-password` | ❌ | Send temp password |
| GET | `/api/users/profile` | ✅ | Get profile |
| PUT | `/api/users/me` | ✅ | Update profile |
| DELETE | `/api/users/:id` | ✅ | Delete account |
| GET | `/api/tasks` | ✅ | Get all tasks |
| POST | `/api/tasks` | ✅ | Create task |
| PUT | `/api/tasks/:id` | ✅ | Update task |
| DELETE | `/api/tasks/:id` | ✅ | Delete task |
| DELETE | `/api/tasks` | ✅ | Delete all tasks |
| GET | `/api/directories` | ✅ | Get all directories |
| POST | `/api/directories` | ✅ | Create directory |
| PUT | `/api/directories/:id` | ✅ | Update directory |
| DELETE | `/api/directories/:id` | ✅ | Delete directory |
| DELETE | `/api/directories` | ✅ | Delete all directories |
| GET | `/api/health` | ❌ | Health check |

## Local Setup

```bash
# Install dependencies
npm install

# Copy env file and fill in values
cp .env.example .env

# Run in development mode (auto-restart on changes)
npm run dev

# Run in production mode
npm start
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | Yes | `development` or `production` |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET_KEY` | Yes | Secret for signing JWTs (min 32 chars) |
| `CLIENT_URL` | Yes | Frontend URL for CORS |
| `SMTP_HOST` | No | Email server host |
| `SMTP_PORT` | No | Email server port |
| `SMTP_SECURE` | No | Use TLS (`true`/`false`) |
| `SMTP_USER` | No | Email address |
| `SMTP_PASS` | No | Email app password |

## Deployment (Render)

1. Push code to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add all environment variables from the table above
6. Deploy

## Project Structure

```
src/
├── app.js                  # Express app setup
├── server.js               # Entry point
├── config/
│   └── db.js               # MongoDB connection
├── controllers/            # Route handlers
├── middlewares/            # Auth, error handling, async wrapper
├── models/                 # Mongoose schemas
├── routes/                 # Route definitions
├── services/               # Business logic
├── utils/                  # Helper functions
└── validators/             # Input validation
```
