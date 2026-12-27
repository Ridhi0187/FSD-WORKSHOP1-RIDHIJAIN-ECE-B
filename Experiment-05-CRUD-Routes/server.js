import http from 'node:http';
let students = [{ id: 1, name: 'Aarav', age: 20 }];
const send = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
};
const readBody = (req) => new Promise((resolve, reject) => {
  let raw = '';
  req.on('data', chunk => { raw += chunk; if (raw.length > 1e6) reject(new Error('Request body too large')); });
  req.on('end', () => {
    try { resolve(raw ? JSON.parse(raw) : {}); }
    catch { reject(new Error('Invalid JSON')); }
  });
  req.on('error', reject);
});
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/students' && req.method === 'GET') return send(res, 200, students);
  if (url.pathname === '/students' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      if (typeof body.name !== 'string' || !body.name.trim() || !Number.isInteger(body.age) || body.age < 0)
        return send(res, 400, { error: 'name and non-negative integer age are required' });
      const student = { id: Date.now(), name: body.name.trim(), age: body.age };
      students.push(student); return send(res, 201, student);
    } catch (e) { return send(res, 400, { error: e.message }); }
  }
  const match = url.pathname.match(/^\/students\/(\d+)$/);
  if (match && req.method === 'PUT') {
    try {
      const id = Number(match[1]); const body = await readBody(req);
      const student = students.find(s => s.id === id);
      if (!student) return send(res, 404, { error: 'Student not found' });
      if (body.name !== undefined) { if (typeof body.name !== 'string' || !body.name.trim()) return send(res, 400, { error: 'Invalid name' }); student.name = body.name.trim(); }
      if (body.age !== undefined) { if (!Number.isInteger(body.age) || body.age < 0) return send(res, 400, { error: 'Invalid age' }); student.age = body.age; }
      return send(res, 200, student);
    } catch (e) { return send(res, 400, { error: e.message }); }
  }
  if (match && req.method === 'DELETE') {
    const id = Number(match[1]); const before = students.length;
    students = students.filter(s => s.id !== id);
    return before === students.length ? send(res, 404, { error: 'Student not found' }) : send(res, 200, { message: 'Student deleted' });
  }
  return send(res, 404, { error: 'Route not found' });
});
server.listen(3000, () => console.log('CRUD server running at http://localhost:3000'));
