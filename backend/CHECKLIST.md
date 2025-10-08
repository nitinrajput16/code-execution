# ✅ Getting Started Checklist

Follow this checklist to get your Code Execution API running in 10 minutes!

---

## 📋 Pre-Setup Checklist

### Required
- [ ] **Node.js installed** (v14+)
  ```bash
  node --version  # Should show v14+ or higher
  ```

### Optional (Install based on languages you want)
- [ ] **Python installed** (for Python support)
  ```bash
  python --version  # or python3 --version
  ```

- [ ] **GCC/MinGW installed** (for C/C++ support)
  ```bash
  gcc --version
  g++ --version
  ```

- [ ] **Java JDK installed** (for Java support)
  ```bash
  java -version
  javac -version
  ```

- [ ] **Go installed** (for Go support)
  ```bash
  go version
  ```

---

## 🚀 Setup Steps

### Step 1: Navigate to Backend Directory
```bash
cd C:\Users\singh\OneDrive\Desktop\judgeapi\backend
```
- [ ] Command executed successfully

### Step 2: Install Node.js Dependencies
```bash
npm install
```
Expected output: `added 50 packages`

- [ ] Dependencies installed without errors
- [ ] `node_modules/` folder created

### Step 3: Run Test Suite
```bash
npm test
```
Expected output: Test results showing which languages work

- [ ] Tests executed
- [ ] At least 1 language passing (if you have Python/any runtime installed)

### Step 4: Start the API Server
```bash
npm start
```
Expected output:
```
╔════════════════════════════════════════════════════════╗
║       Code Execution API v1.0.0                        ║
╠════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:3000              ║
...
```

- [ ] Server started without errors
- [ ] Server listening on port 3000
- [ ] Runtime status displayed

### Step 5: Test Health Endpoint
Open new terminal/PowerShell:
```powershell
Invoke-RestMethod http://localhost:3000/api/health | ConvertTo-Json
```

- [ ] Received JSON response
- [ ] Shows API status: "online"
- [ ] Lists available runtimes

### Step 6: Execute First Code
```powershell
$body = @{
    language = "python"
    code = "print('Hello from API!')"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3000/api/execute -Method Post -ContentType "application/json" -Body $body
```

- [ ] Received success response
- [ ] Output shows: "Hello from API!"

---

## 🔍 Verification Checklist

### API Endpoints Working
- [ ] `GET http://localhost:3000/` - Shows API info
- [ ] `GET http://localhost:3000/api/health` - Shows health status
- [ ] `GET http://localhost:3000/api/languages` - Lists languages
- [ ] `GET http://localhost:3000/api/docs` - Shows documentation
- [ ] `POST http://localhost:3000/api/execute` - Executes code

### Language Support (Test What You Have Installed)
- [ ] **Python** - `{"language":"python","code":"print(2+2)"}`
- [ ] **C++** - `{"language":"cpp","code":"#include <iostream>..."}`
- [ ] **Java** - `{"language":"java","code":"public class Main..."}`
- [ ] **Go** - `{"language":"go","code":"package main..."}`
- [ ] **C** - `{"language":"c","code":"#include <stdio.h>..."}`

### Features Working
- [ ] Code execution completes
- [ ] Stdout captured correctly
- [ ] Stdin works (test with input parameter)
- [ ] Errors reported properly
- [ ] Execution time reported
- [ ] Compilation errors detected (for C++/Java/Go/C)

---

## 🐛 Troubleshooting Checklist

### Problem: "Cannot find module 'express'"
- [ ] Run `npm install` in backend directory
- [ ] Check `node_modules/` folder exists

### Problem: "Python Runtime Not Found"
- [ ] Python installed? Check: `python --version`
- [ ] Python in PATH? Restart terminal after installation
- [ ] Try both `python` and `python3` commands

### Problem: "Port 3000 already in use"
- [ ] Check what's using port 3000:
  ```bash
  netstat -ano | findstr :3000
  ```
- [ ] Kill the process or change port in `app.js`

### Problem: "npm not found"
- [ ] Node.js installed correctly?
- [ ] Restart terminal after Node.js installation
- [ ] Check: `node --version` and `npm --version`

### Problem: "EACCES permission denied"
- [ ] Run terminal as Administrator
- [ ] Check folder permissions

