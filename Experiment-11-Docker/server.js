import express from 'express';
import mongoose from 'mongoose';
const app = express(); app.use(express.json());
const schema = new mongoose.Schema({ rollNo: String, name: String, age: Number, branch: String });
const Student = mongoose.model('DockerStudent', schema);
app.get('/', (req, res) => res.send('Student API is running in Docker'));
app.get('/students', async (req, res) => { try { res.json(await Student.find()); } catch { res.status(500).json({ error: 'Database error' }); } });
const port = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI || 'mongodb://mongo:27017/studentDB';
try { await mongoose.connect(uri); console.log('MongoDB connected'); app.listen(port, '0.0.0.0', () => console.log(`API running on port ${port}`)); }
catch (e) { console.error('MongoDB connection failed:', e.message); process.exit(1); }
