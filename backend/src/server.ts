import app from './app.js';
import { env } from './config/env.js';

app.get('/', (_req, res) => {
  res.json({
    message: 'CRM Backend API is running successfully!',
    status: 'ok',
    health: '/api/health',
  });
});

app.listen(env.port, () => {
  console.log(`CRM API server running on http://localhost:${env.port}`);
});
