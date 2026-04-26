import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const historyPath = path.resolve(process.cwd(), "history.json");
    if (fs.existsSync(historyPath)) {
      const history = JSON.parse(fs.readFileSync(historyPath, "utf8"));
      return NextResponse.json(history);
    }
    return NextResponse.json([]);
  } catch (err) {
    return NextResponse.json({ error: "Failed to load history" }, { status: 500 });
  }
}
