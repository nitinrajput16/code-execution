# Code Execution API 🚀

A **production-ready REST API** for executing code in multiple programming languages **without Docker**. Built with Node.js, it provides secure, isolated code execution with timeout protection and resource limits.

---

## ✨ Features

- ✅ **5 Languages Supported**: Python, C++, Java, Go, C
- ✅ **No Docker Required**: Native execution using installed compilers/interpreters
- ✅ **Security First**: Timeout protection, resource limits, isolated workspaces
- ✅ **Fast Execution**: No container overhead
- ✅ **Production Ready**: Error handling, logging, API documentation
- ✅ **Easy Integration**: Simple REST API, works anywhere
- ✅ **Batch Processing**: Execute multiple programs simultaneously
- ✅ **Runtime Detection**: Automatically detects installed compilers

---

## 📋 Prerequisites

Install the languages you want to support:

### Python
```bash
# Windows
winget install Python.Python.3.12

# Verify
python --version
```

### C/C++ (MinGW)
```bash
# Windows - Install MinGW
# Download from: https://sourceforge.net/projects/mingw-w64/

# Verify
gcc --version
g++ --version
```

### Java
```bash
# Windows
winget install Oracle.JDK.21

# Verify
java -version
javac -version
```

### Go
```bash
# Windows
winget install GoLang.Go

# Verify
go version
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start the API

```bash
npm start
```

You'll see:
```
╔════════════════════════════════════════════════════════╗
║       Code Execution API v1.0.0                        ║
╠════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:3000              ║
║  Documentation:     /api/docs                          ║
║  Health Check:      /api/health                        ║
╠════════════════════════════════════════════════════════╣
║  Supported Languages: Python, C++, Java, Go, C         ║
╚════════════════════════════════════════════════════════╝

📊 Runtime Status:
   ✅ Python: Python 3.12.0
   ✅ C++: g++ (MinGW-W64 x86_64-ucrt-posix-seh) 13.1.0
   ✅ Java: Java 21.0.1
   ✅ Go: go version go1.21.5 windows/amd64
   ✅ C: gcc (MinGW-W64 x86_64-ucrt-posix-seh) 13.1.0
```

### 3. Test with cURL

```bash
# Execute Python code
curl -X POST http://localhost:3000/api/execute \
  -H "Content-Type: application/json" \
  -d "{\"language\": \"python\", \"code\": \"print('Hello, World!')\"}"
