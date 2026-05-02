@REM Script de ejemplo para probar el Proxy Inteligente en Windows
@echo off
setlocal enabledelayedexpansion

echo.
echo ==========================================
echo Proxy Inteligente - Ejemplos de Uso
echo ==========================================
echo.

echo Asegúrate de que:
echo   1. Ollama está ejecutándose: ollama serve
echo   2. El servidor está en puerto 3000: npm run dev
echo.

REM TEST 1: Python
echo TEST 1: Generación de Test en Python
echo Enviando request...
curl -X POST http://localhost:3000/api/generate-test ^
  -H "Content-Type: application/json" ^
  -d "{\"lenguaje\": \"Python\", \"codigo\": \"def factorial(n):\\n    if n <= 1:\\n        return 1\\n    return n * factorial(n - 1)\"}" 
echo.
echo.

REM TEST 2: JavaScript
echo TEST 2: Generación de Test en JavaScript
echo Enviando request...
curl -X POST http://localhost:3000/api/generate-test ^
  -H "Content-Type: application/json" ^
  -d "{\"lenguaje\": \"JavaScript\", \"codigo\": \"function isPrime(num) {\\n  if (num <= 1) return false;\\n  if (num === 2) return true;\\n  for (let i = 2; i * i <= num; i++) {\\n    if (num %% i === 0) return false;\\n  }\\n  return true;\\n}\"}"
echo.
echo.

REM TEST 3: Java
echo TEST 3: Generación de Test en Java
echo Enviando request...
curl -X POST http://localhost:3000/api/generate-test ^
  -H "Content-Type: application/json" ^
  -d "{\"lenguaje\": \"Java\", \"codigo\": \"public class StringUtils {\\n    public static String reverseString(String s) {\\n        return new StringBuilder(s).reverse().toString();\\n    }\\n}\"}"
echo.
echo.

REM TEST 4: Validación - Campo vacío (Error 400)
echo TEST 4: Validación de Error ^(HTTP 400 - Campo vacío^)
echo Enviando request inválido...
curl -X POST http://localhost:3000/api/generate-test ^
  -H "Content-Type: application/json" ^
  -d "{\"lenguaje\": \"\", \"codigo\": \"def test(): pass\"}"
echo.
echo.

REM TEST 5: Health Check
echo TEST 5: Health Check
echo Enviando request...
curl http://localhost:3000/health
echo.
echo.

echo ==========================================
echo Tests completados
echo ==========================================
echo.
