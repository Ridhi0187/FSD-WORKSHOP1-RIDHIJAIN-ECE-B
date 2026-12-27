# Experiment 6: Express server serving separate HTML pages
**Aim:** Serve `index.html`, `about.html` and `contact.html` through Express routes using asynchronous `fs.readFile()`.

## Run
```bash
npm install
node server.js
```
Visit `http://localhost:3000/`, `/about` and `/contact`. An unknown URL such as `/services` returns 404 `Page not found`.
