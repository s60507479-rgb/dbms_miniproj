import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pingDatabase } from './db';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try {
    await pingDatabase();
    res.json({ status: 'ok' });
  } catch (err) {
    res.status(500).json({ status: 'error', error: (err as Error).message });
  }
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${port}`);
});
