import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST() {
  try {
    const historyPath = path.resolve(process.cwd(), "history.json");
    if (fs.existsSync(historyPath)) {
      fs.writeFileSync(historyPath, JSON.stringify([], null, 2));
    }
    return NextResponse.json({ success: true, message: "History cleared successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to clear history" }, { status: 500 });
  }
}
