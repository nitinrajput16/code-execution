# 📚 Code Examples Collection

Ready-to-use code examples for all supported languages.

---

## Python Examples

### Example 1: Hello World
```json
{
  "language": "python",
  "code": "print('Hello, World!')",
  "input": ""
}
```

### Example 2: Input/Output
```json
{
  "language": "python",
  "code": "name = input('Enter name: ')\nage = int(input('Enter age: '))\nprint(f'{name} is {age} years old')",
  "input": "Alice\n25"
}
```

### Example 3: List Operations
```json
{
  "language": "python",
  "code": "numbers = [1, 2, 3, 4, 5]\nprint('Sum:', sum(numbers))\nprint('Average:', sum(numbers) / len(numbers))\nprint('Max:', max(numbers))",
  "input": ""
}
```

### Example 4: File-like Input
```json
{
  "language": "python",
  "code": "n = int(input())\nfor i in range(1, n + 1):\n    print(i * i)",
  "input": "5"
}
```

### Example 5: Dictionary Operations
```json
{
  "language": "python",
  "code": "data = {'Python': 1991, 'Java': 1995, 'C++': 1985}\nfor lang, year in sorted(data.items()):\n    print(f'{lang}: {year}')",
  "input": ""
}
```

---

## C++ Examples

### Example 1: Hello World
```json
{
  "language": "cpp",
  "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, World!\" << endl;\n    return 0;\n}",
  "input": ""
}
```

### Example 2: Input/Output
```json
{
  "language": "cpp",
  "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << \"Sum: \" << (a + b) << endl;\n    cout << \"Product: \" << (a * b) << endl;\n    return 0;\n}",
  "input": "10 20"
}
```

### Example 3: Vectors
```json
{
  "language": "cpp",
  "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 2, 3, 4, 5};\n    int sum = 0;\n    for(int n : nums) sum += n;\n    cout << \"Sum: \" << sum << endl;\n    return 0;\n}",
  "input": ""
}
```

### Example 4: String Operations
```json
{
  "language": "cpp",
  "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    getline(cin, name);\n    cout << \"Hello, \" << name << \"!\" << endl;\n    cout << \"Length: \" << name.length() << endl;\n    return 0;\n}",
  "input": "World"
}
```

### Example 5: Loops and Arrays
```json
{
  "language": "cpp",
  "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    for(int i = 1; i <= n; i++) {\n        cout << i * i << \" \";\n    }\n    cout << endl;\n    return 0;\n}",
  "input": "5"
}
```

---

## Java Examples

### Example 1: Hello World
```json
{
  "language": "java",
  "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}",
  "input": ""
}
```

### Example 2: Input/Output
```json
{
  "language": "java",
  "code": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.nextLine();\n        int age = sc.nextInt();\n        System.out.println(name + \" is \" + age + \" years old\");\n    }\n}",
  "input": "Alice\n25"
}
```

### Example 3: Arrays
```json
{
  "language": "java",
  "code": "public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3, 4, 5};\n        int sum = 0;\n        for(int n : numbers) sum += n;\n        System.out.println(\"Sum: \" + sum);\n        System.out.println(\"Average: \" + (sum / (double)numbers.length));\n    }\n}",
  "input": ""
}
```

### Example 4: String Manipulation
```json
{
  "language": "java",
  "code": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String text = sc.nextLine();\n        System.out.println(\"Uppercase: \" + text.toUpperCase());\n        System.out.println(\"Lowercase: \" + text.toLowerCase());\n        System.out.println(\"Length: \" + text.length());\n    }\n}",
  "input": "Hello World"
}
```

### Example 5: Loops
```json
{
  "language": "java",
  "code": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        for(int i = 1; i <= n; i++) {\n            System.out.print((i * i) + \" \");\n        }\n        System.out.println();\n    }\n}",
  "input": "5"
}
```

---

## Go Examples

### Example 1: Hello World
```json
{
  "language": "go",
  "code": "package main\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, World!\")\n}",
  "input": ""
}
```

### Example 2: Input/Output
```json
{
  "language": "go",
  "code": "package main\nimport \"fmt\"\n\nfunc main() {\n    var name string\n    var age int\n    fmt.Scan(&name, &age)\n    fmt.Printf(\"%s is %d years old\\n\", name, age)\n}",
  "input": "Alice 25"
}
```

### Example 3: Slices
```json
{
  "language": "go",
  "code": "package main\nimport \"fmt\"\n\nfunc main() {\n    numbers := []int{1, 2, 3, 4, 5}\n    sum := 0\n    for _, n := range numbers {\n        sum += n\n    }\n    fmt.Println(\"Sum:\", sum)\n}",
  "input": ""
}
```

### Example 4: String Operations
```json
{
  "language": "go",
  "code": "package main\nimport (\n    \"fmt\"\n    \"strings\"\n)\n\nfunc main() {\n    var text string\n    fmt.Scan(&text)\n    fmt.Println(\"Upper:\", strings.ToUpper(text))\n    fmt.Println(\"Lower:\", strings.ToLower(text))\n    fmt.Println(\"Length:\", len(text))\n}",
  "input": "Hello"
}
```

### Example 5: Loops
```json
{
  "language": "go",
  "code": "package main\nimport \"fmt\"\n\nfunc main() {\n    var n int\n    fmt.Scan(&n)\n    for i := 1; i <= n; i++ {\n        fmt.Printf(\"%d \", i*i)\n    }\n    fmt.Println()\n}",
  "input": "5"
}
```

