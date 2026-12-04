import { timingSafeEqual } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { connectDatabase } from './config/db.js';
import tasks from './routes/taskRoutes.js';
import { handleError } from './middleware/handleError.js';

const app = express();
app.use(express.json({ limit: '16kb' }));
app.get('/api/health', (req, res) => res.json({ ok: true }));
function requireLabToken(req, res, next) {
  const token = process.env.TASKFLOW_API_TOKEN;
  if (!token) return next();

  const expected = Buffer.from('Bearer ' + token);
  const supplied = Buffer.from(req.get('authorization') || '');
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return res.set('WWW-Authenticate', 'Bearer').status(401).json({ error: 'Lab token required.' });
  }
  next();
}

app.use('/api/tasks', requireLabToken, tasks);
app.use(handleError);

export default app;

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await connectDatabase();
  } catch (error) {
    console.error('MongoDB connection failed:', error.name);
    process.exit(1);
  }
  const port = Number(process.env.PORT || 5000);
  app.listen(port, '0.0.0.0', () => console.log('TaskFlow API on port ' + port));
}
