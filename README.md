# LearnWithPriya: One-on-One Tutoring Platform

A full-stack web app where students request private online classes and a tutor manages everything from an admin dashboard. Students sign up, book a class, and get a Google Meet link once the tutor accepts. Study notes are free to download as PDFs.

Built as a capstone project with the MERN stack.

**Live site:** `https://<your-app>.vercel.app`
**API:** `https://<your-service>.onrender.com`

> The backend runs on a free Render plan, so the first request after a period of inactivity can take up to a minute while the server wakes up.

---

## Features

**For students**
- Sign up and log in with JWT based authentication
- Browse the classes on offer and request a slot
- Track every request under My Bookings, with its status (pending, accepted or rejected)
- Join the class from a Google Meet link once the request is accepted
- Download study notes as PDFs
- Send feedback with a rating, and message the tutor

**For the tutor (admin)**
- Dashboard with enrolled and pending counts for each class
- See who requested which class and at what time
- Accept a request with a Meet link, or reject it
- Confirmation email to the student on accept or reject
- Read student messages and feedback in one place

**General**
- Responsive purple themed UI with scroll and hover animations
- Role based access: student routes and admin routes are separated on both the frontend and the backend
- Static Home and About pages describing the platform

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, plain CSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, bcrypt password hashing |
| Email | Brevo HTTP API (optional) |
| Hosting | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

---

## Project structure

```
tutoring-platform/
  backend/
    server.js
    package.json
    .env.example
    public/notes/            PDF notes served at /notes-files/
    src/
      config/db.js
      models/                User, Class, Booking, Message, Feedback, Note
      middleware/auth.js     protect, adminOnly
      controllers/           authController, bookingController, contentController
      routes/index.js        every API route in one file
      utils/sendEmail.js
      seed.js                creates the admin, classes and notes entries
  frontend/
    index.html
    vercel.json
    public/profile.jpg       profile photo used on Home and About
    src/
      main.jsx
      App.jsx                navbar, routes, route guards
      api.js                 fetch helper that attaches the JWT
      AuthContext.jsx
      ui.jsx                 Banner, Msg, scroll Reveal
      index.css
      pages/                 Home, Classes, Auth, MyBookings, Notes,
                             Feedback, About, Dashboard
```

---

## How it works

1. A student signs up and logs in. The backend returns a JWT that the frontend stores and sends with every request.
2. The student requests a class with a preferred slot. The booking is saved as `pending`.
3. The admin sees the request on the dashboard, pastes a Meet link and accepts it.
4. The backend marks the booking `accepted`, stores the link and emails the student.
5. The student sees the status and the Join button under My Bookings.

The user's role is read from the database on every protected request, not from the token, so a token cannot be edited to gain admin access.

---

## Database

Six collections in one MongoDB database.

| Collection | Main fields |
|---|---|
| users | name, email (unique), password (hashed), role (`student` or `admin`) |
| classes | title, description, mode, price |
| bookings | student, classItem, preferredSlot, note, status, meetLink |
| messages | student, text |
| feedbacks | name, rating (1 to 5), comment |
| notes | title, fileUrl |

---

## API reference

Base path: `/api`. Protected routes need the header `Authorization: Bearer <token>`.

| Method | Route | Access | Body |
|---|---|---|---|
| POST | `/auth/signup` | Public | `name`, `email`, `password` |
| POST | `/auth/login` | Public | `email`, `password` |
| GET | `/auth/me` | Logged in | none |
| GET | `/classes` | Public | none |
| GET | `/notes` | Public | none |
| POST | `/bookings` | Student | `classId`, `preferredSlot`, `note` (optional) |
| GET | `/bookings/mine` | Student | none |
| GET | `/bookings` | Admin | none |
| GET | `/bookings/stats` | Admin | none |
| PATCH | `/bookings/:id` | Admin | `status` (`accepted` or `rejected`), `meetLink` (optional) |
| POST | `/messages` | Student | `text` |
| GET | `/messages` | Admin | none |
| POST | `/feedback` | Public | `name`, `rating`, `comment` (optional) |
| GET | `/feedback` | Admin | none |

PDF files are served from `GET /notes-files/<file>.pdf`.

---

## Running locally

**Requirements:** Node.js 18 or newer, and either a local MongoDB or a MongoDB Atlas cluster.

### 1. Clone and install

