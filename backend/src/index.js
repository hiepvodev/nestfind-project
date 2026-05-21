import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import authRouter from './routes/auth.js';
import listingsRouter from './routes/listings.js';
import savesRouter from './routes/saves.js';
import { initDb } from './db.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());

app.use(async (req, res, next) => {
  const auth = req.headers.authorization?.split(' ')[1];
  if (auth) {
    try {
      const decoded = jwt.verify(auth, process.env.JWT_SECRET || 'nestfind_secret');
      req.user = decoded;
    } catch (error) {
      req.user = null;
    }
  }
  next();
});

app.use('/api/auth', authRouter);
app.use('/api/listings', listingsRouter);
app.use('/api/saves', savesRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, async () => {
  await initDb();
  console.log(`NestFind backend running on http://localhost:${port}`);
});
