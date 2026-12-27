import { useEffect, useState } from 'react';
const API = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');
export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ rollNo: '', name: '', age: '', branch: '' });
  const [message, setMessage] = useState('');
  async function loadStudents() {
    try { const r = await fetch(`${API}/api/students`); if (!r.ok) throw new Error('Could not load students'); setStudents(await r.json()); }
    catch (e) { setMessage(e.message); }
  }
  useEffect(() => { loadStudents(); }, []);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function addStudent(e) {
    e.preventDefault(); setMessage('');
    try {
      const r = await fetch(`${API}/api/students`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, age: Number(form.age) }) });
      const data = await r.json(); if (!r.ok) throw new Error(data.error || 'Could not add student');
      setForm({ rollNo: '', name: '', age: '', branch: '' }); setMessage('Student added'); await loadStudents();
    } catch (e) { setMessage(e.message); }
  }
  async function deleteStudent(id) {
    try { const r = await fetch(`${API}/api/students/${id}`, { method: 'DELETE' }); const data = await r.json(); if (!r.ok) throw new Error(data.error || 'Delete failed'); setMessage('Student deleted'); await loadStudents(); }
    catch (e) { setMessage(e.message); }
  }
  return <main className="container"><h1>Student Management System</h1><form onSubmit={addStudent} className="student-form">
    <input name="rollNo" placeholder="Roll No" value={form.rollNo} onChange={change} required />
    <input name="name" placeholder="Name" value={form.name} onChange={change} required />
    <input name="age" type="number" min="0" placeholder="Age" value={form.age} onChange={change} required />
    <input name="branch" placeholder="Branch" value={form.branch} onChange={change} required />
    <button type="submit">Add Student</button></form>
    {message && <p role="status">{message}</p>}<h2>Students</h2>
    {students.length === 0 ? <p>No students found.</p> : <div className="table-wrap"><table><thead><tr><th>Roll No</th><th>Name</th><th>Age</th><th>Branch</th><th>Action</th></tr></thead><tbody>
      {students.map(s => <tr key={s._id}><td>{s.rollNo}</td><td>{s.name}</td><td>{s.age}</td><td>{s.branch}</td><td><button className="delete" onClick={() => deleteStudent(s._id)}>Delete</button></td></tr>)}
    </tbody></table></div>}</main>;
}
