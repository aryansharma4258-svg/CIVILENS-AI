import express from 'express';
import cors from 'cors';
import fs from 'fs';
import analyze from './api/analyze.js';
import complaint from './api/complaint.js';

try {
  const envFile = fs.readFileSync('.env.local', 'utf8');
  envFile.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      process.env[match[1].trim()] = match[2].trim();
    }
  });
} catch (e) {
  console.log('No .env.local found');
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.post('/api/analyze', analyze);
app.post('/api/complaint', complaint);

const PORT = 3001;
const server = app.listen(PORT, () => {
  console.log(`API Server running on http://localhost:${PORT}`);
});

setInterval(() => {}, 10000); // keep alive
