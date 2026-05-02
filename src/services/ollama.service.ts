/**
 * Servicio de Ollama - Integración con LLM local
 * Data-Oriented: manejo puro de datos y comunicación
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import { LLM_CONFIG, SYSTEM_PROMPT } from '../config/llm.config';
import { IOllamaRequest, IOllamaResponse } from '../types/index';

/**
 * Cliente HTTP configurado para Ollama
 */
const createOllamaClient = (): AxiosInstance => {
  return axios.create({
    baseURL: LLM_CONFIG.OLLAMA_BASE_URL,
    timeout: LLM_CONFIG.OLLAMA_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

/**
 * Genera una request estructurada para Ollama
 * Retorna estructura inmutable
 */
function buildOllamaRequest(
  lenguaje: string,
  codigo: string
): IOllamaRequest {
  const prompt = `Lenguaje: ${lenguaje}\n\nCódigo de la función:\n\`\`\`\n${codigo}\n\`\`\``;

  return Object.freeze({
    model: LLM_CONFIG.OLLAMA_MODEL,
    prompt,
    temperature: LLM_CONFIG.TEMPERATURE,
    stream: LLM_CONFIG.STREAM,
    system: SYSTEM_PROMPT,
  });
}

/**
 * Llama a Ollama y obtiene la respuesta de generación de pruebas
 * Retorna: { test: string, tiempoMs: number }
 */
export async function generateTestWithOllama(
  lenguaje: string,
  codigo: string
): Promise<{ readonly test: string; readonly tiempoMs: number }> {
  const client = createOllamaClient();
  const request = buildOllamaRequest(lenguaje, codigo);

  const startTime = Date.now();

  try {
    const response = await client.post<IOllamaResponse>(
      '/api/generate',
      request
    );

    const endTime = Date.now();
    const tiempoMs = endTime - startTime;

    if (!response.data || !response.data.response) {
      throw new Error('Respuesta inválida de Ollama: field "response" no encontrado');
    }

    return Object.freeze({
      test: response.data.response.trim(),
      tiempoMs,
    });
  } catch (error) {
    const axiosError = error as AxiosError;

    // Verificar tipo de error
    if (axiosError.code === 'ECONNREFUSED') {
      throw new Error(
        'No se pudo conectar a Ollama. Verifica que esté ejecutándose en ' +
        LLM_CONFIG.OLLAMA_BASE_URL
      );
    }

    if (axiosError.code === 'ENOTFOUND') {
      throw new Error(
        'Host de Ollama no encontrado: ' + LLM_CONFIG.OLLAMA_BASE_URL
      );
    }

    if (axiosError.code === 'ETIMEDOUT' || axiosError.code === 'ECONNABORTED') {
      throw new Error(
        `Timeout en la solicitud a Ollama (${LLM_CONFIG.OLLAMA_TIMEOUT}ms). ` +
        'El modelo puede estar procesando una solicitud anterior.'
      );
    }

    if (axiosError.response?.status === 404) {
      throw new Error(
        `Modelo "${LLM_CONFIG.OLLAMA_MODEL}" no encontrado en Ollama. ` +
        'Verifica que esté descargado.'
      );
    }

    // Error genérico
    throw new Error(
      `Error al llamar a Ollama: ${axiosError.message || 'Error desconocido'}`
    );
  }
}

/**
 * Verifica si Ollama está disponible
 */
export async function checkOllamaHealth(): Promise<boolean> {
  const client = createOllamaClient();
  try {
    await client.head('/');
    return true;
  } catch {
    return false;
  }
}
