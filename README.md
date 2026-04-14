# 📚 Online Course Registration System
A full-stack MERN application for managing course registrations with role-based access, JWT authentication, and email notifications.

---

## 🗂 Folder Structure

```
course-registration/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── email.js           # Nodemailer setup + sendEnrollmentEmail()
│   ├── controllers/
│   │   ├── authController.js       # Register, Login
│   │   ├── courseController.js     # CRUD for courses
│   │   └── enrollmentController.js # Enroll, view enrollments
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT protect + role authorization
│   │   └── errorMiddleware.js  # Global error handler + 404
│   ├── models/
│   │   ├── User.js            # name, email, password, role
│   │   ├── Course.js          # title, description, instructor, duration, prerequisites
│   │   └── Enrollment.js      # userId, courseId (unique pair)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   └── enrollmentRoutes.js
│   ├── scripts/
│   │   └── seedAdmin.js       # One-time script to create admin user
│   ├── server.js              # Express app entry point
│   ├── package.json
│   └── .env.example           # Copy this to .env and fill in values
│
├── frontend/
│   ├── css/
│   │   └── style.css          # All styles
│   ├── js/
│   │   └── api.js             # Shared fetch helpers, auth utilities
│   ├── index.html             # Login + Register page
│   ├── student.html           # Student dashboard
│   └── admin.html             # Admin dashboard
│
├── CourseRegistration.postman_collection.json
└── README.md
```

---

## ⚙️ Setup Instructions

### Step 1 — Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (local) **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A code editor (VS Code recommended)

---

### Step 2 — Clone / Download the project
```bash
# If using git:
git clone <your-repo-url>
cd course-registration
```

---

### Step 3 — Set up the Backend

```bash
cd backend
npm install
```

Copy the example env file and fill it in:
```bash
cp .env.example .env
```

Open `.env` and set:
```
MONGO_URI=mongodb://localhost:27017/course_registration
JWT_SECRET=choose_a_long_random_secret
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your_mailtrap_user
EMAIL_PASS=your_mailtrap_pass
PORT=5000
```

> **Email tip:** Sign up for a free [Mailtrap](https://mailtrap.io) account for development.  
> It catches outgoing emails so nothing reaches real inboxes.  
> For production, switch to Gmail (see `.env.example` comments).

---

### Step 4 — Create the Admin User

Run the seed script once:
```bash
node scripts/seedAdmin.js
```

This creates:
- **Email:** admin@example.com  
- **Password:** admin123  
- ⚠️ Change this in production!

---

### Step 5 — Start the Backend

```bash
# Development (auto-restarts on changes):
npm run dev

# Production:
npm start
```

You should see:
```
✅ MongoDB connected: localhost
🚀 Server running on http://localhost:5000
```

---

### Step 6 — Open the Frontend

No build step needed! Just open the frontend files in a browser.

**Option A — Direct file open:**
Double-click `frontend/index.html` in your file explorer.

**Option B — Use VS Code Live Server (recommended):**
1. Install the "Live Server" extension in VS Code
2. Right-click `frontend/index.html` → "Open with Live Server"

> **Important:** If the frontend is opened from a different port than `5000`,  
> make sure `BASE_URL` in `frontend/js/api.js` points to `http://localhost:5000/api`.

---

## 🧪 Testing with Postman

1. Open Postman
2. Import `CourseRegistration.postman_collection.json`
3. Login as admin or student → copy the `token` from the response
4. In the collection variables, paste the token into `TOKEN`
5. All authenticated requests will work automatically

---

## 🔐 API Reference

### Auth
| Method | Endpoint              | Access  | Description          |
|--------|-----------------------|---------|----------------------|
| POST   | `/api/auth/register`  | Public  | Register a student   |
| POST   | `/api/auth/login`     | Public  | Login (any role)     |

### Courses
| Method | Endpoint              | Access         | Description          |
|--------|-----------------------|----------------|----------------------|
| GET    | `/api/courses`        | Auth           | List all courses     |
| GET    | `/api/courses/:id`    | Auth           | Get one course       |
| POST   | `/api/courses`        | Admin only     | Create a course      |
| PUT    | `/api/courses/:id`    | Admin only     | Update a course      |
| DELETE | `/api/courses/:id`    | Admin only     | Delete a course      |

### Enrollments
| Method | Endpoint                  | Access         | Description               |
|--------|---------------------------|----------------|---------------------------|
| POST   | `/api/enrollments`        | Student only   | Enroll in a course        |
| GET    | `/api/enrollments/my`     | Student only   | Get my enrolled courses   |
| GET    | `/api/enrollments/all`    | Admin only     | Get all enrollments       |

---

## 🎯 Key Features Explained

### Prerequisite Tooltip + Enroll Button Logic
- If a course has prerequisites, the **Enroll button starts disabled**
- A `!` icon appears — hovering it shows a tooltip listing all prerequisites
- **On hover**, the Enroll button becomes enabled (`enableEnroll()` in `student.html`)
- This teaches students to acknowledge prerequisites before enrolling

### Email on Enrollment
- After successful enrollment, `sendEnrollmentEmail()` fires
- If the email fails (e.g. wrong SMTP config), enrollment **still succeeds** — the failure is logged and the frontend message changes to reflect it
- This graceful degradation is intentional and beginner-friendly

### JWT Flow
1. Login → server returns a JWT token (valid 7 days)
2. Frontend saves it in `localStorage`
3. Every API call sends it as `Authorization: Bearer <token>`
4. `protect` middleware verifies it on every protected route
5. `authorizeRoles()` further restricts by role (ADMIN / STUDENT)

---

## 🛠 Common Issues

| Problem | Solution |
|---|---|
| `MongoDB connection error` | Make sure MongoDB is running locally, or check your Atlas URI |
| `Not authorized, no token` | You're calling a protected route without logging in first |
| `Access denied. Role...` | A student is calling an admin route or vice versa |
| Email not sending | Check your SMTP credentials in `.env`; use Mailtrap for testing |
| CORS error in browser | Make sure backend is running on port 5000 and `cors()` is enabled |

---

## 📦 Tech Stack Summary

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Email | Nodemailer (SMTP) |
