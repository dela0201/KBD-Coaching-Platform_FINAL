# KBD Coaching Platform

This ZIP contains the frontend, Express backend and SQLite schema for the merged application.

## Run locally on Windows

Install Node.js 20.17 or newer within the Node 20 series. In PowerShell, open the extracted `KBD-Coaching-Platform` folder and run:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
notepad .env
```

In `.env`, set `KBD_ADMIN_EMAIL`, choose a `KBD_ADMIN_PASSWORD` of at least 12 characters and set `SESSION_SECRET` to a random value. Generate a value by running:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Save `.env`, then run:

```powershell
npm start
```

Open [http://localhost:5000](http://localhost:5000). The ZIP includes the merged SQLite database and matching programme upload. Startup runs database migrations and creates the configured Admin account if needed. If you configure the same email as an existing Admin, use its existing password. Accept the terms and choose the Coach sign-in option to sign in as Admin. Express serves the frontend and API together at this address.

## Existing data and hosting

The ZIP also includes the database schema and optional seed data for a fresh installation. To start with an empty database, set both database and upload paths to new locations in your local configuration. To use an existing installation, keep its configured database and upload paths and back up those files before upgrading. Keep your deployment environment settings, including the session secret, in your hosting configuration.

See [backend/README.md](backend/README.md) for migrations, optional test accounts and further configuration.
