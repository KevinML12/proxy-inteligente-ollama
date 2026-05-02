"use strict";
/**
 * Servicio de Ollama - Integración con LLM local
 * Data-Oriented: manejo puro de datos y comunicación
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTestWithOllama = generateTestWithOllama;
exports.checkOllamaHealth = checkOllamaHealth;
const axios_1 = __importStar(require("axios"));
const llm_config_1 = require("../config/llm.config");
const index_1 = require("../types/index");
/**
 * Cliente HTTP configurado para Ollama
 */
const createOllamaClient = () => {
    return axios_1.default.create({
        baseURL: llm_config_1.LLM_CONFIG.OLLAMA_BASE_URL,
        timeout: llm_config_1.LLM_CONFIG.OLLAMA_TIMEOUT,
        headers: {
            'Content-Type': 'application/json',
        },
    });
};
/**
 * Genera una request estructurada para Ollama
 * Retorna estructura inmutable
 */
function buildOllamaRequest(lenguaje, codigo) {
    const prompt = `Lenguaje: ${lenguaje}\n\nCódigo de la función:\n\`\`\`\n${codigo}\n\`\`\``;
    return Object.freeze({
        model: llm_config_1.LLM_CONFIG.OLLAMA_MODEL,
        prompt,
        temperature: llm_config_1.LLM_CONFIG.TEMPERATURE,
        stream: llm_config_1.LLM_CONFIG.STREAM,
        system: llm_config_1.SYSTEM_PROMPT,
    });
}
/**
 * Llama a Ollama y obtiene la respuesta de generación de pruebas
 * Retorna: { test: string, tiempoMs: number }
 */
async function generateTestWithOllama(lenguaje, codigo) {
    const client = createOllamaClient();
    const request = buildOllamaRequest(lenguaje, codigo);
    const startTime = Date.now();
    try {
        const response = await client.post('/api/generate', request);
        const endTime = Date.now();
        const tiempoMs = endTime - startTime;
        if (!response.data || !response.data.response) {
            throw new Error('Respuesta inválida de Ollama: field "response" no encontrado');
        }
        return Object.freeze({
            test: response.data.response.trim(),
            tiempoMs,
        });
    }
    catch (error) {
        const axiosError = error;
        // Verificar tipo de error
        if (axiosError.code === 'ECONNREFUSED') {
            throw new Error('No se pudo conectar a Ollama. Verifica que esté ejecutándose en ' +
                llm_config_1.LLM_CONFIG.OLLAMA_BASE_URL);
        }
        if (axiosError.code === 'ENOTFOUND') {
            throw new Error('Host de Ollama no encontrado: ' + llm_config_1.LLM_CONFIG.OLLAMA_BASE_URL);
        }
        if (axiosError.code === 'ETIMEDOUT' || axiosError.code === 'ECONNABORTED') {
            throw new Error(`Timeout en la solicitud a Ollama (${llm_config_1.LLM_CONFIG.OLLAMA_TIMEOUT}ms). ` +
                'El modelo puede estar procesando una solicitud anterior.');
        }
        if (axiosError.response?.status === 404) {
            throw new Error(`Modelo "${llm_config_1.LLM_CONFIG.OLLAMA_MODEL}" no encontrado en Ollama. ` +
                'Verifica que esté descargado.');
        }
        // Error genérico
        throw new Error(`Error al llamar a Ollama: ${axiosError.message || 'Error desconocido'}`);
    }
}
/**
 * Verifica si Ollama está disponible
 */
async function checkOllamaHealth() {
    const client = createOllamaClient();
    try {
        await client.head('/');
        return true;
    }
    catch {
        return false;
    }
}
//# sourceMappingURL=ollama.service.js.map