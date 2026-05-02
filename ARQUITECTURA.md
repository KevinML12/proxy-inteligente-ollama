# ARQUITECTURA - Proxy Inteligente Ollama

## 📐 Diagrama de Flujo de Datos

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        CLIENTE HTTP                                         │
│                   (Browser / cURL / API Client)                             │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               │ POST /api/generate-test
                               │ {"lenguaje": "...", "codigo": "..."}
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      EXPRESS SERVER (Port 3000)                             │
├─────────────────────────────────────────────────────────────────────────────┤
│  setupLogger Middleware (Timestamps & Latency Tracking)                     │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   GENERATE TEST CONTROLLER                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│                        INPUT VALIDATION                                     │
│  • Verificar formato JSON                                                   │
│  • Campos requeridos: lenguaje, codigo                                      │
│  • Campos no vacíos                                                         │
│  • Rechazar campos adicionales                                              │
│  • HTTP 400 si falla                                                        │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               │ (Si validación pasa)
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   SANITIZE REQUEST                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Trim strings                                                             │
│  • Crear estructura IMMUTABLE (readonly, Object.freeze)                     │
│  • IGenerateTestRequest { lenguaje, codigo }                                │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   OLLAMA SERVICE                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Build Request con System Prompt                                          │
│  • Temperature = 0.0 (Determinismo máximo)                                  │
│  • Timeout = 30000ms                                                        │
│                                                                             │
│  IOllamaRequest {                                                           │
│    model: "mistral"                                                         │
│    prompt: "Lenguaje: ...\n\n```\n[codigo]\n```"                             │
│    temperature: 0.0                                                         │
│    system: "[SYSTEM_PROMPT_EXACTO]"                                         │
│  }                                                                          │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               │ Axios HTTP POST
                               │ http://localhost:11434/api/generate
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    OLLAMA LOCAL (LLM Inference)                             │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Procesa prompt con system prompt inyectado                               │
│  • Genera código de prueba unitaria                                         │
│  • Retorna respuesta de texto                                               │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               │ Respuesta: { response: "...", ... }
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   OUTPUT VALIDATION                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│  • Verificar no vacío                                                       │
│  • Buscar bloques de código: ``` o { o def o function                       │
│  • Buscar palabras clave según lenguaje:                                    │
│    - Java: @Test, junit, org.junit, void test                               │
│    - Python: def test_, pytest, unittest, assert                            │
│    - JavaScript: describe, it, expect, jest, test                           │
│    - etc.                                                                   │
│  • HTTP 500 si validación falla (INFERENCE_ERROR)                           │
│  • IOutputValidationResult { valid, hasCodeBlock, hasTestKeywords }         │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               │ (Si validación pasa)
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   RESPONSE UTILS - ÉXITO                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│  IGenerateTestResponse {                                                    │
│    success: true,                                                           │
│    data: {                                                                  │
│      test: "[test_code]",                                                   │
│      latencia: [inference_time_ms]                                          │
│    }                                                                        │
│  }                                                                          │
└──────────────────────────────┬──────────────────────────────────────────────┘
                               │
                               │ HTTP 200 JSON
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        LOGGER - SUCCESS                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│  [2026-05-02T14:32:15.123Z] | Lenguaje: Python | Latencia: 1234ms | Éxito  │
└─────────────────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        CLIENTE HTTP                                          │
│                    Recibe test generado (200 OK)                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Errores

### Caso 1: Validación de Entrada Falla

```
Request inválido (campo vacío, formato incorrecto, etc.)
           │
           ▼
┌───────────────────────────┐
│ VALIDATION ERROR          │
│ HTTP 400                  │
│ {                         │
│   "success": false,       │
│   "error": { ... }        │
│ }                         │
└───────────────────────────┘
           │
           ▼
┌───────────────────────────┐
│ LOGGER                    │
│ Status: Fallo             │
│ Error: [Detalle]          │
└───────────────────────────┘
```

### Caso 2: Ollama No Disponible / Timeout

```
generateTestWithOllama() lanza Error
           │
           ▼
┌───────────────────────────────────┐
│ CATCH OLLAMA ERROR                │
│ HTTP 500                          │
│ code: "OLLAMA_ERROR"              │
│ message: "No se pudo conectar..." │
└───────────────────────────────────┘
           │
           ▼
┌───────────────────────────┐
│ LOGGER                    │
│ Status: Fallo             │
│ Error: ECONNREFUSED       │
└───────────────────────────┘
```

### Caso 3: Validación de Salida Falla

```
LLM Response no contiene código válido
           │
           ▼
┌───────────────────────────────────┐
│ OUTPUT VALIDATION ERROR           │
│ HTTP 500                          │
│ code: "INFERENCE_ERROR"           │
│ message: "La respuesta no parece" │
└───────────────────────────────────┘
           │
           ▼
