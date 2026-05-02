/**
 * Servicio de Validación - Data-Oriented Approach
 * Funciones puras sin efectos secundarios
 */

import {
  IGenerateTestRequest,
  IValidationResult,
  IOutputValidationResult,
} from '../types/index';
import { TEST_KEYWORDS } from '../config/llm.config';

/**
 * Valida la entrada del cliente
 * Solo acepta el formato exacto especificado
 * Retorna estructura inmutable de validación
 */
export function validateGenerateTestRequest(
  body: unknown
): IValidationResult {
  const errors: string[] = [];

  // Verificar que sea un objeto
  if (!body || typeof body !== 'object') {
    return Object.freeze({
      valid: false,
      errors: Object.freeze([
        'Body debe ser un objeto JSON válido',
      ]),
    });
  }

  const data = body as Record<string, unknown>;

  // Validar campo 'lenguaje'
  if (!('lenguaje' in data)) {
    errors.push('Campo requerido: "lenguaje"');
  } else if (typeof data.lenguaje !== 'string') {
    errors.push('Campo "lenguaje" debe ser string');
  } else if (data.lenguaje.trim().length === 0) {
    errors.push('Campo "lenguaje" no puede estar vacío');
  }

  // Validar campo 'codigo'
  if (!('codigo' in data)) {
    errors.push('Campo requerido: "codigo"');
  } else if (typeof data.codigo !== 'string') {
    errors.push('Campo "codigo" debe ser string');
  } else if (data.codigo.trim().length === 0) {
    errors.push('Campo "codigo" no puede estar vacío');
  }

  // Verificar que NO haya campos adicionales
  const allowedKeys = new Set(['lenguaje', 'codigo']);
  const extraKeys = Object.keys(data).filter(key => !allowedKeys.has(key));
  if (extraKeys.length > 0) {
    errors.push(`Campos no permitidos: ${extraKeys.join(', ')}`);
  }

  if (errors.length > 0) {
    return Object.freeze({
      valid: false,
      errors: Object.freeze(errors),
    });
  }

  return Object.freeze({
    valid: true,
  });
}

/**
 * Convierte datos validados a request sanitizado (readonly)
 */
export function sanitizeRequest(body: Record<string, unknown>): IGenerateTestRequest {
  return Object.freeze({
    lenguaje: (body.lenguaje as string).trim(),
    codigo: (body.codigo as string).trim(),
  });
}

/**
 * Valida que la salida del LLM sea código válido
 * Aplica heurísticas: presencia de bloques de código, palabras clave de testing
 */
export function validateLLMOutput(
  response: string,
  lenguaje: string
): IOutputValidationResult {
  if (!response || response.trim().length === 0) {
    return Object.freeze({
      valid: false,
      hasCodeBlock: false,
      hasTestKeywords: false,
      error: 'La respuesta del LLM está vacía',
    });
  }

  const hasCodeBlock = response.includes('```') || response.includes('{') || response.includes('def ') || response.includes('function ');

  // Buscar palabras clave según el lenguaje
  const languageLower = lenguaje.toLowerCase();
  let hasTestKeywords = false;

  if (languageLower.includes('java')) {
    hasTestKeywords = TEST_KEYWORDS.JAVA.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  } else if (languageLower.includes('python')) {
    hasTestKeywords = TEST_KEYWORDS.PYTHON.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  } else if (languageLower.includes('javascript') || languageLower.includes('typescript') || languageLower.includes('js')) {
    hasTestKeywords = TEST_KEYWORDS.JAVASCRIPT.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  } else if (languageLower.includes('csharp') || languageLower.includes('c#')) {
    hasTestKeywords = TEST_KEYWORDS.CSHARP.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  } else if (languageLower.includes('go')) {
    hasTestKeywords = TEST_KEYWORDS.GO.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  } else if (languageLower.includes('c++') || languageLower.includes('cpp')) {
    hasTestKeywords = TEST_KEYWORDS.CPP.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  } else if (languageLower.includes('kotlin')) {
    hasTestKeywords = TEST_KEYWORDS.KOTLIN.some(kw =>
      response.toLowerCase().includes(kw.toLowerCase())
    );
  }

  // Validación: debe tener estructura de código O palabras clave de testing
  const valid = hasCodeBlock || hasTestKeywords;

  if (!valid) {
    return Object.freeze({
      valid: false,
      hasCodeBlock,
      hasTestKeywords,
      error: 'La respuesta no parece ser código de testing válido',
    });
  }

  return Object.freeze({
    valid: true,
    hasCodeBlock,
    hasTestKeywords,
  });
}
