const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

router.get('/', auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post('/', auth, async (req, res) => {
  const { taskName, subject, estimatedTime, priority } = req.body;
  const task = new Task({ userId: req.user.id, taskName, subject, estimatedTime, priority });
  await task.save();
  res.json(task);
});

router.put('/:id', auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task || task.userId.toString() !== req.user.id) return res.status(404).json({ message: 'Task not found' });
  Object.assign(task, req.body);
  await task.save();
  res.json(task);
});

router.delete('/:id', auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task || task.userId.toString() !== req.user.id) return res.status(404).json({ message: 'Task not found' });
  await task.remove();
  res.json({ message: 'Task deleted' });
});

module.exports = router;
