"use strict";
/**
 * Punto de entrada principal - Servidor Express
 * Proxy Inteligente para Ollama
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importStar(require("express"));
const logger_middleware_1 = require("./middleware/logger.middleware");
const generate_controller_1 = require("./controllers/generate.controller");
const llm_config_1 = require("./config/llm.config");
/**
 * Crea y configura la aplicación Express
 */
function createApp() {
    const app = (0, express_1.default)();
    // Middleware: parseo de JSON
    app.use(express_1.default.json({ limit: '10mb' }));
    // Middleware: Logging estructurado
    app.use(logger_middleware_1.setupLogger);
    // Rutas
    app.post('/api/generate-test', generate_controller_1.generateTest);
    // Health check
    app.get('/health', (_req, res) => {
        res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });
    // 404
    app.use((_req, res) => {
        res.status(404).json({
            code: 'NOT_FOUND',
            message: 'Endpoint no encontrado',
        });
    });
    return app;
}
/**
 * Inicia el servidor
 */
async function main() {
    const app = createApp();
    const port = llm_config_1.SERVER_CONFIG.PORT;
    const env = llm_config_1.SERVER_CONFIG.NODE_ENV;
    app.listen(port, () => {
        console.log(`\n✓ Proxy Inteligente iniciado en puerto ${port} (Env: ${env})`);
        console.log(`✓ Endpoint disponible: POST http://localhost:${port}/api/generate-test`);
        console.log(`✓ Health check: GET http://localhost:${port}/health\n`);
    });
}
// Ejecutar
main().catch(err => {
    console.error('Error al iniciar servidor:', err);
    process.exit(1);
});
//# sourceMappingURL=main.js.map