# 📋 INSTRUCCIONES PARA LLENAR REPORTE_ENTREGA.md

**Desarrollador:** Kevin Alexander Méndez López (22-20286)  
**Fecha:** 2 de Mayo de 2026

---

## 🎯 PASOS COMPLETOS PARA CADA SECCIÓN

### ✅ SECCIÓN 1: DATOS GENERALES

**Ya está pre-llenada, solo verifica:**

```
Kevin Alexander Méndez López
Carné: 22-20286
```

**Ubicación en el documento:** Línea 7-10

---

### 🔗 SECCIÓN 2: REPOSITORIO

**¿QUÉ HACER?**

1. Ve a **GitHub, GitLab o tu plataforma de Git**
2. Crea un repositorio nuevo:
   - Nombre: `proxy-inteligente-ollama` (o similar)
   - Descripción: "Proxy Inteligente - Integración Ollama LLM"
   - Público o Privado (tu elección)

3. En tu terminal, en la carpeta `iap2/`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Proxy Inteligente Ollama"
   git remote add origin https://github.com/TU_USUARIO/proxy-inteligente-ollama.git
   git push -u origin main
   ```

4. Copia el enlace del repositorio
   - Ej: `https://github.com/keymendez/proxy-inteligente-ollama`

5. **En REPORTE_ENTREGA.md**, busca esta línea (línea ~15):
   ```
   **URL del Repositorio:**
   ```
   [Inserta aquí el enlace del repositorio GitHub o GitLab]
   ```
   
   Y reemplaza con:
   ```
   **URL del Repositorio:**
   https://github.com/[TU_USUARIO]/proxy-inteligente-ollama
   ```

---

### 🤖 SECCIÓN 3: ARQUITECTURA DEL PROMPT

**¿QUÉ HACER?**

✅ **Ya está completo en REPORTE_ENTREGA.md**, solo verifica que contenga exactamente:

```
Eres un ingeniero de software experto en testing. Tu única tarea es recibir 
una función de código y generar una prueba unitaria funcional y estructurada 
para ella. Debes identificar automáticamente la librería de pruebas estándar 
del lenguaje proporcionado (ej. JUnit para Java, PyTest/Unittest para Python, 
Jest para JavaScript). Regla estricta: Devuelve ÚNICAMENTE el código de la 
prueba unitaria. Cero explicaciones, cero saludos, cero prosa adicional. 
Solo código válido.
```

**Ubicación:** Línea ~25-30

✅ La tabla de **Parámetros de Configuración** también ya está:
- Temperature: 0.0 ✓
- Timeout: 30000 ms ✓
- Modelo: Mistral ✓

---

### 📊 SECCIÓN 4: MATRIZ DE PRUEBAS (3 Lenguajes)

**¿QUÉ HACER?**

#### **PASO 1: Test JAVA**

1. Abre **nueva terminal PowerShell** en tu máquina
2. Ejecuta este comando:

```powershell
$body = @{
    lenguaje = "Java"
    codigo = "public class Calculator { public static int add(int a, int b) { return a + b; } }"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/generate-test" `
  -Method POST `
  -Body $body `
  -ContentType "application/json" | ConvertTo-Json
```

3. **Captura de pantalla:**
   - Captura el request en PowerShell
   - Captura la respuesta JSON (el test generado)
   - Usa: `Win + Shift + S` para captura rectangular
   - Guarda como: `java_test.png`

4. En **REPORTE_ENTREGA.md**, busca (línea ~50):
   ```
   **Captura de Pantalla:**
   ```
   [Espacio para insertar captura del test en Java]
   ```
   
   Reemplaza con:
   ```
   **Captura de Pantalla:**
   ![Java Test](./capturas/java_test.png)
   ```

5. Rellena la sección de "Observaciones":
   - Latencia de inferencia: `___ ms` → consulta la respuesta JSON, busca `"latencia": XXXX`
   - Validación de código: `✓`
   - Palabras clave: `JUnit, @Test`

---

#### **PASO 2: Test PYTHON**

1. En la misma terminal PowerShell:

```powershell
$body = @{
    lenguaje = "Python"
    codigo = "def multiply(x, y):`n    return x * y"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/generate-test" `
  -Method POST `
  -Body $body `
  -ContentType "application/json" | ConvertTo-Json
```

2. **Captura de pantalla:**
   - Request en PowerShell
   - Respuesta JSON completa
   - Guarda como: `python_test.png`

3. En **REPORTE_ENTREGA.md** (línea ~75), reemplaza:
   ```
   **Captura de Pantalla:**
   ![Python Test](./capturas/python_test.png)
   ```

4. Completa "Observaciones":
   - Latencia: (del JSON)
   - Validación: ✓
   - Palabras clave: `pytest, def test_`

---

#### **PASO 3: Test JAVASCRIPT**

1. En terminal PowerShell:

```powershell
$body = @{
    lenguaje = "JavaScript"
    codigo = "function divide(a, b) {`n  if (b === 0) throw new Error('Division by zero');`n  return a / b;`n}"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/generate-test" `
  -Method POST `
  -Body $body `
  -ContentType "application/json" | ConvertTo-Json
```

