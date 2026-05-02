"use strict";
/**
 * Utilidades para Response - Estructura de respuesta consistente
 * Retorna estructuras INMUTABLES
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSuccess = sendSuccess;
exports.sendValidationError = sendValidationError;
exports.sendServerError = sendServerError;
exports.sendInferenceError = sendInferenceError;
const express_1 = require("express");
const index_1 = require("../types/index");
/**
 * Respuesta de éxito (200 OK)
 */
function sendSuccess(res, test, latencia) {
    const response = Object.freeze({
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
function sendValidationError(res, message, errors) {
    const response = Object.freeze({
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
function sendServerError(res, message, code = 'INTERNAL_SERVER_ERROR') {
    const timestamp = new Date().toISOString();
    const errorResponse = Object.freeze({
        code,
        message,
        timestamp,
    });
    return res.status(500).json(errorResponse);
}
/**
 * Respuesta de error 500 estructurada (para validación de salida)
 */
function sendInferenceError(res, message) {
    return sendServerError(res, message, 'INFERENCE_ERROR');
}
//# sourceMappingURL=response.utils.js.map