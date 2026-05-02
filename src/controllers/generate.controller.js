"use strict";
/**
 * Controlador de Generación de Tests
 * Data-Oriented: procesa datos mediante funciones puras
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTest = generateTest;
const express_1 = require("express");
const validator_service_1 = require("../services/validator.service");
const ollama_service_1 = require("../services/ollama.service");
const response_utils_1 = require("../utils/response.utils");
const logger_middleware_1 = require("../middleware/logger.middleware");
/**
 * Endpoint POST /api/generate-test
 * Procesa request, valida, llama Ollama, valida output, responde
 */
async function generateTest(req, res) {
    const startTime = Date.now();
    try {
        // 1. VALIDACIÓN DE ENTRADA
        const validationResult = (0, validator_service_1.validateGenerateTestRequest)(req.body);
        if (!validationResult.valid) {
            const errorMsg = validationResult.errors?.join('; ') || 'Validación fallida';
            (0, response_utils_1.sendValidationError)(res, `Entrada inválida: ${errorMsg}`, validationResult.errors);
            (0, logger_middleware_1.logError)('Desconocido', `Validación de entrada fallida: ${errorMsg}`, Date.now() - startTime);
            return;
        }
        // 2. SANITIZAR REQUEST
        const cleanedRequest = (0, validator_service_1.sanitizeRequest)(req.body);
        const { lenguaje, codigo } = cleanedRequest;
        // 3. LLAMAR A OLLAMA
        let generatedTest;
        let inferenceLatency;
        try {
            const result = await (0, ollama_service_1.generateTestWithOllama)(lenguaje, codigo);
            generatedTest = result.test;
            inferenceLatency = result.tiempoMs;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Error desconocido en Ollama';
            (0, response_utils_1.sendServerError)(res, `Fallo en generación de test: ${errorMessage}`, 'OLLAMA_ERROR');
            (0, logger_middleware_1.logError)(lenguaje, errorMessage, Date.now() - startTime);
            return;
        }
        // 4. VALIDACIÓN DE SALIDA
        const outputValidation = (0, validator_service_1.validateLLMOutput)(generatedTest, lenguaje);
        if (!outputValidation.valid) {
            const errorMessage = outputValidation.error || 'Validación de salida falló';
            (0, response_utils_1.sendInferenceError)(res, errorMessage);
            (0, logger_middleware_1.logError)(lenguaje, `Salida inválida: ${errorMessage}`, Date.now() - startTime);
            return;
        }
        // 5. RESPUESTA EXITOSA
        const totalLatency = Date.now() - startTime;
        (0, response_utils_1.sendSuccess)(res, generatedTest, inferenceLatency);
        (0, logger_middleware_1.logSuccess)(lenguaje, inferenceLatency);
    }
    catch (error) {
        // Catch-all para errores inesperados
        const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
        (0, response_utils_1.sendServerError)(res, `Error interno del servidor: ${errorMessage}`);
        (0, logger_middleware_1.logError)('Desconocido', errorMessage, Date.now() - startTime);
    }
}
//# sourceMappingURL=generate.controller.js.map