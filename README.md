# Seemab Qureshi – Full Stack Portfolio (COMP229 Assignment 3)

MERN portfolio: React (Vite) frontend + Express / MongoDB backend with JWT sign in and user roles.

- **Live site:** https://seemab-portfolio-assignment3.vercel.app/
- **Live API:** https://comp229-assignment3-nzvq.onrender.com (first request can take ~50 seconds while the free server wakes up)
- **GitHub:** https://github.com/seemab01/COMP229-Assignment3

## Setup
1. Create a `.env` file in this folder (copy `.env.example`) and set `MONGO_URI` and `JWT_SECRET`.
2. Install packages:
   ```
   npm install
   cd Client && npm install
   ```
3. Run both servers (from the `Client` folder):
   ```
   npm run dev
   ```
   React: http://localhost:5174 – Express API: http://localhost:3000

## Admin account (hardcoded)
When the server connects to MongoDB it creates the admin user if it does not exist:

| Email | Password |
|---|---|
| admin@portfolio.com | admin123 |

(Change with `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`.) Everyone else signs up from the **Sign Up** page and gets the `user` role.

## Roles
| | Visitor | User | Admin |
|---|---|---|---|
| View projects / education | ✔ | ✔ | ✔ |
| Send contact message | ✔ | ✔ | ✔ |
| View contact messages | | ✔ | ✔ |
| Add / edit / delete projects, education, messages | | | ✔ |

## API
| Method | URL | Access |
|---|---|---|
| POST | /auth/signup | public |
| POST | /auth/signin | public |
| GET | /auth/signout | public |
| GET | /api/projects, /api/qualifications | public |
| POST / PUT / DELETE | /api/projects, /api/qualifications | admin |
| POST | /api/contacts | public |
| GET | /api/contacts | signed in |
| PUT / DELETE | /api/contacts/:id | admin |
| GET / DELETE | /api/users | admin |