```

---

## 📖 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### 1. **Health Check**
```http
GET /api/health
```

**Response:**
```json
{
  "api": "Code Execution API",
  "version": "1.0.0",
  "status": "online",
  "runtimes": {
    "python": { "available": true, "version": "Python 3.12.0" },
    "cpp": { "available": true, "version": "g++ 13.1.0" },
    "java": { "available": true, "version": "Java 21.0.1" },
    "go": { "available": true, "version": "go1.21.5" },
    "c": { "available": true, "version": "gcc 13.1.0" }
  },
  "summary": "5/5 language runtimes available"
}
```

---

#### 2. **Get Supported Languages**
```http
GET /api/languages
```

**Response:**
```json
{
  "languages": [
    { "id": "python", "name": "Python", "available": true, "version": "Python 3.12.0" },
    { "id": "cpp", "name": "C++", "available": true, "version": "g++ 13.1.0" },
    { "id": "java", "name": "Java", "available": true, "version": "Java 21.0.1" },
    { "id": "go", "name": "Go", "available": true, "version": "go1.21.5" },
    { "id": "c", "name": "C", "available": true, "version": "gcc 13.1.0" }
  ],
  "total": 5,
  "available": 5
}
```

---

#### 3. **Execute Code** ⭐ Main Endpoint
```http
POST /api/execute
```

**Request Body:**
```json
{
  "language": "python",
  "code": "name = input()\nprint(f'Hello, {name}!')",
  "input": "Alice"
}
```

**Response (Success):**
```json
{
  "success": true,
  "stdout": "Hello, Alice!\n",
  "stderr": "",
  "executionTime": 145,
  "language": "Python",
  "version": "Python 3.12.0",
  "timestamp": "2024-10-08T12:34:56.789Z",
  "totalTime": 156
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Time Limit Exceeded",
  "stdout": "",
  "stderr": "Execution timeout after 5000ms",
  "executionTime": 5000,
  "language": "Python"
}
```

---

#### 4. **Batch Execute**
```http
POST /api/execute/batch
```

**Request Body:**
```json
{
  "executions": [
    { "language": "python", "code": "print(2 + 2)", "input": "" },
    { "language": "cpp", "code": "#include <iostream>\nint main() { std::cout << 2 + 2; }", "input": "" },
    { "language": "java", "code": "public class Main { public static void main(String[] args) { System.out.println(2 + 2); } }", "input": "" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "results": [
    { "success": true, "stdout": "4\n", "language": "Python" },
    { "success": true, "stdout": "4", "language": "C++" },
    { "success": true, "stdout": "4\n", "language": "Java" }
  ],
  "total": 3
}
```

---

## 💡 Usage Examples

### Python
```json
{
  "language": "python",
  "code": "numbers = [1, 2, 3, 4, 5]\nprint(sum(numbers))",
  "input": ""
}
```

### C++
```json
{
  "language": "cpp",
  "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b;\n    return 0;\n}",
  "input": "10 20"
}
```

### Java
```json
{
  "language": "java",
  "code": "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(n * n);\n    }\n}",
  "input": "5"
}
```

### Go
```json
{
  "language": "go",
  "code": "package main\nimport \"fmt\"\n\nfunc main() {\n    var name string\n    fmt.Scan(&name)\n    fmt.Printf(\"Hello, %s!\\n\", name)\n}",
  "input": "World"
}
```

### C
```json
{
  "language": "c",
  "code": "#include <stdio.h>\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"%d\\n\", n * n);\n    return 0;\n}",
  "input": "7"
}
```

---

## 🔒 Security Features

1. **Execution Timeout**: Kills processes after 5 seconds
2. **Output Size Limit**: Maximum 1MB output
3. **Isolated Workspaces**: Each execution in separate temporary directory
4. **Automatic Cleanup**: Temporary files deleted after execution
5. **Input Sanitization**: Prevents shell injection
6. **Resource Limits**: Prevents infinite loops and memory bombs

---

## 🏗️ Architecture

```
┌──────────────────┐
│   Client App     │
│  (Frontend/API)  │
└────────┬─────────┘
         │ HTTP POST /api/execute
         ▼
┌─────────────────────────────────┐
│   Express REST API Server       │
│   (backend/app.js)              │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│   Code Executor                 │
│   (backend/executors/index.js)  │
└────┬────┬────┬────┬────┬────────┘
     │    │    │    │    │
     ▼    ▼    ▼    ▼    ▼
   Python C++ Java Go  C
   Executor (Native Execution)
     │    │    │    │    │
     ▼    ▼    ▼    ▼    ▼
   Temp Workspace (Isolated)
   - Write code to file
   - Execute with timeout
   - Capture output
   - Cleanup
```

---

## 📁 Project Structure

```
backend/
├── app.js                     # Main Express server
├── package.json              # Dependencies
├── executors/
│   ├── index.js              # Main executor (routes to language)
│   ├── base.js               # Base executor class
│   ├── python.js             # Python executor
│   ├── cpp.js                # C++ executor
│   ├── java.js               # Java executor
│   ├── go.js                 # Go executor
│   └── c.js                  # C executor
└── temp/                     # Temporary execution workspaces (auto-created)
```

---

## 🔧 Configuration

Edit the configuration in `app.js`:

```javascript
const codeExecutor = new CodeExecutor({
    timeout: 5000,              // Execution timeout (ms)
    maxOutputSize: 1024 * 1024  // Max output size (bytes)
});
```

---

## 🧪 Testing

### Manual Testing with cURL

```bash
# Test Python
curl -X POST http://localhost:3000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"language":"python","code":"print(\"Hello\")"}'

# Test C++
curl -X POST http://localhost:3000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"language":"cpp","code":"#include <iostream>\nint main() { std::cout << \"Hello\"; }"}'

# Test with input
curl -X POST http://localhost:3000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"language":"python","code":"name=input();print(f\"Hello, {name}\")","input":"World"}'
```

### Testing with Postman

1. Import the collection from `/api/docs`
2. Create requests for each language
3. Test with various inputs

---

## 🌐 Integration Example

### JavaScript (Fetch API)
```javascript
async function runCode(language, code, input = '') {
    const response = await fetch('http://localhost:3000/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, code, input })
    });
    
    const result = await response.json();
    console.log(result.stdout);
}

// Usage
runCode('python', 'print("Hello, World!")');
```

### React Component
```jsx
function CodeEditor() {
    const [output, setOutput] = useState('');
    
    const executeCode = async (language, code) => {
        const response = await fetch('http://localhost:3000/api/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language, code })
        });
        
        const result = await response.json();
        setOutput(result.stdout || result.stderr);
    };
    
    return (
        <div>
            <button onClick={() => executeCode('python', 'print("Hi")')}>
                Run Code
            </button>
            <pre>{output}</pre>
        </div>
    );
}
```

---

## 🐛 Troubleshooting

### "Python Runtime Not Found"
```bash
# Install Python
winget install Python.Python.3.12

# Add to PATH (Windows)
# System Properties > Environment Variables > Path > Add Python path
```

### "C++ Compiler Not Found"
```bash
# Install MinGW-w64
# Download: https://sourceforge.net/projects/mingw-w64/
# Add C:\mingw64\bin to PATH
```

### "Java JDK Not Found"
```bash
# Install Java
winget install Oracle.JDK.21

# Verify installation
java -version
javac -version
```

### Timeout Errors
- Increase timeout in `app.js`
- Check for infinite loops in code
- Optimize algorithm

---

## 📊 Performance

| Language | Startup Time | Execution Speed | Memory Usage |
|----------|--------------|-----------------|--------------|
| Python   | ~100ms       | Fast            | Low          |
| C++      | ~500ms       | Very Fast       | Low          |
| Java     | ~800ms       | Fast            | Medium       |
| Go       | ~600ms       | Very Fast       | Low          |
| C        | ~500ms       | Very Fast       | Low          |

---

## 🛡️ Production Deployment

### Environment Variables
```bash
PORT=3000                    # API port
NODE_ENV=production         # Production mode
```

### PM2 (Process Manager)
```bash
npm install -g pm2
pm2 start app.js --name code-api
pm2 save
pm2 startup
```

### Nginx Reverse Proxy
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 📝 License

MIT License - Feel free to use in any project!

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📧 Support

- **Documentation**: http://localhost:3000/api/docs
- **Issues**: Create an issue on GitHub
- **Email**: your-email@example.com

---

## 🎉 Success!

Your Code Execution API is now ready to use! 

**Next Steps:**
1. Install the compilers you need
2. Start the server with `npm start`
3. Test with `curl` or Postman
4. Integrate into your application

**Happy Coding! 🚀**
