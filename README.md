# Seemab Qureshi – Full Stack Portfolio (COMP229 Assignment 4)

MERN portfolio: React (Vite) frontend + Express / MongoDB Atlas backend with JWT sign in and user roles.
Assignment 4 adds testing, performance optimization, cloud deployment and CI/CD.

- **Live site:** https://seemab-portfolio-assignment4.vercel.app/
- **Live API:** https://comp229-assignment4-242x.onrender.com (first request can take ~50 seconds while the free server wakes up)
- **GitHub:** https://github.com/seemab01/COMP229-Assignment4

## Testing (Assignment 4)
Run these from the `Client` folder:

| Test | Command | File |
|---|---|---|
| Unit test (Vitest + React Testing Library) | `npm test` | `src/_tests_/Footer.test.jsx` |
| E2E test (Cypress), needs `npm run dev` running | `npx cypress run` | `cypress/e2e/portfolio.cy.js` |

## Performance (Assignment 4)
- Pages are lazy loaded with `React.lazy` + `Suspense` (smaller first download)
- Images on the Services page use `loading="lazy"`
- Added a meta description and `robots.txt` (SEO)
- Darker button color so white text has enough contrast (accessibility)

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
