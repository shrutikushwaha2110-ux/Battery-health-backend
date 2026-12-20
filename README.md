# Battery Health Monitoring Dashboard

Follow one battery cell from a simulated reading to a live chart. The API stores telemetry in MongoDB, flags readings outside configured limits and exposes trends for a React dashboard.

![Voltage readings over time in the battery dashboard](docs/preview.webp)

## Architecture

| Layer | Responsibility |
| --- | --- |
| [Simulator](battery-health-backend/scripts/simulateData.js) | Send synthetic readings every three seconds. |
| [Express API](battery-health-backend/routes/telemetry.js) | Authenticate requests, validate readings and serve cell history, trends and alerts. |
| [Storage](battery-health-backend/models/) | Persist users and time-stamped telemetry with Mongoose. |
| [Dashboard](frontend/src/) | Render current readings and Chart.js trends in React. |

The alert logic uses voltage and temperature thresholds. The simulator illustrates the data flow and does not establish real-world failure prediction.

## Run a local demo

Use Node.js 22 or 24, npm and a local MongoDB instance. Keep this prototype on a private development machine. Use fresh local credentials and a disposable database.

### 1. Start the API

```sh
git clone https://github.com/shrutikushwaha2110-ux/Battery-health-backend.git
cd Battery-health-backend
cd battery-health-backend
npm install
npm run setup
```

Review `MONGO_URI` in the generated private `.env` before starting. Setup generates a random 32-byte `SESSION_SIGNING_KEY` and refuses to overwrite existing files. When upgrading, retire the old environment file, run setup again and restore only the database connection and port settings. Replace the signing key on every running instance and restart to revoke old tokens.

Public registration creates operators only. To create or reset the reserved admin account, run this in PowerShell with a fresh password of at least 16 characters and at most 72 bytes. Existing administrators must reset before signing in.

```powershell
$secret = Read-Host 'New admin password' -AsSecureString
try {
  $env:NEW_ADMIN_PASSWORD = [Net.NetworkCredential]::new('', $secret).Password
  npm run admin:rotate
} finally {
  Remove-Item Env:NEW_ADMIN_PASSWORD
  $secret.Dispose()
}
```

With local MongoDB running, run the authentication tests and start the API.

```sh
npm test
npm start
```

Wait for the database connection and server startup messages. If startup fails, check that MongoDB is running and port 4000 is free.

### 2. Start the dashboard

In another terminal at the repository root:

```sh
cd frontend
npm install
npm start
```

Open [localhost:3000](http://localhost:3000). The [API client](frontend/src/utils/api.js) expects port 4000. Register a demo user and sign in.

### 3. Generate data

Use a local login token from `POST /api/auth/login` for `SIM_TOKEN` in the backend environment. Set `SIM_CELL` to the cell ID you want to follow. From the repository root in a third terminal:

```sh
cd battery-health-backend
node scripts/simulateData.js
```

Select the matching cell in the dashboard. If the chart is empty, compare the simulator’s cell ID with the dashboard selection and confirm the token is current. Stop the simulator with Ctrl+C.

## API reference

All paths below are relative to `/api/telemetry` and require a bearer token.

| Method | Path | Result |
| --- | --- | --- |
| POST | `/` | Store a reading |
| GET | `/cell/:cellId` | Paginated readings |
| GET | `/trends/:cellId` | Aggregated time series |
| GET | `/anomalies/:cellId` | Recent threshold alerts |

See [the architecture notes](ARCHITECTURE.md) for more detail.
