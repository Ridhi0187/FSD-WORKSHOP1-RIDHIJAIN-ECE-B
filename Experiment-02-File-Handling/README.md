# Experiment 2: File CRUD using Node.js fs
**Aim:** Create, read, append/update and delete a text file using asynchronous promise-based fs methods.

## Run
```bash
npm install
node file-crud.js
```
The program creates `notes.txt`, displays original content, appends a line, displays updated content and deletes the file. To inspect the file manually, temporarily comment out `await unlink(file)`.
