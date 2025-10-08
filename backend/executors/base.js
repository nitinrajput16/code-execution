/**
 * Base Executor Class
 * Provides common functionality for all language executors
 */

const fs = require('fs').promises;
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');
const execPromise = promisify(exec);

class BaseExecutor {
    constructor(config = {}) {
        this.timeout = config.timeout || 5000; // 5 seconds default
        this.maxOutputSize = config.maxOutputSize || 1024 * 1024; // 1MB
        this.tempDir = path.join(__dirname, '../../temp');
    }

    /**
     * Initialize temp directory
     */
    async init() {
        try {
            await fs.mkdir(this.tempDir, { recursive: true });
        } catch (error) {
            console.error('Failed to create temp directory:', error);
        }
    }

    /**
     * Generate unique execution ID
     */
    generateId() {
        return `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Create isolated workspace for code execution
     */
    async createWorkspace(execId) {
        const workspaceDir = path.join(this.tempDir, execId);
        await fs.mkdir(workspaceDir, { recursive: true });
        return workspaceDir;
    }

    /**
     * Write code to file
     */
    async writeFile(filePath, content) {
        await fs.writeFile(filePath, content, 'utf8');
    }

    /**
     * Execute command with timeout and resource limits
     */
    async executeCommand(command, options = {}) {
        const startTime = Date.now();
        
        try {
            const result = await Promise.race([
                execPromise(command, {
                    ...options,
                    maxBuffer: this.maxOutputSize,
                    windowsHide: true
                }),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('Execution timeout')), this.timeout)
                )
            ]);

            const executionTime = Date.now() - startTime;

            return {
                success: true,
                stdout: result.stdout || '',
                stderr: result.stderr || '',
                executionTime
            };
        } catch (error) {
            const executionTime = Date.now() - startTime;
            
            if (error.message === 'Execution timeout') {
                return {
                    success: false,
                    error: 'Time Limit Exceeded',
                    stderr: `Execution timeout after ${this.timeout}ms`,
                    executionTime: this.timeout
                };
            }

            return {
                success: false,
                error: error.message,
                stdout: error.stdout || '',
                stderr: error.stderr || error.message,
                exitCode: error.code,
                executionTime
            };
        }
    }

    /**
     * Cleanup workspace after execution
     */
    async cleanup(workspaceDir) {
        try {
            await fs.rm(workspaceDir, { recursive: true, force: true });
        } catch (error) {
            console.error('Cleanup failed:', error);
        }
    }

    /**
     * Sanitize output (prevent extremely large outputs)
     */
    sanitizeOutput(output) {
        if (!output) return '';
        
        const maxLength = 10000; // 10KB max output display
        if (output.length > maxLength) {
            return output.substring(0, maxLength) + '\n\n... (output truncated)';
        }
        return output;
    }

    /**
     * Main execution method (to be overridden by language-specific executors)
     */
    async execute(code, input = '') {
        throw new Error('execute() must be implemented by child class');
    }

    /**
     * Check if language runtime is available
     */
    async checkRuntime(command) {
        try {
            await execPromise(command);
            return true;
        } catch {
            return false;
        }
    }
}

module.exports = BaseExecutor;
