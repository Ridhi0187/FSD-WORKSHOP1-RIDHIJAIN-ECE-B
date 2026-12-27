# Experiment 12: MERN Student Management System, Docker and Render
**Aim:** Build a React frontend, Express/Mongoose backend and MongoDB student database; containerize and prepare deployment.

## Local development
Terminal 1:
```bash
cd backend && npm install
cp .env.example .env
# Set MONGODB_URI to local MongoDB or Atlas
npm run dev
```
Terminal 2:
```bash
cd frontend && npm install
cp .env.example .env
npm run dev
```
Open the Vite URL (usually `http://localhost:5173`). Add and delete student records. Refresh to verify persistence.

## Docker
From this experiment folder, run `docker compose up --build`. Open `http://localhost:8080`. For this local compose setup, the frontend image is built with `http://localhost:5000` as API URL; if using a different host, change the build argument and rebuild. For production, use a public backend URL.

## Render deployment outline
1. Push the complete project to GitHub.
2. Create a MongoDB Atlas database and configure a database user and restricted network access as appropriate.
3. Deploy backend as a Render Web Service using root directory `backend`, build command `npm install`, start command `npm start`; set `MONGODB_URI`, `CLIENT_ORIGIN` (deployed frontend origin) and `PORT` if required by the platform.
4. Deploy frontend as a Render Static Site using root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`; set `VITE_API_BASE_URL` to the deployed backend URL, then rebuild/redeploy.
5. If using Render Docker services instead, use the Dockerfiles in each folder and configure the same environment variables. Ensure the backend binds to `0.0.0.0` and uses the platform port.
6. Test `/health`, list students, add a record, refresh and verify the record remains in Atlas.

Never place MongoDB credentials in frontend `VITE_` variables. Those values are public in the browser build. Set secrets only in backend service environment settings.
