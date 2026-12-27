# Experiment 9: Express + MongoDB REST API
**Aim:** Create student CRUD endpoints with Express and Mongoose.

## Setup and run
```bash
npm install
cp .env.example .env
# Edit .env if your MongoDB URI differs
npm start
```
Ensure MongoDB is running. Never commit `.env`.

## Postman tests
- `POST http://localhost:3000/students` JSON: `{"rollNo":"ECE201","name":"Anaya","age":20,"branch":"ECE"}` (201)
- `GET http://localhost:3000/students` (200)
- `PUT http://localhost:3000/students/ID` JSON: `{"age":21}` (200; use `_id` from POST)
- `DELETE http://localhost:3000/students/ID` (200)

Invalid IDs/data return 400; missing records return 404. Root `/` displays an API status message.
