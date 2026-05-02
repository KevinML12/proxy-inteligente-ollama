/**
 * Punto de entrada principal - Servidor Express
 * Proxy Inteligente para Ollama
 */

import express, { Express } from 'express';
import { setupLogger } from './middleware/logger.middleware';
import { generateTest } from './controllers/generate.controller';
import { SERVER_CONFIG } from './config/llm.config';

/**
 * Crea y configura la aplicación Express
 */
function createApp(): Express {
  const app = express();

  // Middleware: parseo de JSON
  app.use(express.json({ limit: '10mb' }));

  // Middleware: Logging estructurado
  app.use(setupLogger);

  // Rutas
  app.post('/api/generate-test', generateTest);

  // Health check
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 404
  app.use((_req, res) => {
    res.status(404).json({
      code: 'NOT_FOUND',
      message: 'Endpoint no encontrado',
    });
  });

  return app;
}

/**
 * Inicia el servidor
 */
async function main(): Promise<void> {
  const app = createApp();
  const port = SERVER_CONFIG.PORT;
  const env = SERVER_CONFIG.NODE_ENV;

  app.listen(port, () => {
    console.log(
      `\n✓ Proxy Inteligente iniciado en puerto ${port} (Env: ${env})`
    );
    console.log(`✓ Endpoint disponible: POST http://localhost:${port}/api/generate-test`);
    console.log(`✓ Health check: GET http://localhost:${port}/health\n`);
  });
}

// Ejecutar
main().catch(err => {
  console.error('Error al iniciar servidor:', err);
  process.exit(1);
});
