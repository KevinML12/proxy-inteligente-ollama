/**
 * Configuración de LLM - Constantes INMUTABLES
 */
export declare const LLM_CONFIG: Readonly<{
    readonly OLLAMA_BASE_URL: string;
    readonly OLLAMA_MODEL: string;
    readonly OLLAMA_TIMEOUT: number;
    readonly TEMPERATURE: 0;
    readonly STREAM: false;
}>;
/**
 * System Prompt para el LLM
 * EXACTAMENTE como se especificó en los requerimientos
 */
export declare const SYSTEM_PROMPT: string;
/**
 * Palabras clave para validar que la salida es código de testing
 */
export declare const TEST_KEYWORDS: Readonly<{
    readonly JAVA: readonly ["@Test", "junit", "org.junit", "void test"];
    readonly PYTHON: readonly ["def test_", "import pytest", "import unittest", "self.assert", "assert"];
    readonly JAVASCRIPT: readonly ["describe(", "it(", "test(", "expect(", "jest"];
    readonly CSHARP: readonly ["[Test]", "[TestMethod]", "NUnit", "Assert."];
    readonly GO: readonly ["func Test", "testing.T", "*testing.T"];
    readonly CPP: readonly ["TEST(", "ASSERT_", "gtest"];
    readonly KOTLIN: readonly ["@Test", "org.junit", "kotlin.test"];
}>;
/**
 * Configuración del servidor
 */
export declare const SERVER_CONFIG: Readonly<{
    readonly PORT: number;
    readonly NODE_ENV: string;
}>;
//# sourceMappingURL=llm.config.d.ts.map