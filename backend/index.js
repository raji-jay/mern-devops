const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/todo';
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Mongo connected'))
  .catch((err) => console.error('Mongo connect error', err));

const taskSchema = new mongoose.Schema({ title: String, done: Boolean });
const Task = mongoose.model('Task', taskSchema);

// GET all tasks
app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find().limit(100);
  res.json(tasks);
});

// POST new task
app.post('/api/tasks', async (req, res) => {
  const { title } = req.body;
  const t = new Task({ title, done: false });
  await t.save();
  res.status(201).json(t);
});

// PUT toggle done
app.put('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { done } = req.body;
  try {
    const task = await Task.findByIdAndUpdate(id, { done }, { new: true });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Error updating task' });
  }
});

// DELETE task
app.delete('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await Task.findByIdAndDelete(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Error deleting task' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'raji - Backend is running' });
});

app.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
