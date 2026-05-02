# 📡 EJEMPLOS DE SOLICITUDES - Proxy Inteligente

## Requisitos Previos

```bash
# 1. Compilar el proyecto
npm run build

# 2. En una terminal, iniciar Ollama
ollama serve

# 3. En otra terminal, iniciar el servidor
npm start
# o para desarrollo
npm run dev
```

---

## ✅ PRUEBAS EXITOSAS

### Test 1: Python - Función Simple

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python",
    "codigo": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)"
  }'
```

**Respuesta Esperada (200 OK):**
```json
{
  "success": true,
  "data": {
    "test": "import pytest\n\ndef test_factorial():\n    assert factorial(0) == 1\n    assert factorial(1) == 1\n    assert factorial(5) == 120\n    assert factorial(10) == 3628800",
    "latencia": 1234
  }
}
```

**Log Esperado:**
```
[2026-05-02T14:32:15.123Z] | Lenguaje: Python | Latencia de inferencia: 1234ms | Status: Éxito
```

---

### Test 2: JavaScript - Función Compleja

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "JavaScript",
    "codigo": "function isPrime(num) {\n  if (num <= 1) return false;\n  if (num === 2) return true;\n  for (let i = 2; i * i <= num; i++) {\n    if (num % i === 0) return false;\n  }\n  return true;\n}"
  }'
```

**Respuesta Esperada (200 OK):**
```json
{
  "success": true,
  "data": {
    "test": "describe('isPrime', () => {\n  it('should return false for numbers less than 2', () => {\n    expect(isPrime(0)).toBe(false);\n    expect(isPrime(1)).toBe(false);\n  });\n  it('should return true for prime numbers', () => {\n    expect(isPrime(2)).toBe(true);\n    expect(isPrime(3)).toBe(true);\n    expect(isPrime(5)).toBe(true);\n  });\n  it('should return false for non-prime numbers', () => {\n    expect(isPrime(4)).toBe(false);\n    expect(isPrime(6)).toBe(false);\n  });\n});",
    "latencia": 1567
  }
}
```

---

### Test 3: Java - Clase con Métodos

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Java",
    "codigo": "public class Calculator {\n    public static int add(int a, int b) {\n        return a + b;\n    }\n    public static int multiply(int a, int b) {\n        return a * b;\n    }\n}"
  }'
```

**Respuesta Esperada (200 OK):**
```json
{
  "success": true,
  "data": {
    "test": "import org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.*;\n\npublic class CalculatorTest {\n    @Test\n    void testAdd() {\n        assertEquals(5, Calculator.add(2, 3));\n        assertEquals(0, Calculator.add(-1, 1));\n        assertEquals(10, Calculator.add(5, 5));\n    }\n    @Test\n    void testMultiply() {\n        assertEquals(6, Calculator.multiply(2, 3));\n        assertEquals(0, Calculator.multiply(0, 100));\n        assertEquals(25, Calculator.multiply(5, 5));\n    }\n}",
    "latencia": 2341
  }
}
```

---

### Test 4: TypeScript

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "TypeScript",
    "codigo": "function reverseString(str: string): string {\n  return str.split(\"\").reverse().join(\"\");\n}"
  }'
```

---

### Test 5: Go

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Go",
    "codigo": "package main\n\nfunc Add(a, b int) int {\n    return a + b\n}"
  }'
```

---

### Test 6: C#

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "C#",
    "codigo": "public class StringHelper {\n    public static string ToUpperCase(string text) {\n        return text.ToUpper();\n    }\n}"
  }'
```

---

## ❌ PRUEBAS DE ERROR

### Error 1: Campo Vacío (HTTP 400)

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "",
    "codigo": "def test(): pass"
  }'
```

**Respuesta (400 Bad Request):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Entrada inválida: Campo \"lenguaje\" no puede estar vacío"
  }
}
```

**Log Esperado:**
```
[2026-05-02T14:33:10.789Z] | Lenguaje: Desconocido | Latencia de inferencia: 45ms | Status: Fallo
  └─ Error: Validación de entrada fallida: Campo "lenguaje" no puede estar vacío
```

---

### Error 2: Campo Faltante (HTTP 400)

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python"
  }'