---

## C Examples

### Example 1: Hello World
```json
{
  "language": "c",
  "code": "#include <stdio.h>\n\nint main() {\n    printf(\"Hello, World!\\n\");\n    return 0;\n}",
  "input": ""
}
```

### Example 2: Input/Output
```json
{
  "language": "c",
  "code": "#include <stdio.h>\n\nint main() {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"Sum: %d\\n\", a + b);\n    printf(\"Product: %d\\n\", a * b);\n    return 0;\n}",
  "input": "10 20"
}
```

### Example 3: Arrays
```json
{
  "language": "c",
  "code": "#include <stdio.h>\n\nint main() {\n    int numbers[] = {1, 2, 3, 4, 5};\n    int sum = 0;\n    int size = sizeof(numbers) / sizeof(numbers[0]);\n    \n    for(int i = 0; i < size; i++) {\n        sum += numbers[i];\n    }\n    \n    printf(\"Sum: %d\\n\", sum);\n    printf(\"Average: %.2f\\n\", sum / (float)size);\n    return 0;\n}",
  "input": ""
}
```

### Example 4: String Operations
```json
{
  "language": "c",
  "code": "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char text[100];\n    scanf(\"%s\", text);\n    printf(\"Length: %lu\\n\", strlen(text));\n    printf(\"Text: %s\\n\", text);\n    return 0;\n}",
  "input": "Hello"
}
```

### Example 5: Loops
```json
{
  "language": "c",
  "code": "#include <stdio.h>\n\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    for(int i = 1; i <= n; i++) {\n        printf(\"%d \", i * i);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
  "input": "5"
}
```

---

## 🔥 Advanced Examples

### Fibonacci (Python)
```json
{
  "language": "python",
  "code": "def fib(n):\n    if n <= 1:\n        return n\n    return fib(n-1) + fib(n-2)\n\nn = int(input())\nfor i in range(n):\n    print(fib(i), end=' ')\nprint()",
  "input": "10"
}
```

### Bubble Sort (C++)
```json
{
  "language": "cpp",
  "code": "#include <iostream>\nusing namespace std;\n\nvoid bubbleSort(int arr[], int n) {\n    for(int i = 0; i < n-1; i++) {\n        for(int j = 0; j < n-i-1; j++) {\n            if(arr[j] > arr[j+1]) {\n                swap(arr[j], arr[j+1]);\n            }\n        }\n    }\n}\n\nint main() {\n    int arr[] = {64, 34, 25, 12, 22, 11, 90};\n    int n = sizeof(arr)/sizeof(arr[0]);\n    bubbleSort(arr, n);\n    for(int i = 0; i < n; i++)\n        cout << arr[i] << \" \";\n    cout << endl;\n    return 0;\n}",
  "input": ""
}
```

### Palindrome Checker (Java)
```json
{
  "language": "java",
  "code": "import java.util.Scanner;\n\npublic class Main {\n    public static boolean isPalindrome(String str) {\n        int left = 0, right = str.length() - 1;\n        while(left < right) {\n            if(str.charAt(left) != str.charAt(right))\n                return false;\n            left++;\n            right--;\n        }\n        return true;\n    }\n    \n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String text = sc.nextLine();\n        System.out.println(isPalindrome(text) ? \"Palindrome\" : \"Not Palindrome\");\n    }\n}",
  "input": "racecar"
}
```

### Prime Numbers (Go)
```json
{
  "language": "go",
  "code": "package main\nimport \"fmt\"\n\nfunc isPrime(n int) bool {\n    if n <= 1 {\n        return false\n    }\n    for i := 2; i*i <= n; i++ {\n        if n%i == 0 {\n            return false\n        }\n    }\n    return true\n}\n\nfunc main() {\n    var n int\n    fmt.Scan(&n)\n    for i := 2; i <= n; i++ {\n        if isPrime(i) {\n            fmt.Printf(\"%d \", i)\n        }\n    }\n    fmt.Println()\n}",
  "input": "20"
}
```

### Factorial (C)
```json
{
  "language": "c",
  "code": "#include <stdio.h>\n\nlong long factorial(int n) {\n    if(n == 0 || n == 1)\n        return 1;\n    return n * factorial(n - 1);\n}\n\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    printf(\"Factorial of %d = %lld\\n\", n, factorial(n));\n    return 0;\n}",
  "input": "10"
}
```

---

## 🚀 Testing These Examples

### Using cURL (Windows PowerShell)
```powershell
$body = @{
    language = "python"
    code = "print('Hello, World!')"
    input = ""
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/execute" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body
```

### Using JavaScript
```javascript
async function testExample(example) {
    const response = await fetch('http://localhost:3000/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(example)
    });
    return await response.json();
}

// Test Python Hello World
const result = await testExample({
    language: 'python',
    code: "print('Hello, World!')",
    input: ''
});

console.log(result.stdout);
```

---

## 💡 Tips

1. **Escape Special Characters**: Use `\n` for newlines in JSON
2. **Test Locally First**: Use the test script: `npm test`
3. **Check Syntax**: Ensure code compiles/runs locally before API testing
4. **Input Format**: Match expected input format (space-separated, line-separated, etc.)
5. **Output Comparison**: Compare `stdout` for expected results

---

**Happy Coding! 🎉**

Use these examples as templates for your own programs!
