/**
 * Tipos e Interfaces - Data-Oriented Programming
 * Estructuras INMUTABLES para comunicación interna
 */
/**
 * Request DTO validado
 * Immutable: readonly properties
 */
export interface IGenerateTestRequest {
    readonly lenguaje: string;
    readonly codigo: string;
}
/**
 * Response DTO
 * Immutable
 */
export interface IGenerateTestResponse {
    readonly success: boolean;
    readonly data?: {
        readonly test: string;
        readonly latencia: number;
    };
    readonly error?: {
        readonly code: string;
        readonly message: string;
    };
}
/**
 * Request interno para Ollama
 * Immutable
 */
export interface IOllamaRequest {
    readonly model: string;
    readonly prompt: string;
    readonly temperature: number;
    readonly stream: boolean;
    readonly system?: string;
}
/**
 * Response de Ollama (parcial)
 */
export interface IOllamaResponse {
    readonly response: string;
    readonly model: string;
    readonly created_at: string;
    readonly done: boolean;
    readonly total_duration: number;
}
/**
 * Contexto de logging
 * Immutable
 */
export interface ILogContext {
    readonly timestamp: string;
    readonly lenguaje: string;
    readonly latencia: number;
    readonly status: 'Éxito' | 'Fallo';
    readonly error?: string;
}
/**
 * Error estructurado
 */
export interface IErrorResponse {
    readonly code: string;
    readonly message: string;
    readonly timestamp: string;
}
/**
 * Validación de entrada
 */
export interface IValidationResult {
    readonly valid: boolean;
    readonly errors?: readonly string[];
}
/**
 * Resultado de validación de salida
 */
export interface IOutputValidationResult {
    readonly valid: boolean;
    readonly hasCodeBlock: boolean;
    readonly hasTestKeywords: boolean;
    readonly error?: string;
}
//# sourceMappingURL=index.d.ts.map