### Problem: Tests show "Runtime Not Found"
- [ ] That's OK! It means that language isn't installed
- [ ] Install the language you want to support
- [ ] Restart terminal
- [ ] Run tests again

---

## 📚 Documentation Checklist

### Read These Files
- [ ] `README.md` - Full API documentation
- [ ] `QUICKSTART.md` - 5-minute setup guide
- [ ] `EXAMPLES.md` - 30+ code examples
- [ ] `SUMMARY.md` - Project overview
- [ ] `STRUCTURE.md` - File structure explanation

### Understand These Concepts
- [ ] How to make API requests
- [ ] Request/response format
- [ ] Supported languages
- [ ] Error handling
- [ ] Security features
- [ ] Timeout behavior

---

## 🎯 Integration Checklist

### For Frontend Integration
- [ ] API is running on `http://localhost:3000`
- [ ] CORS is enabled (works from any domain)
- [ ] JSON request/response format understood
- [ ] Error handling implemented
- [ ] Loading states handled

### For Production Deployment
- [ ] PM2 or process manager chosen
- [ ] Environment variables configured
- [ ] Monitoring set up
- [ ] Logs configured
- [ ] Rate limiting considered
- [ ] Authentication considered (optional)

---

## ✅ Success Criteria

You're ready to go when:

- [x] API server starts without errors
- [x] At least 1 language runtime working
- [x] Health check returns successful response
- [x] Can execute code and get output
- [x] Understood API endpoints
- [x] Read documentation files

---

## 🎉 Final Check

### Quick Test Script
Create `quick-test.js`:
```javascript
const axios = require('axios');

async function test() {
    try {
        // Test health
        const health = await axios.get('http://localhost:3000/api/health');
        console.log('✅ Health check passed');
        
        // Test Python
        const result = await axios.post('http://localhost:3000/api/execute', {
            language: 'python',
            code: 'print("API is working!")'
        });
        console.log('✅ Code execution works');
        console.log('Output:', result.data.stdout);
        
        console.log('\n🎉 Everything is working!');
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

test();
```

Run it:
```bash
node quick-test.js
```

Expected output:
```
✅ Health check passed
✅ Code execution works
Output: API is working!

🎉 Everything is working!
```

---

## 📞 Getting Help

### Issues? Check:
1. **Logs in terminal** - Server shows all requests/errors
2. **README.md** - Complete documentation
3. **QUICKSTART.md** - Setup troubleshooting
4. **test.js output** - Shows which runtimes work

### Common Fixes:
- **Restart terminal** after installing runtimes
- **Run as Administrator** if permission errors
- **Check firewall** if connection refused
- **Verify PATH** for compilers/interpreters

---

## 🚀 You're Done When...

✅ Server starts and shows runtime status  
✅ Can visit http://localhost:3000/api/health  
✅ Can execute code successfully  
✅ Understand request/response format  
✅ Know which languages you have available  

---

## 🎓 Next Steps After Setup

1. **Try Examples**: Test all examples from `EXAMPLES.md`
2. **Read API Docs**: Visit http://localhost:3000/api/docs
3. **Integrate**: Add to your frontend/application
4. **Customize**: Adjust timeout, add languages, etc.
5. **Deploy**: Follow production deployment guide

---

**⏱️ Total Setup Time: 5-10 minutes**

**🎉 Congratulations! Your Code Execution API is ready to use!**

---

## 📊 Progress Tracker

Mark your progress:

```
Day 1: Setup & Installation
├── [✓] Install Node.js
├── [✓] Install language runtimes
├── [✓] npm install
├── [✓] npm test
├── [✓] npm start
└── [✓] First successful execution

Day 2: Testing & Understanding
├── [ ] Test all endpoints
├── [ ] Try different languages
├── [ ] Test with input/output
├── [ ] Understand error handling
└── [ ] Read all documentation

Day 3: Integration
├── [ ] Integrate into your app
├── [ ] Add frontend UI
├── [ ] Handle loading states
├── [ ] Implement error display
└── [ ] Test end-to-end

Day 4: Production
├── [ ] Set up PM2
├── [ ] Configure monitoring
├── [ ] Deploy to server
├── [ ] Set up domain
└── [ ] Launch!
```

**Save this checklist and mark items as you complete them!**
