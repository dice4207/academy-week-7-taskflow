import mongoose from 'mongoose';

export const taskPriorities = ['low', 'normal', 'high'];

const taskSchema = new mongoose.Schema({
  title: { type: String, trim: true, required: true, maxlength: 120 },
  status: { type: String, enum: ['todo', 'done'], default: 'todo' },
  priority: { type: String, enum: taskPriorities, default: 'normal', required: true },
  dueDate: { type: Date, default: null },
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
