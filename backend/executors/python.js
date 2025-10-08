/**
 * Python Executor
 * Supports Python 3.x
 */

const BaseExecutor = require('./base');
const path = require('path');

class PythonExecutor extends BaseExecutor {
    constructor(config) {
        super(config);
        this.pythonCommand = 'python'; // Will try python3 if python fails
    }

    /**
     * Detect Python command (python or python3)
     */
    async detectPython() {
        // Try python first
        let hasRuntime = await this.checkRuntime('python --version');
        if (hasRuntime) {
            this.pythonCommand = 'python';
            return true;
        }

        // Try python3
        hasRuntime = await this.checkRuntime('python3 --version');
        if (hasRuntime) {
            this.pythonCommand = 'python3';
            return true;
        }

        return false;
    }

    /**
     * Execute Python code
     */
    async execute(code, input = '') {
        const execId = this.generateId();
        const workspaceDir = await this.createWorkspace(execId);
        const filePath = path.join(workspaceDir, 'main.py');
        const inputPath = path.join(workspaceDir, 'input.txt');

        try {
            // Check if Python is available
            const hasPython = await this.detectPython();
            if (!hasPython) {
                return {
                    success: false,
                    error: 'Python Runtime Not Found',
                    stderr: 'Python is not installed or not in PATH. Please install Python 3.x.',
                    stdout: ''
                };
            }

            // Write code and input files
            await this.writeFile(filePath, code);
            if (input) {
                await this.writeFile(inputPath, input);
            }

            // Execute Python code
            const command = input 
                ? `${this.pythonCommand} "${filePath}" < "${inputPath}"`
                : `${this.pythonCommand} "${filePath}"`;

            const result = await this.executeCommand(command, {
                cwd: workspaceDir
            });

            // Cleanup
            await this.cleanup(workspaceDir);

            return {
                ...result,
                stdout: this.sanitizeOutput(result.stdout),
                stderr: this.sanitizeOutput(result.stderr),
                language: 'Python',
                version: await this.getVersion()
            };
        } catch (error) {
            await this.cleanup(workspaceDir);
            return {
                success: false,
                error: error.message,
                stderr: error.message,
                stdout: ''
            };
        }
    }

    /**
     * Get Python version
     */
    async getVersion() {
        try {
            const result = await this.executeCommand(`${this.pythonCommand} --version`);
            return result.stdout.trim() || result.stderr.trim();
        } catch {
            return 'Unknown';
        }
    }
}

module.exports = PythonExecutor;
