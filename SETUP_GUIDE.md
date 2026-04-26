# 🛠️ FullCycleDev Client Setup Guide

คู่มือนี้จะช่วยให้คุณนำความสามารถของ **FullCycleDev Agents** ไปใช้กับโปรเจคงานอื่นๆ ของคุณได้อย่างรวดเร็ว

---

## 1. เพิ่ม Script ชุดคำสั่งไปยังโปรเจคงานของคุณ
คัดลอกไฟล์ `.mjs` ทั้งสองนี้ไปวางไว้ที่โฟลเดอร์ Root ของโปรเจคงาน

### 🧪 ไฟล์ `gen-test.mjs`
ใช้สำหรับส่งไฟล์ไปให้ Agent เขียนเทสให้โดยอัตโนมัติ

```javascript
import fs from 'fs';
import path from 'path';

const FULLCYCLE_URL = 'http://localhost:3000/api/analyze';
const filePath = process.argv[2];

if (!filePath) {
  console.error("❌ กรุณาระบุไฟล์ที่ต้องการเทส: node gen-test.mjs path/to/file.tsx");
  process.exit(1);
}

async function generate() {
  const absolutePath = path.resolve(filePath);
  const code = fs.readFileSync(absolutePath, 'utf8');

  console.log(`📡 Sending ${path.basename(absolutePath)} to FullCycleDev...`);
  
  try {
    const response = await fetch(FULLCYCLE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        code, 
        filePath: absolutePath, 
        mode: "test",
        modelId: "gemini-3-flash-preview"
      })
    });

    const data = await response.json();
    console.log(`✅ สำเร็จ! ไฟล์เทสถูกสร้างไว้ที่: ${data.savedPath}`);
  } catch (err) {
    console.error("❌ ติดต่อ FullCycleDev Server ไม่ได้ (ลืมรัน npm run dev หรือเปล่า?)");
  }
}

generate();
```

### 🛠️ ไฟล์ `dev-cycle.mjs`
ใช้สำหรับส่งไฟล์ไปให้ Agent ช่วยวางแผนแก้ไขหรือเพิ่มฟีเจอร์ (รองรับ Interactive Loop)

```javascript
import fs from 'fs';
import path from 'path';
import readline from 'readline';

const FULLCYCLE_URL = 'http://localhost:3000/api/analyze';
const filePath = process.argv[2];
let currentRequirement = process.argv[3] || "Optimize the code";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

if (!filePath) {
  console.error("❌ กรุณาระบุไฟล์: node dev-cycle.mjs path/to/file.tsx \"ความต้องการ\"");
  process.exit(1);
}

async function runDev(codeToProcess, requirement) {
  const absolutePath = path.resolve(filePath);
  
  console.log(`\n📡 Analyzing with requirement: "${requirement}"...`);
  
  try {
    const response = await fetch(FULLCYCLE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        code: codeToProcess, 
        filePath: absolutePath, 
        mode: "dev", 
        requirement,
        modelId: "gemini-3-flash-preview"
      })
    });

    const data = await response.json();
    console.log(`✅ วิเคราะห์สำเร็จ!`);
    console.log(`--------------------------------------------------`);
    console.log(`📝 PLAN: ${data.strategyPlan.slice(0, 200)}...`);
    console.log(`--------------------------------------------------`);
    console.log(`💡 ดูโค้ดเต็มๆ และผลกระทบได้ที่: http://localhost:3000/history`);
    
    rl.question('\n✅ Apply changes to file? (y/n) หรือใส่ Feedback เพื่อแก้ต่อ: ', async (input) => {
      const choice = input.trim().toLowerCase();
      
      if (choice === 'y') {
        // เขียนทับไฟล์เดิมในเครื่องของคุณ
        fs.writeFileSync(absolutePath, data.suggestedCode, 'utf8');
        console.log(`\n🚀 [AGENT] Applied changes to: ${path.basename(absolutePath)}`);
        rl.close();
      } else if (choice === 'n' || !choice) {
        console.log("👋 จบการทำงาน (ไม่ได้เขียนไฟล์)");
        rl.close();
      } else {
        // วนลูปโดยใช้โค้ดที่ AI เพิ่งเจนมาให้ล่าสุดเป็นตัวตั้งต้น
        await runDev(data.suggestedCode, `REFINEMENT: ${input}`);
      }
    });

  } catch (err) {
    console.error("❌ ติดต่อ FullCycleDev Server ไม่ได้");
    rl.close();
  }
}

// เริ่มต้นรันครั้งแรก
const absolutePath = path.resolve(filePath);
let initialCode = "";

if (fs.existsSync(absolutePath)) {
  const stats = fs.lstatSync(absolutePath);
  if (stats.isFile()) {
    initialCode = fs.readFileSync(absolutePath, 'utf8');
  } else if (stats.isDirectory()) {
    console.log(`📂 [INFO] Working with directory: ${path.basename(absolutePath)}`);
    initialCode = "// NEW FILE REQUEST IN DIRECTORY: " + absolutePath;
  }
}

runDev(initialCode, currentRequirement);
```

---

## 2. อัปเดต `package.json`
เพิ่มคำสั่งลัดเพื่อให้รันได้ง่ายขึ้น:

```json
{
  "scripts": {
    "test:gen": "node gen-test.mjs",
    "dev:agent": "node dev-cycle.mjs"
  }
}
```

---

## 3. ติดตั้ง Dependencies ในโปรเจคงาน
เพื่อให้รันโค้ดเทสที่ Agent เจนออกมาได้ทันที:

```bash
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest
```

---

## 🚀 วิธีการใช้งาน

1.  **รัน FullCycleDev Server:** ในโฟลเดอร์ `fullcycle-dev` รัน `npm run dev`
2.  **รันคำสั่งจากโปรเจคงาน:**
    -   `npm run test:gen -- "src/components/MyUI.tsx"` (เพื่อสร้างไฟล์เทส)
    -   `npm run dev:agent -- "src/lib/utils.ts" "ทำเป็น async function"` (เพื่อวางแผนแก้ไข)

---
*FullCycleDev Agents - Empowering your Next.js development.*
