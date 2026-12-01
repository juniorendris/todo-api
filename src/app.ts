import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';

import {errorHAndler} from'./middlewares/errorHandler.js'
import {notFound} from './middlewares/notFound.js'

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 3. API Routes
// app.use('/api/v1/users', userRoutes);

// 4. 404 Handler
app.use(notFound);
// 5. Centralized Error Handler
app.use(errorHAndler);


export default app;
