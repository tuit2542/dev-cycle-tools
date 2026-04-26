import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
    try {
        const { code, filePath } = await req.json();

        if (!code || !filePath) {
            return NextResponse.json({ error: "Missing code or filePath" }, { status: 400 });
        }

        const absolutePath = path.isAbsolute(filePath)
            ? filePath
            : path.resolve(process.cwd(), filePath);

        if (!fs.existsSync(absolutePath)) {
            return NextResponse.json({ error: "File not found" }, { status: 404 });
        }

        // เขียนทับไฟล์เดิม
        fs.writeFileSync(absolutePath, code, "utf8");

        return NextResponse.json({ success: true, path: absolutePath });
    } catch (error) {
        console.error("Apply Error:", error);
        return NextResponse.json({ error: "Failed to apply changes" }, { status: 500 });
    }
}
