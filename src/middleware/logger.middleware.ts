/**
 * Middleware de Logging - Observabilidad Estructurada
 * Formato exacto: [Timestamp] | Lenguaje: [Lenguaje] | Latencia de inferencia: [ms] | Status: [Éxito/Fallo]
 */

import { Request, Response, NextFunction } from 'express';
import { ILogContext } from '../types/index';

/**
 * Formatea timestamp ISO con hora legible
 */
function formatTimestamp(): string {
  const now = new Date();
  return now.toISOString();
}

/**
 * Logger estructurado para requests de generación de tests
 * Guarda contexto en request para uso posterior
 */
export function setupLogger(req: Request, res: Response, next: NextFunction): void {
  // Almacenar inicio de time para calcular latencia
  (req as any).startTime = Date.now();

  // Capturar response.send para loguear después
  const originalSend = res.send.bind(res);

  res.send = function(data: any): Response {
    // Calcular latencia total de la request
    const endTime = Date.now();
    const totalLatencia = endTime - (req as any).startTime;

    // Extraer contexto del body si está disponible
    const body = (req as any).body as Record<string, unknown> || {};
    const lenguaje = (body.lenguaje as string) || 'Desconocido';
    const status = res.statusCode >= 200 && res.statusCode < 300 ? 'Éxito' : 'Fallo';

    // Construir log estructurado EXACTAMENTE como se especificó
    const logEntry = `[${formatTimestamp()}] | Lenguaje: ${lenguaje} | Latencia de inferencia: ${totalLatencia}ms | Status: ${status}`;

    console.log(logEntry);

    // Enviar response original
    return originalSend(data);
  };

  next();
}

/**
 * Logger de eventos críticos
 */
export function logError(
  lenguaje: string,
  error: string,
  latencia: number
): void {
  const timestamp = formatTimestamp();
  const logEntry = `[${timestamp}] | Lenguaje: ${lenguaje} | Latencia de inferencia: ${latencia}ms | Status: Fallo`;
  console.log(logEntry);
  console.error(`  └─ Error: ${error}`);
}

/**
 * Logger de éxito
 */
export function logSuccess(
  lenguaje: string,
  latencia: number
): void {
  const timestamp = formatTimestamp();
  const logEntry = `[${timestamp}] | Lenguaje: ${lenguaje} | Latencia de inferencia: ${latencia}ms | Status: Éxito`;
  console.log(logEntry);
}
