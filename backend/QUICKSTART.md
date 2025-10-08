# 🚀 Quick Start Guide - Code Execution API

Get your code execution API running in **5 minutes**!

---

## ✅ Step 1: Install Node.js (if not already installed)

```bash
# Windows
winget install OpenJS.NodeJS.LTS

# Verify
node --version  # Should show v18.x or higher
npm --version   # Should show v9.x or higher
```

---

## ✅ Step 2: Install Language Runtimes

**Choose which languages you want to support:**

### Python (Recommended - Easy)
```bash
# Windows
winget install Python.Python.3.12

# Test
python --version
```

### C/C++ (MinGW)
```bash
# Download and install from:
# https://sourceforge.net/projects/mingw-w64/

# Add to PATH: C:\mingw64\bin

# Test
gcc --version
g++ --version
```

### Java
```bash
# Windows
winget install Oracle.JDK.21

# Test
java -version
javac -version
```

### Go
```bash
# Windows
winget install GoLang.Go

# Test
go version
```

**Note**: You can install any combination. The API will work with whatever you have installed!

---

## ✅ Step 3: Install Dependencies

```bash
cd backend
npm install
```

Expected output:
```
added 50 packages in 3s
```

---

## ✅ Step 4: Test Installation

```bash
npm test
```

You should see:
```
🧪 Testing Code Execution Engine...
═══════════════════════════════════════════════════════════

📝 Test: Python - Hello World
───────────────────────────────────────────────────────────
✅ PASSED
   Output: Hello from Python!
   Time: 145ms
   Version: Python 3.12.0

... (more tests)

📊 Test Summary:
   ✅ Passed:  8
   ❌ Failed:  0
   ⏭️  Skipped: 2
   📝 Total:   10
═══════════════════════════════════════════════════════════

🎉 All tests passed! Your API is ready to use!
```

---

## ✅ Step 5: Start the API

```bash
npm start
```

You should see:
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
   ✅ C++: g++ 13.1.0
   ✅ Java: Java 21.0.1
   ✅ Go: go1.21.5
   ✅ C: gcc 13.1.0
```

---

## ✅ Step 6: Test with cURL

**Open a new terminal** and run:

```bash
# Test Python
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"print('Hello, World!')\"}"
```

**Expected output:**
```json
{
  "success": true,
  "stdout": "Hello, World!\n",
  "stderr": "",
  "executionTime": 123,
  "language": "Python",
  "version": "Python 3.12.0",
  "timestamp": "2024-10-08T12:34:56.789Z"
}
```

---

## ✅ Step 7: Test with Browser

Open: http://localhost:3000/api/docs

You'll see complete API documentation with all endpoints.

---

## 🎯 Try More Examples

### Example 1: Python with Input
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"name=input();print(f'Hello, {name}!')\",\"input\":\"Alice\"}"
```

### Example 2: C++ Program
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"cpp\",\"code\":\"#include <iostream>\\nusing namespace std;\\n\\nint main() {\\n    int a, b;\\n    cin >> a >> b;\\n    cout << a + b;\\n    return 0;\\n}\",\"input\":\"10 20\"}"
```

### Example 3: Java Program
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"java\",\"code\":\"public class Main {\\n    public static void main(String[] args) {\\n        System.out.println(\\\"Hello from Java!\\\");\\n    }\\n}\"}"
```

---

## 🔧 Troubleshooting

### Problem: "Python Runtime Not Found"
**Solution:** Install Python and restart terminal
```bash
winget install Python.Python.3.12
# Close and reopen terminal
python --version
```

### Problem: "C++ Compiler Not Found"
**Solution:** Install MinGW and add to PATH
1. Download: https://sourceforge.net/projects/mingw-w64/
2. Install to `C:\mingw64`
3. Add `C:\mingw64\bin` to System PATH
4. Restart terminal
5. Test: `g++ --version`

### Problem: "Java JDK Not Found"
**Solution:** Install Java JDK
```bash
winget install Oracle.JDK.21
# Restart terminal
java -version
javac -version
```

### Problem: Port 3000 already in use
**Solution:** Change port in app.js or kill existing process
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID with actual number)
taskkill /PID 12345 /F
```

---

## 📝 Next Steps

### 1. Read Full Documentation
Open `README.md` for complete API reference

### 2. Test All Endpoints
Visit: http://localhost:3000/api/docs

### 3. Integrate into Your App
```javascript
// Example: JavaScript fetch
async function runCode(code) {
    const response = await fetch('http://localhost:3000/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            language: 'python',
            code: code
        })
    });
    
    const result = await response.json();
    return result.stdout;
}
```

### 4. Deploy to Production
- Use PM2 for process management
- Add Nginx reverse proxy
- Enable HTTPS
- Set up monitoring

---

## 🎉 Success!

Your Code Execution API is now running!

**Available Endpoints:**
- 🏥 Health: http://localhost:3000/api/health
- 📚 Docs: http://localhost:3000/api/docs
- 🗣️ Languages: http://localhost:3000/api/languages
- ▶️ Execute: http://localhost:3000/api/execute

**What's Working:**
✅ Native code execution (no Docker)
✅ Multiple languages support
✅ Timeout protection (5 seconds)
✅ Input/output handling
✅ Error handling
✅ Automatic cleanup

**Happy Coding! 🚀**

---

## 💡 Tips

1. **Development Mode:** Use `npm run dev` for auto-restart on changes
2. **Check Logs:** Server logs show all requests and errors
3. **Language Support:** API works with whatever compilers you have installed
4. **Security:** Each execution runs in isolated temporary directory
5. **Performance:** No Docker overhead = faster execution

---

## 📞 Need Help?

- Check `README.md` for full documentation
- Visit http://localhost:3000/api/docs for API reference
- Test with `npm test` to verify installation
- Check logs in terminal for error details

---

**Time to first execution: ~5 minutes** ⚡
