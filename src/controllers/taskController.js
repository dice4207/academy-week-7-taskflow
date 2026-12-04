import mongoose from 'mongoose';
import Task, { taskPriorities } from '../models/Task.js';

function view(task) {
  return { id: task.id, title: task.title, status: task.status, priority: task.priority, dueDate: task.dueDate };
}

export async function listTasks(req, res) {
  const tasks = await Task.find().sort({ createdAt: -1 }).limit(100);
  res.json(tasks.map(view));
}

export async function createTask(req, res) {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title || title.length > 120) return res.status(400).json({ error: 'Title must contain 1–120 characters.' });
  const { priority = 'normal' } = req.body ?? {};
  if (!taskPriorities.includes(priority)) return res.status(400).json({ error: 'Use priority low, normal, or high.' });
  const task = await Task.create({ title, priority });
  res.status(201).json(view(task));
}

export async function updateTask(req, res) {
  const body = req.body ?? {};
  const changes = {};
  if (Object.hasOwn(body, 'status')) {
    if (!['todo', 'done'].includes(body.status)) return res.status(400).json({ error: 'Use status todo or done.' });
    changes.status = body.status;
  }
  if (Object.hasOwn(body, 'priority')) {
    if (!taskPriorities.includes(body.priority)) return res.status(400).json({ error: 'Use priority low, normal, or high.' });
    changes.priority = body.priority;
  }
  if (!Object.keys(changes).length) return res.status(400).json({ error: 'Provide a status or priority.' });
  if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(404).json({ error: 'Task not found.' });
  const task = await Task.findByIdAndUpdate(req.params.id, changes, { new: true, runValidators: true });
  if (!task) return res.status(404).json({ error: 'Task not found.' });
  res.json(view(task));
}

export async function deleteTask(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) return res.status(404).json({ error: 'Task not found.' });
  if (!await Task.findByIdAndDelete(req.params.id)) return res.status(404).json({ error: 'Task not found.' });
  res.sendStatus(204);
}
