/**
 * Utilidades para Response - Estructura de respuesta consistente
 * Retorna estructuras INMUTABLES
 */
import { Response } from 'express';
/**
 * Respuesta de éxito (200 OK)
 */
export declare function sendSuccess(res: Response, test: string, latencia: number): Response;
/**
 * Respuesta de error validación (400 Bad Request)
 */
export declare function sendValidationError(res: Response, message: string, errors?: readonly string[]): Response;
/**
 * Respuesta de error servidor (500 Internal Server Error)
 */
export declare function sendServerError(res: Response, message: string, code?: string): Response;
/**
 * Respuesta de error 500 estructurada (para validación de salida)
 */
export declare function sendInferenceError(res: Response, message: string): Response;
//# sourceMappingURL=response.utils.d.ts.map