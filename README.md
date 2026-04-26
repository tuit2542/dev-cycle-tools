# 🚀 FullCycleDev: The Intelligent Coding Assistant

FullCycleDev คือระบบ AI-Powered Coding Assistant ที่ออกแบบมาเพื่อช่วยเหลือนักพัฒนาในโลกของ Next.js 16 โดยเน้นความแม่นยำด้วยระบบ **Context-Awareness** ที่เข้าใจความสัมพันธ์ของโค้ดทั้งโปรเจค

---

## ✨ Key Features

### 1. 🧪 Context-Aware Test Generation
ไม่ใช่แค่การเขียนเทสสุ่มๆ แต่ Agent จะทำการ "สแกน" ไฟล์ที่เกี่ยวข้อง (Interfaces, Types, Utils) เพื่อนำมาประกอบการเขียนเทส ทำให้ได้ Mock Data ที่แม่นยำ 100%
- **Strict Typing:** บังคับใช้ TypeScript แบบเข้มงวด (No `any`).
- **Standard Frameworks:** รองรับ Jest และ React Testing Library.

### 2. 🔄 Development Cycle Agent
ช่วยดูแลวงจรการพัฒนาฟีเจอร์ใหม่หรือการแก้บั๊ก:
- **Strategy Plan:** วางแผนขั้นตอนการแก้ไขแบบ Step-by-Step.
- **Refined Implementation:** แนะนำโค้ดที่ต้องแก้ไขตามมาตรฐานสูงสุด.
- **Impact Assessment:** วิเคราะห์ผลกระทบที่อาจเกิดขึ้นกับส่วนอื่นๆ ของแอป.

### 3. 🛡️ Next.js 16 Best Practices
Agent ถูกฝังความรู้ด้าน Next.js 15/16 ล่าสุด:
- **Async API:** เตือนเรื่อง `await params`, `cookies()`, `headers()`.
- **RSC Boundaries:** ตรวจสอบความถูกต้องระหว่าง Server/Client Components.
- **Data Fetching:** แนะนำการใช้ `Suspense` และหลีกเลี่ยง Data Waterfall.

---

## 🛠️ Installation & Setup

### 1. Setup FullCycleDev Server
```bash
# Clone โปรเจค FullCycleDev
cd fullcycle-dev

# ติดตั้ง Dependencies
npm install

# ตั้งค่า Environment Variables (.env.local)
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here

# รัน Server
npm run dev
```

### 2. Connect to Your Work Project
คุณสามารถเชื่อมต่อโปรเจคงานของคุณเข้ากับ FullCycleDev Server ได้ง่ายๆ ผ่าน Script:

สร้างไฟล์ `gen-test.mjs` (สำหรับเขียนเทส) หรือ `dev-cycle.mjs` (สำหรับแก้โค้ด) ไว้ที่ Root ของโปรเจคงานของคุณ โดยส่งค่า `filePath` แบบ **Absolute Path** ไปยัง `http://localhost:3000/api/analyze`

---

## 📖 Usage Guide

### 🌐 Web Dashboard (localhost:3000)
1. **Dashboard Mode:** วางโค้ดที่ต้องการเขียนเทส ระบุ Path ของไฟล์ต้นฉบับ แล้วกด **"Generate & Save"** ระบบจะสร้างไฟล์ `.test.tsx` ให้ในโฟลเดอร์เดียวกับโค้ดทันที
2. **Dev Cycle Mode:** ระบุความต้องการ (เช่น "เพิ่มปุ่มลบ Task") ระบบจะวิเคราะห์และให้ Plan + Code ที่พร้อมใช้งาน

### 💻 CLI / Script Integration
รันผ่าน Terminal ในโปรเจคงานของคุณเพื่อความรวดเร็ว:

**สำหรับการเจนเทส:**
```bash
node gen-test.mjs "src/components/MyComponent.tsx"
```

**สำหรับโหมดพัฒนา:**
```bash
node dev-cycle.mjs "src/components/MyComponent.tsx" "เปลี่ยนเป็น Server Component"
```

---

## 🧩 Architecture

- **Orchestrator (AgentManager):** ตัวกลางที่ทำหน้าที่หา Project Root, Resolve Imports และรวบรวมบริบท (Context)
- **Workers:**
  - `TestWriterWorker`: ผู้เชี่ยวชาญด้านการเขียน Unit Test.
  - `DevCycleWorker`: ผู้เชี่ยวชาญด้าน Next.js 16 และการวางแผนฟีเจอร์.
- **API Engine:** ขับเคลื่อนด้วย `gemini-3-flash-preview` ผ่าน Vercel AI SDK.

---

## ⚠️ Important Notes
- ระบบจะพยายามค้นหาไฟล์ `.ts` หรือ `.tsx` ที่มีการ `import` อยู่ในโค้ดต้นฉบับโดยอัตโนมัติ เพื่อนำมาเป็นบริบท
- การเขียนไฟล์ลง Disk จะทำงานได้ทันทีหากคุณระบุ **Absolute Path** ของไฟล์ในเครื่องของคุณ

---

*Happy Coding with FullCycleDev!* 🚀