```bash
git clone https://github.com/<you>/<repo>.git
cd <repo>

cd backend && npm install
cd ../frontend && npm install
```

### 2. Backend environment

Copy `backend/.env.example` to `backend/.env` and fill it in:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tutoring_platform
JWT_SECRET=<long random string>
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Priya
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=<letters and numbers only>
BREVO_API_KEY=<optional>
EMAIL_FROM=<optional, a sender verified in Brevo>
EMAIL_FROM_NAME=<optional>
```

Generate a JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Avoid `#` in any value, because dotenv treats it as the start of a comment.

### 3. Frontend environment

Create `frontend/.env`:

```
VITE_API_URL=http://localhost:5000
```

### 4. Seed the database

```bash
cd backend
npm run seed
```

This creates (or updates) the admin account from your `.env`, and inserts the classes and note entries. Running it again is safe, and it resets the admin password to the value in `.env`.

### 5. Add the notes

Place the PDFs in `backend/public/notes/` named `dbms-notes.pdf` and `dsa-notes.pdf`, or change the `fileUrl` values in the `notes` collection to match your own filenames.

### 6. Start both servers

Keep two terminals open:

```bash
# terminal 1
cd backend && npm run dev

# terminal 2
cd frontend && npm run dev
```

Open `http://localhost:5173`. The backend health check is at `http://localhost:5000/`.

---

## Deployment

### Database: MongoDB Atlas
1. Create a free M0 cluster and a database user with a letters and numbers password.
2. Under Network Access, allow `0.0.0.0/0` so Render can connect.
3. Copy the connection string and add the database name before the `?`, for example `...mongodb.net/tutoring_platform?retryWrites=true&w=majority`.
4. Put the string in `backend/.env`, run `npm run seed` once, then restore your local value.

### Backend: Render
- New Web Service from the GitHub repo
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables: `MONGO_URI`, `JWT_SECRET` (a new value, not your local one), `CLIENT_URL`, and the optional email variables

### Frontend: Vercel
- Import the same repo with Root Directory `frontend`
- Environment variable: `VITE_API_URL=https://<your-service>.onrender.com` (no trailing slash)
- `vercel.json` rewrites every path to `index.html` so page refreshes do not 404

### Connect the two
Set `CLIENT_URL` on Render to the exact Vercel URL, with no trailing slash, so CORS allows the frontend. Redeploy the frontend if `VITE_API_URL` ever changes, because Vite reads it at build time.

---

## Email notes

Render's free plan blocks outbound SMTP ports, so Gmail through Nodemailer works locally but not once deployed. This project sends mail through Brevo's HTTP API instead, which works from any plan. Email is optional: if the variables are missing, bookings still work and the Meet link appears in the student's My Bookings page. The accept response includes `emailSent` so the dashboard can tell the admin whether the message went out.

---

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| "Failed to fetch" in the browser | Backend not running, wrong `VITE_API_URL`, or `CLIENT_URL` does not match the frontend address exactly |
| "Wrong email or password" for the admin | Password in the database is out of date. Run `npm run seed` again |
| `secretOrPrivateKey must have a value` | `JWT_SECRET` is missing, or the server was not restarted after adding it |
| `querySrv ECONNREFUSED` when connecting to Atlas | Local DNS issue. Add `require('dns').setServers(['8.8.8.8', '1.1.1.1']);` below the dotenv line in `server.js` and `seed.js`, or use a different network |
| Atlas "authentication failed" | Wrong database user password in `MONGO_URI`, or special characters in it |
| Notes download shows "Cannot GET" | PDF filename does not match the `fileUrl` in the database, or the file is not in `backend/public/notes/` |
| First load is very slow after deploying | Free Render service waking up from sleep |

---

## Security notes

- Passwords are hashed with bcrypt and never returned by the API
- Secrets live in environment variables and are excluded from git
- Admin routes are checked on the server, not only hidden in the UI
- Meet links are format checked on the server, but the server cannot confirm the meeting itself exists

---

## Roadmap

- Create Meet links automatically with the Google Calendar API
- Email verification on signup
- Real time chat between student and tutor
- Admin upload for notes, with cloud file storage
- Payments and class packages
- Class reminders by email

---

## Author

**Priya**, B.Tech CSE (AI & ML) student.
Built as a capstone project and meant to keep growing beyond it.
