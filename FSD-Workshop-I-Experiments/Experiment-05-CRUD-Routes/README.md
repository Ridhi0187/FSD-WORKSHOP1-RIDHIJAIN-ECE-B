# Experiment 5: GET, POST, PUT and DELETE routes in Node.js
**Aim:** Implement in-memory student CRUD with the built-in HTTP module.

## Run
```bash
npm install
node server.js
```
Test in Postman (Body → raw → JSON):
- `GET http://localhost:3000/students`
- `POST http://localhost:3000/students` body `{"name":"Diya","age":21}`
- `PUT http://localhost:3000/students/ID_FROM_POST` body `{"name":"Diya Sharma","age":22}`
- `DELETE http://localhost:3000/students/ID_FROM_POST`

POST returns 201; GET/PUT/DELETE successful responses return 200. Invalid JSON/data returns 400; missing record/route returns 404. Records are in memory and reset when the server stops.
