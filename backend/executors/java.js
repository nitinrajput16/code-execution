/**
 * Java Executor
 * Supports Java 8+
 */

const BaseExecutor = require('./base');
const path = require('path');
const fs = require('fs').promises;

class JavaExecutor extends BaseExecutor {
    constructor(config) {
        super(config);
    }

    /**
     * Extract class name from Java code
     */
    extractClassName(code) {
        // Match: public class ClassName
        const match = code.match(/public\s+class\s+(\w+)/);
        return match ? match[1] : 'Main';
    }

    /**
     * Execute Java code
     */
    async execute(code, input = '') {
        const execId = this.generateId();
        const workspaceDir = await this.createWorkspace(execId);
        const className = this.extractClassName(code);
        const sourceFile = path.join(workspaceDir, `${className}.java`);
        const inputPath = path.join(workspaceDir, 'input.txt');

        try {
            // Check if Java is available
            const hasJava = await this.checkRuntime('java -version');
            const hasJavac = await this.checkRuntime('javac -version');
            
            if (!hasJava || !hasJavac) {
                return {
                    success: false,
                    error: 'Java Runtime Not Found',
                    stderr: 'Java JDK is not installed or not in PATH. Please install Java JDK 8 or higher.',
                    stdout: ''
                };
            }

            // Write source code
            await this.writeFile(sourceFile, code);
            if (input) {
                await this.writeFile(inputPath, input);
            }

            // Compile
            const compileCommand = `javac "${sourceFile}"`;
            const compileResult = await this.executeCommand(compileCommand, {
                cwd: workspaceDir
            });

            if (!compileResult.success) {
                await this.cleanup(workspaceDir);
                return {
                    success: false,
                    error: 'Compilation Error',
                    stderr: this.sanitizeOutput(compileResult.stderr),
                    stdout: '',
                    language: 'Java',
                    version: await this.getVersion()
                };
            }

            // Execute
            const executeCommand = input
                ? `java -cp "${workspaceDir}" ${className} < "${inputPath}"`
                : `java -cp "${workspaceDir}" ${className}`;

            const result = await this.executeCommand(executeCommand, {
                cwd: workspaceDir
            });

            // Cleanup
            await this.cleanup(workspaceDir);

            return {
                ...result,
                stdout: this.sanitizeOutput(result.stdout),
                stderr: this.sanitizeOutput(result.stderr),
                language: 'Java',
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
     * Get Java version
     */
    async getVersion() {
        try {
            const result = await this.executeCommand('java -version');
            const version = (result.stderr || result.stdout).match(/version "(.+?)"/)?.[1];
            return `Java ${version || 'Unknown'}`;
        } catch {
            return 'Unknown';
        }
    }
}

module.exports = JavaExecutor;
