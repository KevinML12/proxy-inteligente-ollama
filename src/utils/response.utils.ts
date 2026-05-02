/**
 * Utilidades para Response - Estructura de respuesta consistente
 * Retorna estructuras INMUTABLES
 */

import { Response } from 'express';
import { IGenerateTestResponse, IErrorResponse } from '../types/index';

/**
 * Respuesta de éxito (200 OK)
 */
export function sendSuccess(
  res: Response,
  test: string,
  latencia: number
): Response {
  const response: IGenerateTestResponse = Object.freeze({
    success: true,
    data: Object.freeze({
      test,
      latencia,
    }),
  });

  return res.status(200).json(response);
}

/**
 * Respuesta de error validación (400 Bad Request)
 */
export function sendValidationError(
  res: Response,
  message: string,
  errors?: readonly string[]
): Response {
  const response: IGenerateTestResponse = Object.freeze({
    success: false,
    error: Object.freeze({
      code: 'VALIDATION_ERROR',
      message,
    }),
  });

  return res.status(400).json(response);
}

/**
 * Respuesta de error servidor (500 Internal Server Error)
 */
export function sendServerError(
  res: Response,
  message: string,
  code: string = 'INTERNAL_SERVER_ERROR'
): Response {
  const timestamp = new Date().toISOString();
  const errorResponse: IErrorResponse = Object.freeze({
    code,
    message,
    timestamp,
  });

  return res.status(500).json(errorResponse);
}

/**
 * Respuesta de error 500 estructurada (para validación de salida)
 */
export function sendInferenceError(
  res: Response,
  message: string
): Response {
  return sendServerError(res, message, 'INFERENCE_ERROR');
}
