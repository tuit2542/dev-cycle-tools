import { NextResponse } from "next/server";
import { SkillManager } from "@/services/agents/SkillManager";

export async function GET() {
  try {
    const manager = new SkillManager();
    const skills = await manager.getAvailableSkills();
    return NextResponse.json(skills);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch skills" }, { status: 500 });
  }
}