```

**Respuesta (400 Bad Request):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Entrada inválida: Campo requerido: \"codigo\""
  }
}
```

---

### Error 3: Campos Adicionales (HTTP 400)

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python",
    "codigo": "def test(): pass",
    "extra": "no_permitido"
  }'
```

**Respuesta (400 Bad Request):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Entrada inválida: Campos no permitidos: extra"
  }
}
```

---

### Error 4: JSON Inválido (HTTP 400)

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d 'esto no es json valido'
```

**Respuesta (400 Bad Request):**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Entrada inválida: Body debe ser un objeto JSON válido"
  }
}
```

---

### Error 5: Ollama No Disponible (HTTP 500)

**Precondición:** Ollama no está corriendo

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python",
    "codigo": "def test(): pass"
  }'
```

**Respuesta (500 Internal Server Error):**
```json
{
  "code": "OLLAMA_ERROR",
  "message": "Fallo en generación de test: No se pudo conectar a Ollama. Verifica que esté ejecutándose en http://localhost:11434",
  "timestamp": "2026-05-02T14:35:45.012Z"
}
```

**Log Esperado:**
```
[2026-05-02T14:35:45.012Z] | Lenguaje: Python | Latencia de inferencia: 5432ms | Status: Fallo
  └─ Error: No se pudo conectar a Ollama. Verifica que esté ejecutándose en http://localhost:11434
```

---

### Error 6: Modelo No Encontrado (HTTP 500)

**Precondición:** Modelo no está descargado en Ollama

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python",
    "codigo": "def test(): pass"
  }'
```

**Respuesta (500 Internal Server Error):**
```json
{
  "code": "OLLAMA_ERROR",
  "message": "Fallo en generación de test: Modelo \"mistral\" no encontrado en Ollama. Verifica que esté descargado.",
  "timestamp": "2026-05-02T14:36:10.123Z"
}
```

---

### Error 7: Timeout (HTTP 500)

**Precondición:** Ollama está procesando muchas solicitudes

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python",
    "codigo": "def test(): pass"
  }'
```

**Respuesta (500 Internal Server Error) - Después de 30s:**
```json
{
  "code": "OLLAMA_ERROR",
  "message": "Fallo en generación de test: Timeout en la solicitud a Ollama (30000ms). El modelo puede estar procesando una solicitud anterior.",
  "timestamp": "2026-05-02T14:37:15.456Z"
}
```

---

### Error 8: Respuesta del LLM No es Código (HTTP 500)

**Precondición:** Ollama responde pero no con código válido

**Solicitud cURL:**
```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Ruby",
    "codigo": "def obscure_function; end"
  }'
```

**Respuesta (500 Internal Server Error):**
```json
{
  "code": "INFERENCE_ERROR",
  "message": "La respuesta no parece ser código de testing válido",
  "timestamp": "2026-05-02T14:38:20.789Z"
}
```

---

## 🔌 Health Check

**Solicitud cURL:**
```bash
curl http://localhost:3000/health
```

**Respuesta (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2026-05-02T14:32:15.123Z"
}
```

---

## 🔧 Pruebas con PowerShell (Windows)

```powershell
# Test con Python
$body = @{
    lenguaje = "Python"
    codigo = "def suma(a, b):`n    return a + b"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-test" `
  -Method POST `
  -Body $body `
  -ContentType "application/json"

$response | ConvertTo-Json
```

---

## 🔧 Pruebas con Postman

1. **Crear Nueva Request**
   - Método: `POST`
   - URL: `http://localhost:3000/api/generate-test`

2. **Headers:**
   - `Content-Type: application/json`

3. **Body (raw - JSON):**
   ```json
   {
     "lenguaje": "Python",
     "codigo": "def factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)"
   }
   ```

4. **Send** ✓

---

## 📊 Estadísticas Esperadas

| Métrica | Rango |
|---------|-------|
| Latencia Inferencia (Mistral) | 500-3000ms |
| Latencia Total Request | 600-3100ms |
| Tiempo Validación Entrada | <10ms |
| Tiempo Validación Salida | <50ms |

---

**Documento generado:** 2 de Mayo de 2026
**Última actualización:** 2026-05-02
