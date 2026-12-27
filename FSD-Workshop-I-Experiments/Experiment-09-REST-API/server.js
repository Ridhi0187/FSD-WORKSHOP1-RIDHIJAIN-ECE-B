import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(express.json());
const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, trim: true, unique: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true });
const Student = mongoose.model('Student', studentSchema);
app.get('/', (req, res) => res.send('Student REST API is running'));
app.post('/students', async (req, res, next) => {
  try { const student = await Student.create(req.body); res.status(201).json(student); }
  catch (e) { next(e); }
});
app.get('/students', async (req, res, next) => {
  try { res.json(await Student.find().sort({ createdAt: -1 })); }
  catch (e) { next(e); }
});
app.put('/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid student ID' });
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (e) { next(e); }
});
app.delete('/students/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid student ID' });
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (e) { next(e); }
});
app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === 'ValidationError' || err.code === 11000 || err instanceof SyntaxError)
    return res.status(400).json({ error: err.message });
  res.status(500).json({ error: 'Internal server error' });
});
const PORT = process.env.PORT || 3000;
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing. Create a .env file.');
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`API running on port ${PORT}`));
} catch (error) { console.error('MongoDB connection failed:', error.message); process.exit(1); }
