#!/bin/bash
# Script de ejemplo para probar el Proxy Inteligente

echo "=========================================="
echo "Proxy Inteligente - Ejemplos de Uso"
echo "=========================================="
echo ""

# Asegurar que el servidor está corriendo
echo "✓ Asegúrate de que:"
echo "  1. Ollama está ejecutándose: ollama serve"
echo "  2. El servidor está en puerto 3000: npm run dev"
echo ""

# Test 1: Python
echo "TEST 1: Generación de Test en Python"
echo "Enviando request..."
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Python",
    "codigo": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)"
  }' | jq .
echo ""

# Test 2: JavaScript
echo "TEST 2: Generación de Test en JavaScript"
echo "Enviando request..."
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "JavaScript",
    "codigo": "function isPrime(num) {\n  if (num <= 1) return false;\n  if (num === 2) return true;\n  for (let i = 2; i * i <= num; i++) {\n    if (num % i === 0) return false;\n  }\n  return true;\n}"
  }' | jq .
echo ""

# Test 3: Java
echo "TEST 3: Generación de Test en Java"
echo "Enviando request..."
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "Java",
    "codigo": "public class StringUtils {\n    public static String reverseString(String s) {\n        return new StringBuilder(s).reverse().toString();\n    }\n}"
  }' | jq .
echo ""

# Test 4: Validación - Campo vacío (Error 400)
echo "TEST 4: Validación de Error (HTTP 400 - Campo vacío)"
echo "Enviando request inválido..."
curl -X POST http://localhost:3000/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "lenguaje": "",
    "codigo": "def test(): pass"
  }' | jq .
echo ""

# Test 5: Health Check
echo "TEST 5: Health Check"
echo "Enviando request..."
curl http://localhost:3000/health | jq .
echo ""

echo "=========================================="
echo "Tests completados"
echo "=========================================="