2. **Captura de pantalla:**
   - Request + Response
   - Guarda como: `javascript_test.png`

3. En **REPORTE_ENTREGA.md** (línea ~100), reemplaza:
   ```
   **Captura de Pantalla:**
   ![JavaScript Test](./capturas/javascript_test.png)
   ```

4. Completa observaciones:
   - Latencia: (del JSON)
   - Validación: ✓
   - Palabras clave: `Jest, describe, it, expect`

---

### 🛡️ SECCIÓN 5: EVIDENCIA DE ROBUSTEZ (Error HTTP 500)

**¿QUÉ HACER?**

1. **Detén Ollama** (cierra la terminal donde ejecutas `ollama serve`)

2. Intenta hacer un request en PowerShell:

```powershell
$body = @{
    lenguaje = "Ruby"
    codigo = "def test_function; 'test'; end"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/generate-test" `
  -Method POST `
  -Body $body `
  -ContentType "application/json" | ConvertTo-Json
```

3. Deberías recibir un **HTTP 500** con error similar a:
   ```json
   {
     "code": "OLLAMA_ERROR",
     "message": "No se pudo conectar a Ollama...",
     "timestamp": "2026-05-02T..."
   }
   ```

4. **Captura de pantalla:**
   - El error en PowerShell
   - El JSON del error
   - Guarda como: `error_500.png`

5. En **REPORTE_ENTREGA.md** (línea ~125), reemplaza:
   ```
   **Captura de Pantalla:**
   ![HTTP 500 Error](./capturas/error_500.png)
   ```

6. **Reactiva Ollama** para continuar:
   ```bash
   ollama serve
   ```

---

### 📈 SECCIÓN 6: REPORTE DE OBSERVABILIDAD (Logs)

**¿QUÉ HACER?**

1. Asegúrate que Ollama esté corriendo nuevamente
2. Haz los 3 tests de Python, Java y JavaScript
3. En la terminal donde corre el servidor, verás logs como:

```
[2026-05-02T14:32:15.123Z] | Lenguaje: Java | Latencia de inferencia: 2341ms | Status: Éxito
[2026-05-02T14:33:08.456Z] | Lenguaje: Python | Latencia de inferencia: 1890ms | Status: Éxito
[2026-05-02T14:34:22.789Z] | Lenguaje: JavaScript | Latencia de inferencia: 1567ms | Status: Éxito
[2026-05-02T14:35:45.012Z] | Lenguaje: Ruby | Latencia de inferencia: 5000ms | Status: Fallo
```

4. **Captura de pantalla:**
   - Toda la terminal del servidor
   - Mostrando los logs de las 3+ pruebas
   - Guarda como: `logs_servidor.png`

5. En **REPORTE_ENTREGA.md** (línea ~160), reemplaza:
   ```
   **Captura de Pantalla (Logs en Terminal):**
   ![Logs del Servidor](./capturas/logs_servidor.png)
   ```

---

### 🎓 SECCIÓN 7: CONCLUSIÓN TÉCNICA

**¿QUÉ HACER?**

En **REPORTE_ENTREGA.md** (línea ~175), rellena estos campos:

#### **Información del Modelo Utilizado**

- **Modelo LLM:** Mistral v0.2
  *(O el que hayas descargado: `ollama pull [modelo]`)*

- **Parámetros:**
  - Temperature: 0.0 (ya está correcto)
  - Context Window: 8,000 tokens (para Mistral)
  - Stop Sequences: None
  - Top-P: 1.0

#### **Justificación de Decisiones Arquitectónicas**

Completa la sección con puntos como:

```
1. **Temperature = 0.0:**
   - Garantiza respuestas deterministas y reproducibles
   - Minimiza alucinaciones del modelo
   - Ideales para generación de código técnico
   - Cada solicitud idéntica produce resultado idéntico

2. **Data-Oriented Programming:**
   - Estructuras inmutables reducen bugs
   - Lógica funcional pura facilita testing
   - Separación clara entre datos y comportamiento
   - Mayor predictibilidad y mantenibilidad

3. **Validación de Dos Capas:**
   - Entrada: Rechaza solicitudes malformadas (HTTP 400)
   - Salida: Verifica coherencia del código generado (HTTP 500)
   - Máximo nivel de robustez del sistema

4. **Integración con Ollama Local:**
   - Privacidad: Sin llamadas externas a APIs de terceros
   - Control: Seleccionar modelo específico
   - Latencia: Predecible en LAN local
   - Costo: Gratuito usando infraestructura local
