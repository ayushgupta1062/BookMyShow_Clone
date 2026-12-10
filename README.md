# BookMyShow Clone

BookMyShow Clone is a full-stack cinema booking portfolio demo. Browse films, choose a showtime, explore the seat map, and confirm a simulated booking. The booking assistant works without an AI subscription, and the admin dashboard manages the catalog, venues, and schedule.

[Live demo](https://book-my-show-clone-neon.vercel.app/)

## 📸 Screenshots

<img width="1914" height="916" alt="Screenshot 2026-04-27 011001" src="https://github.com/user-attachments/assets/5caff43d-45fc-4454-871f-1cbdea27775d" />

*Modern Home Page with Trending Movies*

<img width="1907" height="917" alt="Screenshot 2026-04-27 011348" src="https://github.com/user-attachments/assets/48e0bfef-2335-4ff3-b785-81b6e3693763" />

*Interactive Seat Selection UI*

<img width="1914" height="924" alt="Screenshot 2026-04-27 011514" src="https://github.com/user-attachments/assets/400424c6-fba7-40a2-8a06-df1d58cf3375" />

*User Booking History & Profile*

## Run locally

Use JDK 21 or later and Node.js 22.12 or later. From the project root, run the Spring Boot backend with its local H2 profile.

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

In a second terminal, start Vite.

```powershell
cd bms-frontend
npm ci
npm run dev
```

Open http://localhost:5173. The local profile seeds sample movies and venues in memory. Sign up normally to try checkout. To test the admin dashboard, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the backend environment before starting it.

## Deploy on free plans

### Neon and Render

Create a Neon Free PostgreSQL project. Choose a region near the Render service. In the existing Render web service, use the repository's Dockerfile and set the following environment variables. Keep their values in Render.

| Variable | Value |
| --- | --- |
| `DATABASE_JDBC_URL` | `jdbc:postgresql://<neon-host>:5432/<database>?sslmode=require` |
| `DATABASE_USERNAME` | The Neon database role |
| `DATABASE_PASSWORD` | The Neon database role password |
| `JWT_SECRET` | A new random secret with at least 32 bytes of randomness |
| `CORS_ALLOWED_ORIGINS` | `https://book-my-show-clone-neon.vercel.app` |
| `ADMIN_EMAIL` and `ADMIN_PASSWORD` | Optional credentials to provision a private admin account |
| `DEMO_SEED` | Defaults to `true`. Set to `false` when managing the schedule entirely by hand |

Set the Render health check path to `/actuator/health/readiness`. Choose the Free instance type. Leave the `local` Spring profile inactive in Render.

An empty PostgreSQL database gets a demo catalog and upcoming screenings. Existing Railway/MySQL accounts and bookings require a separate migration. The application can also use an existing MySQL database with an updated JDBC URL and credentials.

For a deployment that previously used credentials from the repository, rotate the old database password and JWT signing secret. Review the roles of any accounts transferred from the old database before reopening the service.

Neon Free has usage limits and scales compute to zero when idle. Render Free can take about a minute to wake. The Vercel build bundles a public movie catalog in `bms-frontend/src/services/catalogSnapshot.json` for immediate browsing and refreshes it from Render in the background. Refresh the bundled catalog when publishing a new demo lineup. Showtimes and booking use live data. The chatbot uses its built-in booking flow by default.

### Vercel

Keep the existing Vercel project and production domain. Set the project root directory to `bms-frontend`, use the Vite framework preset, and set `VITE_API_URL` to the Render origin without the trailing `/api`. The app defaults to the original Render origin at build time. Deploy the GitHub production branch and verify the home page, a direct `/movies` visit, and a test booking.

## Verify

```powershell
.\mvnw.cmd test
cd bms-frontend
npm run lint
npm run build
```
