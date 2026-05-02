"use strict";
/**
 * Configuración de LLM - Constantes INMUTABLES
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SERVER_CONFIG = exports.TEST_KEYWORDS = exports.SYSTEM_PROMPT = exports.LLM_CONFIG = void 0;
exports.LLM_CONFIG = Object.freeze({
    OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    OLLAMA_MODEL: process.env.OLLAMA_MODEL || 'mistral',
    OLLAMA_TIMEOUT: parseInt(process.env.OLLAMA_TIMEOUT || '30000', 10),
    TEMPERATURE: 0.0, // Respuestas deterministas y precisas
    STREAM: false,
});
/**
 * System Prompt para el LLM
 * EXACTAMENTE como se especificó en los requerimientos
 */
exports.SYSTEM_PROMPT = Object.freeze(`Eres un ingeniero de software experto en testing. Tu única tarea es recibir una función de código y generar una prueba unitaria funcional y estructurada para ella. Debes identificar automáticamente la librería de pruebas estándar del lenguaje proporcionado (ej. JUnit para Java, PyTest/Unittest para Python, Jest para JavaScript). Regla estricta: Devuelve ÚNICAMENTE el código de la prueba unitaria. Cero explicaciones, cero saludos, cero prosa adicional. Solo código válido.`);
/**
 * Palabras clave para validar que la salida es código de testing
 */
exports.TEST_KEYWORDS = Object.freeze({
    JAVA: ['@Test', 'junit', 'org.junit', 'void test'],
    PYTHON: ['def test_', 'import pytest', 'import unittest', 'self.assert', 'assert'],
    JAVASCRIPT: ['describe(', 'it(', 'test(', 'expect(', 'jest'],
    CSHARP: ['[Test]', '[TestMethod]', 'NUnit', 'Assert.'],
    GO: ['func Test', 'testing.T', '*testing.T'],
    CPP: ['TEST(', 'ASSERT_', 'gtest'],
    KOTLIN: ['@Test', 'org.junit', 'kotlin.test'],
});
/**
 * Configuración del servidor
 */
exports.SERVER_CONFIG = Object.freeze({
    PORT: parseInt(process.env.PORT || '3000', 10),
    NODE_ENV: process.env.NODE_ENV || 'development',
});
//# sourceMappingURL=llm.config.js.map