```

#### **Modelo de Respuesta**

Escribe sobre por qué elegiste Mistral (o tu modelo):

```
El modelo Mistral fue seleccionado por:
- Equilibrio entre velocidad y calidad de respuestas
- Excelente rendimiento en tareas técnicas y programación
- Soporte nativo de system prompts efectivos
- Disponibilidad en Ollama con bajo overhead
- Context Window de 8K tokens suficiente para la mayoría de casos
- Latencia promedio de ~1-2 segundos (adecuada para desarrollo)
```

#### **Recomendaciones Futuras**

Agrega sugerencias para mejorar el sistema:

```
- Cachear resultados de pruebas similares para reducir latencia
- Implementar rate limiting para producción
- Agregar autenticación JWT para multi-usuario
- Expandir validación a más lenguajes (Rust, Swift, etc.)
- Implementar webhooks para procesamiento asincrónico
- Dashboard de métricas en tiempo real
- Soporte para múltiples modelos simultáneamente
```

---

## 📁 ESTRUCTURA DE CARPETAS PARA CAPTURAS

Crea esta estructura:

```
iap2/
├── capturas/
│   ├── java_test.png
│   ├── python_test.png
│   ├── javascript_test.png
│   ├── error_500.png
│   └── logs_servidor.png
└── REPORTE_ENTREGA.md
```

**En PowerShell:**
```powershell
New-Item -ItemType Directory -Path "c:\Users\keyme\proyectos\iap2\capturas" -Force
```

---

## 📝 CHECKLIST FINAL

Antes de exportar a PDF, verifica:

- [ ] Nombre y Carné completo (línea ~10)
- [ ] URL del Repositorio Git (línea ~15)
- [ ] System Prompt exacto (línea ~25)
- [ ] Parámetros de Configuración (tabla ~40)
- [ ] Captura Java con latencia (línea ~55)
- [ ] Captura Python con latencia (línea ~80)
- [ ] Captura JavaScript con latencia (línea ~105)
- [ ] Captura Error HTTP 500 (línea ~130)
- [ ] Captura Logs del servidor (línea ~165)
- [ ] Modelo descrito (línea ~180)
- [ ] Parámetros técnicos documentados (línea ~185)
- [ ] Justificaciones arquitectónicas (línea ~195)
- [ ] Recomendaciones futuras (línea ~210)

---

## 🎬 VIDEO RESUMEN DE PASOS

### Orden de Ejecución:

1. **Terminal 1:** `ollama serve` (mantener abierto)
2. **Terminal 2:** `npm run dev` (mantener abierto)
3. **Terminal 3:** Hacer los 4 requests (Java, Python, JS, Error)
4. **Capturar:** Cada respuesta + los logs
5. **Llenar:** REPORTE_ENTREGA.md
6. **Exportar:** Markdown → PDF (Ctrl+Shift+P en VS Code: "Markdown Export")

---

## 💡 TIPS ÚTILES

### Copiar el System Prompt
```bash
# En PowerShell
cat c:\Users\keyme\proyectos\iap2\src\config\llm.config.ts
```

### Ver los logs en tiempo real
```bash
# En terminal del servidor, debería mostrar:
[TIMESTAMP] | Lenguaje: [Lang] | Latencia: [ms] | Status: [OK/FAIL]
```

### Verificar Latencia
En cada respuesta JSON busca:
```json
{
  "success": true,
  "data": {
    "test": "...",
    "latencia": 1234  <-- AQUÍ está la latencia en ms
  }
}
```

### Exportar a PDF desde VS Code
1. Abre REPORTE_ENTREGA.md
2. Presiona: `Ctrl + Shift + P`
3. Escribe: "Markdown Export"
4. Selecciona formato: PDF
5. Guarda como: `REPORTE_ENTREGA.pdf`

---

## 🎓 EJEMPLO DE RESPUESTA COMPLETADA

**Sección Datos Generales:**
```
Kevin Alexander Méndez López
Carné: 22-20286
Proyecto: Proxy Inteligente - Integración Ollama LLM
Fecha: 2 de Mayo de 2026
Versión: 1.0.0
```

**Sección Repositorio:**
```
https://github.com/keymendez/proxy-inteligente-ollama
```

**Sección Observabilidad (Ejemplo de log):**
```
[2026-05-02T14:32:15.123Z] | Lenguaje: Java | Latencia de inferencia: 2341ms | Status: Éxito
[2026-05-02T14:33:08.456Z] | Lenguaje: Python | Latencia de inferencia: 1890ms | Status: Éxito
[2026-05-02T14:34:22.789Z] | Lenguaje: JavaScript | Latencia de inferencia: 1567ms | Status: Éxito
```

**Sección Conclusión:**
```
Modelo Utilizado: Mistral v0.2
Temperature: 0.0 (Máximo Determinismo)
Context Window: 8,000 tokens
Latencia Promedio: 1,500-2,500 ms
Status: ✅ Totalmente Funcional
```

---

## ✅ ¡LISTO!

Una vez completes todos estos pasos:

1. ✅ Exporta a PDF
2. ✅ Revisa que todo esté presente
3. ✅ Entrega con confianza

**Documento creado:** 2 de Mayo de 2026
