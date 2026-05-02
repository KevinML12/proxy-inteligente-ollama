/**
 * Middleware de Logging - Observabilidad Estructurada
 * Formato exacto: [Timestamp] | Lenguaje: [Lenguaje] | Latencia de inferencia: [ms] | Status: [Éxito/Fallo]
 */
import { Request, Response, NextFunction } from 'express';
/**
 * Logger estructurado para requests de generación de tests
 * Guarda contexto en request para uso posterior
 */
export declare function setupLogger(req: Request, res: Response, next: NextFunction): void;
/**
 * Logger de eventos críticos
 */
export declare function logError(lenguaje: string, error: string, latencia: number): void;
/**
 * Logger de éxito
 */
export declare function logSuccess(lenguaje: string, latencia: number): void;
//# sourceMappingURL=logger.middleware.d.ts.map