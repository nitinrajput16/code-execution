/**
 * Code Execution API
 * A production-ready REST API for executing code in multiple languages
 * 
 * Supported Languages:
 * - Python (3.x)
 * - C++ (GCC/MinGW/MSVC)
 * - Java (JDK 8+)
 * - Go (1.x)
 * - C (GCC/MinGW/MSVC)
 * 
 * Features:
 * - Native execution (no containers required)
 * - Automatic timeout protection (5 seconds default)
 * - Input/output sanitization
 * - Resource limits
 * - Runtime detection
 * - Detailed error reporting
 * 
 * @author Your Code Execution Engine
 * @version 1.0.0
 */

const express = require('express');
const cors = require('cors');
const CodeExecutor = require('./executors');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize code executor
const codeExecutor = new CodeExecutor({
    timeout: 5000,        // 5 seconds timeout
    maxOutputSize: 1024 * 1024  // 1MB max output
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Allow larger code submissions
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

/**
 * Health Check Endpoint
 * GET /api/health
 * Returns API health status and available runtimes
 */
app.get('/api/health', async (req, res) => {
    try {
        const health = await codeExecutor.healthCheck();
        res.json({
            api: 'Code Execution API',
            version: '1.0.0',
            status: 'online',
            ...health
        });
    } catch (error) {
        res.status(500).json({
            api: 'Code Execution API',
            status: 'error',
            error: error.message
        });
    }
});

/**
 * Get Supported Languages
 * GET /api/languages
 * Returns list of supported programming languages
 */
app.get('/api/languages', async (req, res) => {
    try {
        const runtimes = await codeExecutor.getAvailableRuntimes();
        
        const languages = Object.entries(runtimes).map(([key, runtime]) => ({
            id: key,
            name: runtime.displayName,
            available: runtime.available,
            version: runtime.version
        }));

        res.json({
            languages,
            total: languages.length,
            available: languages.filter(l => l.available).length
        });
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch languages',
            details: error.message
        });
    }
});

/**
 * Execute Code
 * POST /api/execute
 * 
 * Request Body:
 * {
 *   "language": "python" | "cpp" | "java" | "go" | "c",
 *   "code": "source code string",
 *   "input": "optional stdin input"
 * }
 * 
 * Response:
 * {
 *   "success": true,
 *   "stdout": "program output",
 *   "stderr": "error output",
 *   "executionTime": 123,
 *   "language": "Python",
 *   "version": "Python 3.12.0"
 * }
 */
app.post('/api/execute', async (req, res) => {
    try {
        const { language, code, input } = req.body;

        // Validate request
        if (!language) {
            return res.status(400).json({
                success: false,
                error: 'Missing required field: language',
                availableLanguages: codeExecutor.getSupportedLanguages()
            });
        }

        if (!code) {
            return res.status(400).json({
                success: false,
                error: 'Missing required field: code'
            });
        }

        // Execute code
        const startTime = Date.now();
        const result = await codeExecutor.execute(language, code, input || '');
        const totalTime = Date.now() - startTime;

        // Return result
        res.json({
            ...result,
            totalTime,
            apiVersion: '1.0.0'
        });

    } catch (error) {
        console.error('Execution error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            details: error.message
        });
    }
});

/**
 * Batch Execute Code
 * POST /api/execute/batch
 * Execute multiple code snippets at once
 * 
 * Request Body:
 * {
 *   "executions": [
 *     { "language": "python", "code": "print('Hello')", "input": "" },
 *     { "language": "java", "code": "...", "input": "" }
 *   ]
 * }
 */
app.post('/api/execute/batch', async (req, res) => {
    try {
        const { executions } = req.body;

        if (!Array.isArray(executions) || executions.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'executions must be a non-empty array'
            });
        }

        if (executions.length > 10) {
            return res.status(400).json({
                success: false,
                error: 'Maximum 10 executions per batch'
            });
        }

        // Execute all in parallel
        const results = await Promise.all(
            executions.map(async (exec, index) => {
                try {
                    return await codeExecutor.execute(
                        exec.language,
                        exec.code,
                        exec.input || ''
                    );
                } catch (error) {
                    return {
                        success: false,
                        error: error.message,
                        index
                    };
                }
            })
        );

        res.json({
            success: true,
            results,
            total: results.length
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Batch execution failed',
            details: error.message
        });
    }
});

/**
 * Get Runtime Information
 * GET /api/runtimes
 * Returns detailed information about available compilers/interpreters
 */
app.get('/api/runtimes', async (req, res) => {
    try {
        const runtimes = await codeExecutor.getAvailableRuntimes();
        res.json({
            runtimes,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            error: 'Failed to fetch runtime information',
            details: error.message
        });
    }
});

/**
 * API Documentation
 * GET /api/docs
 * Returns API documentation
 */
app.get('/api/docs', (req, res) => {
    res.json({
        api: 'Code Execution API',
        version: '1.0.0',
        description: 'Execute code in multiple programming languages via REST API',
        endpoints: {
            'GET /api/health': 'Check API health and available runtimes',
            'GET /api/languages': 'Get list of supported languages',
            'GET /api/runtimes': 'Get detailed runtime information',
            'POST /api/execute': 'Execute code (single)',
            'POST /api/execute/batch': 'Execute multiple code snippets',
            'GET /api/docs': 'API documentation'
        },
        supportedLanguages: codeExecutor.getSupportedLanguages(),
        features: [
            'Native code execution (no Docker required)',
            'Automatic timeout protection (5 seconds)',
            'Input/output sanitization',
            'Compilation error detection',
            'Runtime version detection',
            'Batch execution support'
        ],
        exampleRequest: {
            url: 'POST /api/execute',
            body: {
                language: 'python',
                code: 'print("Hello, World!")',
                input: ''
            }
        },
        exampleResponse: {
            success: true,
            stdout: 'Hello, World!\n',
            stderr: '',
            executionTime: 145,
            language: 'Python',
            version: 'Python 3.12.0'
        }
    });
});

/**
 * Root endpoint
 */
app.get('/', (req, res) => {
    res.json({
        message: 'Code Execution API',
        version: '1.0.0',
        documentation: '/api/docs',
        health: '/api/health'
    });
});

/**
 * 404 Handler
 */
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        path: req.path,
        documentation: '/api/docs'
    });
});

/**
 * Error Handler
 */
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        error: 'Internal server error',
        details: error.message
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║       Code Execution API v1.0.0                        ║');
    console.log('╠════════════════════════════════════════════════════════╣');
    console.log(`║  Server running on: http://localhost:${PORT}            ║`);
    console.log('║  Documentation:     /api/docs                          ║');
    console.log('║  Health Check:      /api/health                        ║');
    console.log('╠════════════════════════════════════════════════════════╣');
    console.log('║  Supported Languages: Python, C++, Java, Go, C         ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('');
    console.log('✅ Server is ready to accept requests!');
    console.log('💡 Visit http://localhost:3000/api/health to check runtime status');
    console.log('');
}).on('error', (err) => {
    console.error('❌ Server error:', err);
    process.exit(1);
});
