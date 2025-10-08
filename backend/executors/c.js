/**
 * C Executor
 * Supports GCC (gcc), MinGW, and MSVC (cl)
 */

const BaseExecutor = require('./base');
const path = require('path');

class CExecutor extends BaseExecutor {
    constructor(config) {
        super(config);
        this.compiler = null;
    }

    /**
     * Detect available C compiler
     */
    async detectCompiler() {
        // Try gcc first (Linux/MinGW)
        let hasCompiler = await this.checkRuntime('gcc --version');
        if (hasCompiler) {
            this.compiler = 'gcc';
            return true;
        }

        // Try cl (MSVC)
        hasCompiler = await this.checkRuntime('cl /?');
        if (hasCompiler) {
            this.compiler = 'cl';
            return true;
        }

        return false;
    }

    /**
     * Execute C code
     */
    async execute(code, input = '') {
        const execId = this.generateId();
        const workspaceDir = await this.createWorkspace(execId);
        const sourceFile = path.join(workspaceDir, 'main.c');
        const inputPath = path.join(workspaceDir, 'input.txt');
        const outputFile = path.join(workspaceDir, 'program.exe');

        try {
            // Check if compiler is available
            const hasCompiler = await this.detectCompiler();
            if (!hasCompiler) {
                return {
                    success: false,
                    error: 'C Compiler Not Found',
                    stderr: 'No C compiler found. Please install GCC (MinGW) or MSVC.',
                    stdout: ''
                };
            }

            // Write source code
            await this.writeFile(sourceFile, code);
            if (input) {
                await this.writeFile(inputPath, input);
            }

            // Compile
            let compileCommand;
            if (this.compiler === 'gcc') {
                compileCommand = `gcc "${sourceFile}" -o "${outputFile}" -std=c11`;
            } else {
                compileCommand = `cl /Fe"${outputFile}" "${sourceFile}"`;
            }

            const compileResult = await this.executeCommand(compileCommand, {
                cwd: workspaceDir
            });

            if (!compileResult.success) {
                await this.cleanup(workspaceDir);
                return {
                    success: false,
                    error: 'Compilation Error',
                    stderr: this.sanitizeOutput(compileResult.stderr || compileResult.stdout),
                    stdout: '',
                    language: 'C',
                    version: await this.getVersion()
                };
            }

            // Execute
            const executeCommand = input
                ? `"${outputFile}" < "${inputPath}"`
                : `"${outputFile}"`;

            const result = await this.executeCommand(executeCommand, {
                cwd: workspaceDir
            });

            // Cleanup
            await this.cleanup(workspaceDir);

            return {
                ...result,
                stdout: this.sanitizeOutput(result.stdout),
                stderr: this.sanitizeOutput(result.stderr),
                language: 'C',
                version: await this.getVersion(),
                compilationOutput: compileResult.stderr || compileResult.stdout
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
     * Get compiler version
     */
    async getVersion() {
        try {
            if (this.compiler === 'gcc') {
                const result = await this.executeCommand('gcc --version');
                return result.stdout.split('\n')[0];
            } else if (this.compiler === 'cl') {
                const result = await this.executeCommand('cl /?');
                return 'MSVC ' + result.stdout.match(/Version ([\d.]+)/)?.[1] || 'Unknown';
            }
        } catch {
            return 'Unknown';
        }
    }
}

module.exports = CExecutor;
