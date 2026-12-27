# Experiment 7: MongoDB database and collection setup
**Aim:** Create database `studentDB` and collection `students`, insert a sample document and verify it.

## Run
1. Start local MongoDB and open `mongosh`, or connect to your Atlas cluster using its provided shell connection string.
2. Run commands in `commands.txt` one at a time. `setup.mongodb.js` is also supplied as a mongosh script (`mongosh setup.mongodb.js` when connected to the intended server).
3. Run `show dbs`, `show collections` and `db.students.find()`.

MongoDB creates the database when data is first stored. Do not expose Atlas passwords or unrestricted IP access.
