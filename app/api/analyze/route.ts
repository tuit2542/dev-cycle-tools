// src/app/api/analyze/route.ts
import { NextResponse } from "next/server";
import { AgentManager } from "@/services/agents/orchestrator";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
    try {
        const { code, filePath, mode, requirement, modelId, agentStatus } = await req.json();
        const manager = new AgentManager();
        const report = await manager.processRequest(code, filePath, mode, requirement, modelId, agentStatus);

        // ถ้ามีการส่ง filePath มา ให้สร้างไฟล์เทสให้เลย
        if (filePath && report.testCode) {
            // ปรับให้รองรับทั้ง absolute path จากโปรเจคอื่น และ relative path ในตัวมันเอง
            const absolutePath = path.isAbsolute(filePath)
                ? filePath
                : path.resolve(process.cwd(), filePath);

            const dir = path.dirname(absolutePath);
            const ext = path.extname(absolutePath);
            const baseName = path.basename(absolutePath, ext);

            const testFileName = `${baseName}.test${ext}`;
            const testPath = path.join(dir, testFileName);

            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            fs.writeFileSync(testPath, report.testCode);
            (report as any).savedPath = testPath;
        }

        return NextResponse.json(report);
    } catch (error: any) {
        console.error("API Error:", error);
        return NextResponse.json({ 
            error: "Failed to process request",
            details: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}