import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const BASE = path.join(process.cwd(), "agent-config");

const CONFIG_FILES: Record<string, { title: string; filePath: string }> = {
  "shared-claude":        { title: "Agent Team Charter",   filePath: "CLAUDE.md" },
  "shared-learnings":     { title: "Learnings",            filePath: "LEARNINGS.md" },
  "shared-operations":    { title: "Operations",           filePath: "OPERATIONS.md" },
  "shared-finances":      { title: "Finances",             filePath: "FINANCES.md" },
  "role-ceo":             { title: "AI CEO",               filePath: "ceo/CLAUDE.md" },
  "role-cos":             { title: "Chief of Staff",       filePath: "chief-of-staff/CLAUDE.md" },
  "role-dev":             { title: "Dev Swarm Lead",       filePath: "dev/CLAUDE.md" },
  "role-frontend":        { title: "Frontend",             filePath: "dev/frontend/CLAUDE.md" },
  "role-backend":         { title: "Backend",              filePath: "dev/backend/CLAUDE.md" },
  "role-devops":          { title: "DevOps",               filePath: "dev/devops/CLAUDE.md" },
  "role-business":        { title: "Business Swarm Lead",  filePath: "business/CLAUDE.md" },
  "role-marketing":       { title: "Marketing",            filePath: "business/marketing/CLAUDE.md" },
  "role-finance":         { title: "Finance",              filePath: "business/finance/CLAUDE.md" },
  "role-content":         { title: "Content",              filePath: "business/content/CLAUDE.md" },
  "role-review":          { title: "Review Swarm Lead",    filePath: "review/CLAUDE.md" },
  "role-review-code":     { title: "Code Review",          filePath: "review/code/CLAUDE.md" },
  "role-review-security": { title: "Security Review",      filePath: "review/security/CLAUDE.md" },
  "role-research":        { title: "Research Agent",       filePath: "research/CLAUDE.md" },
};

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key");

  if (!key || !(key in CONFIG_FILES)) {
    return NextResponse.json({ error: "Invalid key" }, { status: 400 });
  }

  const { title, filePath } = CONFIG_FILES[key];
  const fullPath = path.join(BASE, filePath);

  try {
    const content = fs.readFileSync(fullPath, "utf-8");
    return NextResponse.json({ key, title, content });
  } catch {
    return NextResponse.json({ error: "ファイルの読み込みに失敗しました" }, { status: 500 });
  }
}
