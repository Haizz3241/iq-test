import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleSendReport } from '../server/handlers';

/**
 * Vercel Function: POST /api/send-report
 * Also served locally by the Vite middleware in vite.config.ts.
 */
export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    await handleSendReport(req, res);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, error: 'INTERNAL_ERROR' }));
    } else {
      res.end();
    }
  }
}
