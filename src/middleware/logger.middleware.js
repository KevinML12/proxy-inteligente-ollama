"use strict";
/**
 * Middleware de Logging - Observabilidad Estructurada
 * Formato exacto: [Timestamp] | Lenguaje: [Lenguaje] | Latencia de inferencia: [ms] | Status: [Éxito/Fallo]
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupLogger = setupLogger;
exports.logError = logError;
exports.logSuccess = logSuccess;
const express_1 = require("express");
const index_1 = require("../types/index");
/**
 * Formatea timestamp ISO con hora legible
 */
function formatTimestamp() {
    const now = new Date();
    return now.toISOString();
}
/**
 * Logger estructurado para requests de generación de tests
 * Guarda contexto en request para uso posterior
 */
function setupLogger(req, res, next) {
    // Almacenar inicio de time para calcular latencia
    req.startTime = Date.now();
    // Capturar response.send para loguear después
    const originalSend = res.send.bind(res);
    res.send = function (data) {
        // Calcular latencia total de la request
        const endTime = Date.now();
        const totalLatencia = endTime - req.startTime;
        // Extraer contexto del body si está disponible
        const body = req.body || {};
        const lenguaje = body.lenguaje || 'Desconocido';
        const status = res.statusCode >= 200 && res.statusCode < 300 ? 'Éxito' : 'Fallo';
        // Construir log estructurado EXACTAMENTE como se especificó
        const logEntry = `[${formatTimestamp()}] | Lenguaje: ${lenguaje} | Latencia de inferencia: ${totalLatencia}ms | Status: ${status}`;
        console.log(logEntry);
        // Enviar response original
        return originalSend(data);
    };
    next();
}
/**
 * Logger de eventos críticos
 */
function logError(lenguaje, error, latencia) {
    const timestamp = formatTimestamp();
    const logEntry = `[${timestamp}] | Lenguaje: ${lenguaje} | Latencia de inferencia: ${latencia}ms | Status: Fallo`;
    console.log(logEntry);
    console.error(`  └─ Error: ${error}`);
}
/**
 * Logger de éxito
 */
function logSuccess(lenguaje, latencia) {
    const timestamp = formatTimestamp();
    const logEntry = `[${timestamp}] | Lenguaje: ${lenguaje} | Latencia de inferencia: ${latencia}ms | Status: Éxito`;
    console.log(logEntry);
}
//# sourceMappingURL=logger.middleware.js.map