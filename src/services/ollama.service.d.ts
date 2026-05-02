/**
 * Servicio de Ollama - Integración con LLM local
 * Data-Oriented: manejo puro de datos y comunicación
 */
/**
 * Llama a Ollama y obtiene la respuesta de generación de pruebas
 * Retorna: { test: string, tiempoMs: number }
 */
export declare function generateTestWithOllama(lenguaje: string, codigo: string): Promise<{
    readonly test: string;
    readonly tiempoMs: number;
}>;
/**
 * Verifica si Ollama está disponible
 */
export declare function checkOllamaHealth(): Promise<boolean>;
//# sourceMappingURL=ollama.service.d.ts.map