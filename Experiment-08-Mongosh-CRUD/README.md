# Experiment 8: MongoDB CRUD using mongosh
**Aim:** Insert five student records, find age greater than 20, update using `$set` and delete one student.

## Run
Connect to MongoDB using `mongosh`, then run `load("crud.mongodb.js")` from the folder containing the script, or paste its commands into mongosh. If you already ran the experiment, clear the test records or use a fresh database to avoid duplicate roll numbers.

Expected: five inserted documents; `$gt: 20` finds students older than 20; update changes ECE102 age to 22; delete removes ECE104; four records remain.
