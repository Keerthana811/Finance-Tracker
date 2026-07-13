# Personal Finance Tracker

A full-stack personal finance tracker with JWT authentication, transaction
management, budget alerts, dashboard charts, and CSV export.

**Stack:** React (Vite) · Spring Boot · Spring Security (JWT) · Spring Data JPA · MySQL

---

## Features

- 🔐 **Auth** — signup/login, JWT-based, each user only sees their own data
- 💵 **Transactions** — add/edit/delete income & expenses with category, date, amount
- 📊 **Dashboard** — pie chart (spending by category) and bar chart (income vs expense), built with Recharts
- 🎯 **Budgets** — set a monthly limit per category, see a progress bar, get an over-budget alert
- 📁 **Export** — download the current month's transactions as CSV

## Project structure

```
personal-finance-tracker/
├── backend/                 Spring Boot API
│   ├── pom.xml
│   └── src/main/java/com/financetracker/
│       ├── config/          Security config, exception handling
│       ├── controller/      REST endpoints (auth, transactions, budgets, reports)
│       ├── dto/             Request/response objects
│       ├── model/           JPA entities (User, Transaction, Budget)
│       ├── repository/      Spring Data JPA repositories
│       └── security/        JWT filter, JWT util, UserDetailsService
├── frontend/                React app (Vite)
│   └── src/
│       ├── api/              axios instance (attaches JWT to requests)
│       ├── context/          AuthContext (login state)
│       ├── components/       Navbar, PrivateRoute
│       └── pages/            Login, Signup, Dashboard, Transactions, Budgets
└── README.md
```

## Prerequisites

- Java 17+
- Maven
- Node.js 18+ and npm
- MySQL Server running locally

## Getting started

### 1. Clone and configure

```bash
git clone <your-repo-url>
cd personal-finance-tracker
```

Open `backend/src/main/resources/application.properties` and set your MySQL credentials:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

The database `finance_tracker` is created automatically on first run.

### 2. Run the backend

```bash
cd backend
mvn spring-boot:run
```

Runs on **http://localhost:8080**. Hibernate auto-creates the `users`,
`transactions`, and `budgets` tables.

### 3. Run the frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Runs on **http://localhost:5173**.

### 4. Use it

1. Go to `/signup` and create an account
2. Add income/expense transactions
3. Set monthly budgets per category
4. Export the month's transactions as CSV from the Transactions page

## API overview

| Method | Endpoint | Auth required | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create account, returns JWT |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/transactions` | Yes | List current user's transactions |
| POST | `/api/transactions` | Yes | Create a transaction |
| PUT | `/api/transactions/{id}` | Yes | Update a transaction |
| DELETE | `/api/transactions/{id}` | Yes | Delete a transaction |
| GET | `/api/budgets?month=&year=` | Yes | List budgets for a month, with spend calculated |
| POST | `/api/budgets` | Yes | Create a budget |
| PUT | `/api/budgets/{id}` | Yes | Update a budget |
| DELETE | `/api/budgets/{id}` | Yes | Delete a budget |
| GET | `/api/reports/export?month=&year=` | Yes | Download CSV of that month's transactions |

All authenticated endpoints expect `Authorization: Bearer <token>`.

## Notes

- CORS is configured for `http://localhost:5173` in `SecurityConfig.java`. Update `setAllowedOrigins` if you deploy the frontend elsewhere.
- The JWT secret in `application.properties` is for local development only — replace it before deploying anywhere public.
- Export is CSV (not PDF) to keep dependencies minimal; it opens fine in Excel/Google Sheets.

## License

Free to use for learning, portfolio, and interview projects.
# Finance-Tracker
