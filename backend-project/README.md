# Backend project (EPMS sample)

Quick notes to run this backend locally:

1. Create a MySQL database and user, or use your local MySQL server.
2. Edit `.env` (create if missing) with the DB credentials and SESSION_SECRET. Example:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=epms
SESSION_SECRET=some-long-secret
```

3. Option A: Use the included SQL script to initialize tables:

```powershell
# run the SQL file using the mysql client
mysql -u root -p < db-init.sql
```

4. Install dependencies and start the server:

```powershell
cd backend-project
npm install
npm start
```

The backend listens by default on port 4000. The frontend in this workspace expects the API base URL at `http://localhost:4000/api` and uses cookie-based sessions (withCredentials=true).

If you prefer the server to auto-create the `Users` table, the code in `routes/authRoutes.js` already ensures the `Users` table exists and inserts a default user (`admin` / `password123`) when empty.
