# Experiment 4: Basic GraphQL API
**Aim:** Define a Student schema, query type and resolvers, then expose GraphiQL through Express.

## Run
```bash
npm install
node server.js
```
Open `http://localhost:4000/graphql` and run:
```graphql
query { students { id name age branch } }
```
Single record:
```graphql
query { student(id: "1") { name branch } }
```
Expected results contain Aarav and Diya and only the requested fields. `express-graphql` is used as the manual's compatible example integration.