┌───────────────────────────┐
│ LOGGER                    │
│ Status: Fallo             │
│ Error: Validación salida  │
└───────────────────────────┘
```

---

## 📦 Componentes Principales

### 1. **main.ts** - Servidor Express
- Configuración del servidor
- Setup de middleware
- Rutas del API

### 2. **generate.controller.ts** - Lógica Principal
- Orquesta todo el flujo
- Maneja errores
- Coordina servicios

### 3. **validator.service.ts** - Funciones Puras
- `validateGenerateTestRequest()` - Entrada
- `sanitizeRequest()` - Sanitización
- `validateLLMOutput()` - Salida
- SIN efectos secundarios
- Retorna estructuras IMMUTABLE

### 4. **ollama.service.ts** - Integración LLM
- `generateTestWithOllama()` - Llamada Ollama
- `buildOllamaRequest()` - Construcción de request
- Manejo de timeouts y errores

### 5. **logger.middleware.ts** - Observabilidad
- Timestamp ISO
- Tracking de latencia
- Formato exacto especificado

### 6. **response.utils.ts** - Respuestas HTTP
- `sendSuccess()` - 200 OK
- `sendValidationError()` - 400 Bad Request
- `sendServerError()` - 500 Internal Server Error
- Estructuras IMMUTABLE

### 7. **llm.config.ts** - Configuración
- Constantes IMMUTABLE (Object.freeze)
- System Prompt exacto
- Palabras clave por lenguaje
- Parámetros LLM

### 8. **types/index.ts** - Interfaces
- `IGenerateTestRequest`
- `IGenerateTestResponse`
- `IOllamaRequest`
- `IValidationResult`
- etc. - Todas `readonly`

---

## 🎯 Principios Aplicados

### Data-Oriented Programming (DOP)

1. **Separación Datos-Lógica**
   - Datos: Interfaces con `readonly`
   - Lógica: Funciones puras sin estado

2. **Inmutabilidad**
   ```typescript
   // ✅ Correcto
   Object.freeze({
     lenguaje: "Python",
     codigo: "..."
   })
   
   // ✅ Correctamente tipado
   interface Request {
     readonly lenguaje: string;
     readonly codigo: string;
   }
   ```

3. **Funciones Puras**
   ```typescript
   // ✅ Sin efectos secundarios
   export function validateGenerateTestRequest(body: unknown): IValidationResult {
     // Solo retorna datos, no modifica estado
     return Object.freeze({ valid: true });
   }
   ```

4. **Paso por Valor**
   - No se modifican objetos compartidos
   - Cada nivel crea nuevas estructuras

---

## 🚀 Flujo de Inicialización

```
npm run dev (o npm start)
        │
        ▼
main.ts ejecuta
        │
        ▼
createApp() - Crea Express
        │
        ├─► app.use(express.json())
        ├─► app.use(setupLogger)
        ├─► app.post('/api/generate-test', generateTest)
        ├─► app.get('/health', ...)
        └─► app.use(404 handler)
        │
        ▼
app.listen(3000)
        │
        ▼
✓ Servidor listo en http://localhost:3000
```

---

## 🔐 Validaciones Implementadas

| Nivel | Validación | Código HTTP |
|-------|-----------|-------------|
| **Entrada** | Formato JSON | 400 |
| **Entrada** | Campos requeridos | 400 |
| **Entrada** | Campos no vacíos | 400 |
| **Entrada** | Sin campos extra | 400 |
| **Ollama** | Conexión disponible | 500 (OLLAMA_ERROR) |
| **Ollama** | Timeout | 500 (OLLAMA_ERROR) |
| **Ollama** | Modelo disponible | 500 (OLLAMA_ERROR) |
| **Salida** | No vacío | 500 (INFERENCE_ERROR) |
| **Salida** | Contiene código | 500 (INFERENCE_ERROR) |
| **Salida** | Palabras clave test | 500 (INFERENCE_ERROR) |

---

## 📊 Matriz de Lenguajes

```
┌──────────┬──────────────────┬─────────────────────────────────┐
│ Lenguaje │ Framework         │ Palabras Clave                  │
├──────────┼──────────────────┼─────────────────────────────────┤
│ Java     │ JUnit            │ @Test, junit, org.junit          │
│ Python   │ pytest/unittest  │ def test_, pytest, assert        │
│ JS/TS    │ Jest             │ describe, it, expect, test       │
│ C#       │ NUnit            │ [Test], [TestMethod], Assert     │
│ Go       │ testing          │ func Test, testing.T             │
│ C++      │ Google Test      │ TEST, ASSERT                     │
│ Kotlin   │ JUnit            │ @Test, org.junit                 │
└──────────┴──────────────────┴─────────────────────────────────┘
```

---

**Documento generado:** 2 de Mayo de 2026
