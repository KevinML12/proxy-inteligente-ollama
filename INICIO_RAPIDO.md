# 🚀 INICIO RÁPIDO - Proxy Inteligente Ollama

## Pasos para Comenzar Inmediatamente

### 1️⃣ Requisitos Previos

```bash
# Verificar Node.js (necesita v18+)
node --version

# Verificar que Ollama está instalado
ollama --version
```

### 2️⃣ Instalar Dependencias

```bash
# En la carpeta iap2/
npm install
```

### 3️⃣ Descargar Modelo (Una sola vez)

```bash
# En otra terminal, descargar el modelo Mistral
ollama pull mistral

# O tu modelo preferido (opcional)
ollama pull llama2
ollama pull neural-chat
```

### 4️⃣ Iniciar Ollama

```bash
# En una terminal dedicada
ollama serve
```

Verás:
```
2026/05/02 14:30:00 "Listening on 127.0.0.1:11434"
```

### 5️⃣ Compilar y Ejecutar el Proxy

```bash
# Compilar TypeScript
npm run build

# Ejecutar en desarrollo (con auto-reload)
npm run dev

# O en producción
npm start
```

Verás:
```
✓ Proxy Inteligente iniciado en puerto 3000 (Env: development)
✓ Endpoint disponible: POST http://localhost:3000/api/generate-test
✓ Health check: GET http://localhost:3000/health
```

### 6️⃣ Probar el API

#### Usando PowerShell (Windows):

```powershell
$body = @{
    lenguaje = "Python"
    codigo = "def suma(a, b):`n    return a + b"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/generate-test" `
  -Method POST `
  -Body $body `
  -ContentType "application/json" | ConvertTo-Json
```

#### Usando curl (Windows/Linux/Mac):

```bash
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{"lenguaje": "Python", "codigo": "def suma(a, b):\n    return a + b"}'
```

#### Scripts de ejemplo incluidos:

**Linux/Mac:**
```bash
bash test-examples.sh
```

**Windows:**
```cmd
test-examples.bat
```

---

## 📋 Estructura de Respuesta

### Éxito (HTTP 200)
```json
{
  "success": true,
  "data": {
    "test": "import pytest\n\ndef test_suma():\n    assert suma(2, 3) == 5\n    assert suma(-1, 1) == 0",
    "latencia": 1234
  }
}
```

### Error Validación (HTTP 400)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Entrada inválida: Campo \"codigo\" no puede estar vacío"
  }
}
```

### Error Inferencia (HTTP 500)
```json
{
  "code": "INFERENCE_ERROR",
  "message": "La respuesta no parece ser código de testing válido",
  "timestamp": "2026-05-02T14:32:15.123Z"
}
```

---

## 🔧 Configuración (Opcional)

Crear archivo `.env` en la raíz del proyecto:

```env
# Puerto del servidor
PORT=3000

# Entorno
NODE_ENV=development

# Ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
OLLAMA_TIMEOUT=30000

# Logging
LOG_LEVEL=info
```

---

## 📊 Lenguajes Soportados

| Lenguaje | Framework Testing | Palabras Clave |
|----------|------------------|----------------|
| Java | JUnit | @Test, org.junit |
| Python | pytest/unittest | def test_, assert, pytest |
| JavaScript | Jest | describe, it, expect, test |
| C# | NUnit | [Test], [TestMethod] |
| Go | testing | func Test, testing.T |
| C++ | Google Test | TEST, ASSERT |
| Kotlin | JUnit | @Test, org.junit |

---

## 🛠️ Comandos Útiles

```bash
# Compilar
npm run build

# Ejecutar en desarrollo (con ts-node)
npm run dev

# Ejecutar producción
npm start

# Limpiar build
npm run clean

# Ver versión
npm --version
```

---

## ⚠️ Troubleshooting

### Error: Cannot find module 'express'
```bash
npm install
```

### Error: ECONNREFUSED localhost:11434
- Asegúrate que Ollama está corriendo: `ollama serve`

### Error: Model "mistral" not found
```bash
ollama pull mistral
```

### Error: Timeout en Ollama
- Aumentar OLLAMA_TIMEOUT en .env
- Verificar que el modelo está descargado
- Ollama puede estar procesando otra request

### Puerto 3000 en uso
```bash
# Cambiar puerto en .env
PORT=3001
```

---

## 📚 Archivos Importantes

- `src/main.ts` - Punto de entrada del servidor
- `src/config/llm.config.ts` - Constantes y system prompt
- `src/services/ollama.service.ts` - Integración con Ollama
- `src/services/validator.service.ts` - Validaciones (puro funcional)
- `src/middleware/logger.middleware.ts` - Logging estructurado
- `REPORTE_ENTREGA.md` - Plantilla del reporte final

---

## 📞 Contacto

**Desarrollador:** Kevin Alexander Méndez López  
**Carné:** 22-20286  
**Fecha:** 2 de Mayo de 2026

---

**¡Listo para comenzar! 🎉**
