# Proxy Inteligente - Integración Ollama LLM

**Arquitecto:** Kevin Alexander Méndez López (Carné: 22-20286)

## 📋 Descripción

Proxy robusto que actúa como intermediario entre un cliente HTTP y un motor de inferencia LLM local (Ollama). Genera pruebas unitarias automáticamente basadas en código fuente proporcionado.

### Características Principales

- ✅ **Data-Oriented Programming**: Estructuras inmutables, lógica funcional pura
- ✅ **Validación Estricta**: Rechaza entradas inválidas (HTTP 400)
- ✅ **Integración Ollama**: Conecta a instancia local (localhost:11434)
- ✅ **Temperature = 0.0**: Respuestas deterministas y precisas
- ✅ **System Prompt Especializado**: Generador experto de pruebas unitarias
- ✅ **Validación de Salida**: Verifica que la respuesta sea código válido
- ✅ **Observabilidad**: Logger estructurado con formato exacto especificado
- ✅ **Manejo de Errores**: Timeouts, validaciones fallidas, HTTP 500 estructurado

---

## 🏗️ Arquitectura Técnica

### Stack
- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Validación**: Funciones puras sin lado-efectos
- **HTTP Client**: Axios
- **Tipificación**: Estricta con `readonly` properties

### Estructura de Carpetas

```
iap2/
├── src/
│   ├── main.ts                          # Punto de entrada
│   ├── controllers/
│   │   └── generate.controller.ts       # Controlador del endpoint
│   ├── services/
│   │   ├── ollama.service.ts            # Integración LLM
│   │   └── validator.service.ts         # Validación (puro)
│   ├── middleware/
│   │   └── logger.middleware.ts         # Logging estructurado
│   ├── utils/
│   │   └── response.utils.ts            # Respuestas consistentes
│   ├── config/
│   │   └── llm.config.ts                # Constantes LLM
│   └── types/
│       └── index.ts                     # Interfaces/tipos
├── package.json
├── tsconfig.json
├── .env.example
└── REPORTE_ENTREGA.md
```

---

## 🚀 Instalación y Uso

### Requisitos Previos

1. **Node.js** 18+
2. **Ollama** ejecutándose localmente en `http://localhost:11434`
3. **Modelo Ollama** descargado (ej: `mistral`)

### Instalación

```bash
# Clonar/preparar proyecto
cd iap2

# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Configurar variables de entorno (opcional)
cp .env.example .env
# Editar .env si es necesario
```

### Ejecución

**Desarrollo:**
```bash
npm run dev
```

**Producción:**
```bash
npm run build
npm start
```

### Health Check

```bash
curl http://localhost:3000/health
```

---

## 📡 API Endpoint

### `POST /api/generate-test`

Genera prueba unitaria para una función de código.

#### Request
```json
{
  "lenguaje": "Python",
  "codigo": "def suma(a, b):\n    return a + b"
}
```

#### Response (Éxito - 200)
```json
{
  "success": true,
  "data": {
    "test": "import pytest\n\ndef test_suma():\n    assert suma(2, 3) == 5",
    "latencia": 1234
  }
}
```

#### Response (Error Validación - 400)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Entrada inválida: Campo \"codigo\" no puede estar vacío"
  }
}
```

#### Response (Error Servidor - 500)
```json
{
  "code": "INFERENCE_ERROR",
  "message": "La respuesta no parece ser código de testing válido",
  "timestamp": "2026-05-02T14:32:15.123Z"
}
```

---

## 🔧 Configuración de Ollama

### Variables de Entorno

```env
# .env
PORT=3000
NODE_ENV=development

OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
OLLAMA_TIMEOUT=30000
LOG_LEVEL=info
```

### Iniciar Ollama

```bash
# En otra terminal
ollama serve

# Descargar modelo (si no está)
ollama pull mistral
```

---

## 📝 System Prompt (Exacto Utilizado)

```
Eres un ingeniero de software experto en testing. Tu única tarea es recibir una función de código y generar una prueba unitaria funcional y estructurada para ella. Debes identificar automáticamente la librería de pruebas estándar del lenguaje proporcionado (ej. JUnit para Java, PyTest/Unittest para Python, Jest para JavaScript). Regla estricta: Devuelve ÚNICAMENTE el código de la prueba unitaria. Cero explicaciones, cero saludos, cero prosa adicional. Solo código válido.
```

---

## 📊 Formato de Logging (Observabilidad)

### Ejemplo de Log

```
[2026-05-02T14:32:15.123Z] | Lenguaje: Python | Latencia de inferencia: 1234ms | Status: Éxito
[2026-05-02T14:32:45.456Z] | Lenguaje: JavaScript | Latencia de inferencia: 890ms | Status: Éxito
[2026-05-02T14:33:10.789Z] | Lenguaje: Java | Latencia de inferencia: 2000ms | Status: Fallo
```

---

## 🛡️ Validaciones

### Entrada
- ✅ Solo acepta JSON con campos: `lenguaje`, `codigo`
- ✅ Rechaza campos vacíos
- ✅ Rechaza campos adicionales no permitidos
- ✅ HTTP 400 si hay error

### Salida (LLM)
- ✅ Verifica presencia de código (bloques ``` o estructuras de código)
- ✅ Valida palabras clave específicas por lenguaje
- ✅ HTTP 500 si la validación falla

### Errores de Ollama
- ✅ Timeout (30s por defecto)
- ✅ Conexión rechazada
- ✅ Modelo no encontrado
- ✅ HTTP 500 estructurado

---

## 🎯 Principios de Diseño

### Data-Oriented Programming
- Estructuras de datos inmutables (`readonly`, `Object.freeze`)
- Funciones puras sin efectos secundarios
- Separación clara entre datos y lógica

### Robustez
- Validación en dos capas: entrada y salida
- Manejo completo de errores
- Timeouts configurables
- Logging estructurado

### Observabilidad
- Formato de log exacto especificado
- Timestamp ISO en cada entrada
- Latencia de inferencia registrada
- Estado de éxito/fallo claro

---

## 📌 Notas Técnicas

- **Temperature**: Fijada en `0.0` para máxima determinismo
- **Context Window**: Configurable según modelo Ollama
- **Timeout**: 30 segundos por defecto (configurable)
- **Modelo por Defecto**: Mistral (cambiar en `.env`)

---

**Generado:** 2026-05-02
**Versión:** 1.0.0
**Autor:** Kevin Alexander Méndez López
