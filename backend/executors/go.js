/**
 * Go Executor
 * Supports Go 1.x
 */

const BaseExecutor = require('./base');
const path = require('path');

class GoExecutor extends BaseExecutor {
    constructor(config) {
        super(config);
    }

    /**
     * Execute Go code
     */
    async execute(code, input = '') {
        const execId = this.generateId();
        const workspaceDir = await this.createWorkspace(execId);
        const sourceFile = path.join(workspaceDir, 'main.go');
        const inputPath = path.join(workspaceDir, 'input.txt');

        try {
            // Check if Go is available
            const hasGo = await this.checkRuntime('go version');
            if (!hasGo) {
                return {
                    success: false,
                    error: 'Go Runtime Not Found',
                    stderr: 'Go is not installed or not in PATH. Please install Go from https://golang.org/dl/',
                    stdout: ''
                };
            }

            // Write source code
            await this.writeFile(sourceFile, code);
            if (input) {
                await this.writeFile(inputPath, input);
            }

            // Initialize go.mod if needed (for newer Go versions)
            await this.executeCommand('go mod init tempmodule', { cwd: workspaceDir });

            // Compile and run using go run
            const executeCommand = input
                ? `go run "${sourceFile}" < "${inputPath}"`
                : `go run "${sourceFile}"`;

            const result = await this.executeCommand(executeCommand, {
                cwd: workspaceDir,
                env: { ...process.env, GO111MODULE: 'auto' }
            });

            // Cleanup
            await this.cleanup(workspaceDir);

            return {
                ...result,
                stdout: this.sanitizeOutput(result.stdout),
                stderr: this.sanitizeOutput(result.stderr),
                language: 'Go',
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
     * Get Go version
     */
    async getVersion() {
        try {
            const result = await this.executeCommand('go version');
            return result.stdout.trim();
        } catch {
            return 'Unknown';
        }
    }
}

module.exports = GoExecutor;
