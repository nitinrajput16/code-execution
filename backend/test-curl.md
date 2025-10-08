# 🧪 Testing Code Execution API with curl

Server is running at: **http://localhost:3000**

Available runtimes on your system:
- ✅ **Python 3.12.4**
- ✅ **Java 21**
- ❌ C++ (not installed)
- ❌ Go (not installed)
- ❌ C (not installed)

---

## 📋 Test Commands (Copy & Paste)

### 1. Health Check
```bash
curl http://localhost:3000/api/health
```

---

### 2. Get Available Languages
```bash
curl http://localhost:3000/api/languages
```

---

### 3. Get Runtime Information
```bash
curl http://localhost:3000/api/runtimes
```

---

### 4. Execute Python - Hello World
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"print('Hello from API!')\"}"
```

---

### 5. Execute Python - With Input
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"name = input('Enter name: ')\nprint(f'Hello, {name}!')\",\"input\":\"Alice\"}"
```

---

### 6. Execute Python - Math Operations
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"a = 10\nb = 20\nprint(f'Sum: {a + b}')\nprint(f'Product: {a * b}')\"}"
```

---

### 7. Execute Python - Loop Example
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"for i in range(1, 6):\n    print(f'Number: {i}')\"}"
```

---

### 8. Execute Python - List Operations
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"numbers = [1, 2, 3, 4, 5]\nprint('Numbers:', numbers)\nprint('Sum:', sum(numbers))\nprint('Max:', max(numbers))\"}"
```

---

### 9. Execute Java - Hello World
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"java\",\"code\":\"public class Main { public static void main(String[] args) { System.out.println(\\\"Hello from Java!\\\"); } }\"}"
```

---

### 10. Execute Java - With Input
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"java\",\"code\":\"import java.util.Scanner; public class Main { public static void main(String[] args) { Scanner sc = new Scanner(System.in); String name = sc.nextLine(); System.out.println(\\\"Hello, \\\" + name + \\\"!\\\"); } }\",\"input\":\"Bob\"}"
```

---

### 11. Execute Java - Math Operations
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"java\",\"code\":\"public class Main { public static void main(String[] args) { int a = 15, b = 25; System.out.println(\\\"Sum: \\\" + (a + b)); System.out.println(\\\"Product: \\\" + (a * b)); } }\"}"
```

---

### 12. Test Error Handling - Invalid Language
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"ruby\",\"code\":\"puts 'test'\"}"
```

---

### 13. Test Error Handling - Missing Code
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\"}"
```

---

### 14. Test Error Handling - Runtime Error
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"print(1/0)\"}"
```

---

### 15. Test Error Handling - Syntax Error
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"print('Hello'\"}"
```

---

### 16. Batch Execution - Multiple Programs
```bash
curl -X POST http://localhost:3000/api/execute/batch ^
  -H "Content-Type: application/json" ^
  -d "{\"programs\":[{\"language\":\"python\",\"code\":\"print('First')\"},{\"language\":\"python\",\"code\":\"print('Second')\"},{\"language\":\"java\",\"code\":\"public class Main { public static void main(String[] args) { System.out.println(\\\"Third\\\"); } }\"}]}"
```

---

### 17. Python - Fibonacci Sequence
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"def fib(n):\n    if n <= 1:\n        return n\n    return fib(n-1) + fib(n-2)\n\nfor i in range(10):\n    print(fib(i), end=' ')\"}"
```

---

### 18. Java - Fibonacci Sequence
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"java\",\"code\":\"public class Main { static int fib(int n) { if (n <= 1) return n; return fib(n-1) + fib(n-2); } public static void main(String[] args) { for(int i=0; i<10; i++) System.out.print(fib(i) + \\\" \\\"); } }\"}"
```

---

### 19. Python - Prime Number Check
```bash
curl -X POST http://localhost:3000/api/execute ^
  -H "Content-Type: application/json" ^
  -d "{\"language\":\"python\",\"code\":\"def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n %% i == 0:\n            return False\n    return True\n\nfor num in range(2, 20):\n    if is_prime(num):\n        print(num, end=' ')\"}"
```

---

### 20. Get API Documentation
```bash
curl http://localhost:3000/api/docs
```

---

## 🎯 Quick Test Script

Run all basic tests at once:

```bash
echo "Testing Health Check..."
curl http://localhost:3000/api/health
echo.
echo.

echo "Testing Available Languages..."
curl http://localhost:3000/api/languages
echo.
echo.

echo "Testing Python Execution..."
curl -X POST http://localhost:3000/api/execute -H "Content-Type: application/json" -d "{\"language\":\"python\",\"code\":\"print('Python works!')\"}"
echo.
echo.

echo "Testing Java Execution..."
curl -X POST http://localhost:3000/api/execute -H "Content-Type: application/json" -d "{\"language\":\"java\",\"code\":\"public class Main { public static void main(String[] args) { System.out.println(\\\"Java works!\\\"); } }\"}"
echo.
```

---

## 📊 Expected Response Format

### Success Response:
```json
{
  "success": true,
  "stdout": "Hello from API!\n",
  "stderr": "",
  "executionTime": 145,
  "language": "Python",
  "version": "Python 3.12.4"
}
```

### Error Response:
```json
{
  "success": false,
  "error": "Language 'ruby' is not supported",
  "availableLanguages": ["python", "cpp", "java", "go", "c"]
}
```

---

## 💡 Tips

1. **Line Breaks in curl**: Use `^` (Windows CMD) or `` ` `` (PowerShell) for multi-line commands
2. **Escaping Quotes**: Use `\"` inside JSON strings
3. **Testing in PowerShell**: Use `Invoke-RestMethod` for better JSON handling
4. **Pretty Print**: Pipe curl output through `| jq` if you have jq installed

---

## 🔧 Troubleshooting

**If curl is not found:**
```bash
# Windows: curl comes with Windows 10+
# Check if available:
curl --version

# Alternative: Use PowerShell's Invoke-RestMethod (see examples below)
```

**If connection refused:**
- Make sure server is running: `node app.js`
- Check the port: Server should show "http://localhost:3000"
- Check firewall settings

---

## 🚀 PowerShell Alternative Commands

### Execute Python Code:
```powershell
$body = @{
    language = "python"
    code = "print('Hello from PowerShell!')"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/execute" -Method Post -ContentType "application/json" -Body $body
```

### Execute Java Code:
```powershell
$body = @{
    language = "java"
    code = "public class Main { public static void main(String[] args) { System.out.println(`"Hello from Java!`"); } }"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/execute" -Method Post -ContentType "application/json" -Body $body
```

### Health Check:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/health" -Method Get
```

---

**🎉 Happy Testing!**
