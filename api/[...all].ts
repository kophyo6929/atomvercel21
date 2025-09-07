import type { VercelRequest, VercelResponse } from '@vercel/node';
import app from '../backend/src/index';

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Set up serverless environment
  if (!process.env.NODE_ENV) {
    process.env.NODE_ENV = 'production';
  }

  // Handle the request with Express app
  return app(req, res);
}