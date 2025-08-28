import dotenv from 'dotenv';
import { createServer } from 'http';
import app from '@/app.js';
import config from '@/config/config.js';

dotenv.config();

const server = createServer(app);

server.listen(config.port, () => {
  console.log(`🚀 Server listening on http://localhost:${config.port}`);
});
