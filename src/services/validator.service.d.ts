/**
 * Servicio de Validación - Data-Oriented Approach
 * Funciones puras sin efectos secundarios
 */
import { IGenerateTestRequest, IValidationResult, IOutputValidationResult } from '../types/index';
/**
 * Valida la entrada del cliente
 * Solo acepta el formato exacto especificado
 * Retorna estructura inmutable de validación
 */
export declare function validateGenerateTestRequest(body: unknown): IValidationResult;
/**
 * Convierte datos validados a request sanitizado (readonly)
 */
export declare function sanitizeRequest(body: Record<string, unknown>): IGenerateTestRequest;
/**
 * Valida que la salida del LLM sea código válido
 * Aplica heurísticas: presencia de bloques de código, palabras clave de testing
 */
export declare function validateLLMOutput(response: string, lenguaje: string): IOutputValidationResult;
//# sourceMappingURL=validator.service.d.ts.map