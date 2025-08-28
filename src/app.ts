import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import router from '@/routes/index.js';

const app = express();

// Security & middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());

// Logging
app.use(morgan('dev'));

// Routes
app.use('/api', router);

export default app;
