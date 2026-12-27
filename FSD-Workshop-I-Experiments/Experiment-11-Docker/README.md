# Experiment 11: Dockerizing Node.js and MongoDB
**Aim:** Build a Node.js API image and run it with MongoDB locally in containers.

## Run (Docker Desktop must be running)
```bash
docker compose up --build
```
Open `http://localhost:3000/` and `http://localhost:3000/students`. Check `docker ps` and `docker compose logs -f`. Stop with `Ctrl+C`, then `docker compose down` (data volume remains); use `docker compose down -v` only if you intend to delete the database volume.

The Compose service name `mongo` is the hostname used by the app. Do not put real credentials in the Dockerfile or commit them.
