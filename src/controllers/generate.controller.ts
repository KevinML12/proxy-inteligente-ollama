/**
 * Controlador de Generación de Tests
 * Data-Oriented: procesa datos mediante funciones puras
 */

import { Request, Response } from 'express';
import {
  validateGenerateTestRequest,
  sanitizeRequest,
  validateLLMOutput,
} from '../services/validator.service';
import { generateTestWithOllama } from '../services/ollama.service';
import {
  sendSuccess,
  sendValidationError,
  sendServerError,
  sendInferenceError,
} from '../utils/response.utils';
import { logSuccess, logError } from '../middleware/logger.middleware';

/**
 * Endpoint POST /api/generate-test
 * Procesa request, valida, llama Ollama, valida output, responde
 */
export async function generateTest(
  req: Request,
  res: Response
): Promise<void> {
  const startTime = Date.now();

  try {
    // 1. VALIDACIÓN DE ENTRADA
    const validationResult = validateGenerateTestRequest(req.body);
    if (!validationResult.valid) {
      const errorMsg = validationResult.errors?.join('; ') || 'Validación fallida';
      sendValidationError(res, `Entrada inválida: ${errorMsg}`, validationResult.errors);
      logError('Desconocido', `Validación de entrada fallida: ${errorMsg}`, Date.now() - startTime);
      return;
    }

    // 2. SANITIZAR REQUEST
    const cleanedRequest = sanitizeRequest(req.body as Record<string, unknown>);
    const { lenguaje, codigo } = cleanedRequest;

    // 3. LLAMAR A OLLAMA
    let generatedTest: string;
    let inferenceLatency: number;

    try {
      const result = await generateTestWithOllama(lenguaje, codigo);
      generatedTest = result.test;
      inferenceLatency = result.tiempoMs;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido en Ollama';
      sendServerError(res, `Fallo en generación de test: ${errorMessage}`, 'OLLAMA_ERROR');
      logError(lenguaje, errorMessage, Date.now() - startTime);
      return;
    }

    // 4. VALIDACIÓN DE SALIDA
    const outputValidation = validateLLMOutput(generatedTest, lenguaje);
    if (!outputValidation.valid) {
      const errorMessage = outputValidation.error || 'Validación de salida falló';
      sendInferenceError(res, errorMessage);
      logError(lenguaje, `Salida inválida: ${errorMessage}`, Date.now() - startTime);
      return;
    }

    // 5. RESPUESTA EXITOSA
    const totalLatency = Date.now() - startTime;
    sendSuccess(res, generatedTest, inferenceLatency);
    logSuccess(lenguaje, inferenceLatency);
  } catch (error) {
    // Catch-all para errores inesperados
    const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
    sendServerError(res, `Error interno del servidor: ${errorMessage}`);
    logError('Desconocido', errorMessage, Date.now() - startTime);
  }
}
