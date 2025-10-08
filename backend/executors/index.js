/**
 * Code Execution Engine
 * Main entry point for executing code in multiple languages
 */

const PythonExecutor = require('./python');
const CppExecutor = require('./cpp');
const JavaExecutor = require('./java');
const GoExecutor = require('./go');
const CExecutor = require('./c');

class CodeExecutor {
    constructor(config = {}) {
        this.config = {
            timeout: config.timeout || 5000,
            maxOutputSize: config.maxOutputSize || 1024 * 1024
        };

        // Initialize all executors
        this.executors = {
            python: new PythonExecutor(this.config),
            cpp: new CppExecutor(this.config),
            java: new JavaExecutor(this.config),
            go: new GoExecutor(this.config),
            c: new CExecutor(this.config)
        };

        // Initialize base directories
        this.init();
    }

    /**
     * Initialize execution environment
     */
    async init() {
        for (const executor of Object.values(this.executors)) {
            await executor.init();
        }
    }

    /**
     * Execute code in specified language
     * @param {string} language - Language identifier (python, cpp, java, go, c)
     * @param {string} code - Source code to execute
     * @param {string} input - Standard input (optional)
     * @returns {Promise<Object>} Execution result
     */
    async execute(language, code, input = '') {
        // Validate input
        if (!language || !code) {
            return {
                success: false,
                error: 'Invalid Request',
                stderr: 'Language and code are required',
                stdout: ''
            };
        }

        // Normalize language name
        const normalizedLang = language.toLowerCase().trim();

        // Get executor
        const executor = this.executors[normalizedLang];
        if (!executor) {
            return {
                success: false,
                error: 'Unsupported Language',
                stderr: `Language '${language}' is not supported. Available languages: ${this.getSupportedLanguages().join(', ')}`,
                stdout: ''
            };
        }

        try {
            // Execute code
            const result = await executor.execute(code, input);
            
            return {
                ...result,
                language: this.getLanguageDisplayName(normalizedLang),
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            return {
                success: false,
                error: 'Internal Error',
                stderr: error.message,
                stdout: '',
                language: this.getLanguageDisplayName(normalizedLang),
                timestamp: new Date().toISOString()
            };
        }
    }

    /**
     * Get list of supported languages
     */
    getSupportedLanguages() {
        return Object.keys(this.executors);
    }

    /**
     * Get display name for language
     */
    getLanguageDisplayName(language) {
        const names = {
            python: 'Python',
            cpp: 'C++',
            java: 'Java',
            go: 'Go',
            c: 'C'
        };
        return names[language] || language;
    }

    /**
     * Get available runtimes (check which compilers/interpreters are installed)
     */
    async getAvailableRuntimes() {
        const runtimes = {};

        for (const [lang, executor] of Object.entries(this.executors)) {
            try {
                // Try to get version (this will check if runtime exists)
                const version = await executor.getVersion();
                runtimes[lang] = {
                    available: version !== 'Unknown',
                    version: version,
                    displayName: this.getLanguageDisplayName(lang)
                };
            } catch {
                runtimes[lang] = {
                    available: false,
                    version: null,
                    displayName: this.getLanguageDisplayName(lang)
                };
            }
        }

        return runtimes;
    }

    /**
     * Health check for all executors
     */
    async healthCheck() {
        const runtimes = await this.getAvailableRuntimes();
        const available = Object.values(runtimes).filter(r => r.available).length;
        const total = Object.keys(runtimes).length;

        return {
            status: available > 0 ? 'healthy' : 'degraded',
            runtimes,
            summary: `${available}/${total} language runtimes available`,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = CodeExecutor;
