import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
const schema = new mongoose.Schema({
  rollNo: { type: String, required: true, trim: true, unique: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });
const Student = mongoose.model('MERNStudent', schema);
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/students', async (req, res, next) => { try { res.json(await Student.find().sort({ createdAt: -1 })); } catch (e) { next(e); } });
app.post('/api/students', async (req, res, next) => { try { res.status(201).json(await Student.create(req.body)); } catch (e) { next(e); } });
app.delete('/api/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid ID' });
    const doc = await Student.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (e) { next(e); }
});
app.put('/api/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid ID' });
    const doc = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doc) return res.status(404).json({ error: 'Student not found' });
    res.json(doc);
  } catch (e) { next(e); }
});
app.use((err, req, res, next) => { console.error(err); res.status(err.name === 'ValidationError' || err.code === 11000 ? 400 : 500).json({ error: err.message }); });
const port = process.env.PORT || 5000;
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
try { await mongoose.connect(process.env.MONGODB_URI); console.log('MongoDB connected'); app.listen(port, '0.0.0.0', () => console.log(`Backend running on ${port}`)); }
catch (e) { console.error(e.message); process.exit(1); }
