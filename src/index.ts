import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import * as StellarSdk from '@stellar/stellar-sdk';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'online', 
    service: 'GateLink API',
    stellar_sdk_version: '14.6.1'
  });
});

app.listen(port, () => {
  console.log(`⚡️[server]: GateLink API is running at http://localhost:${port}`);
});
