import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const STATUS_PATH = path.join(process.cwd(), "agent-config", "STATUS.json");

interface AgentStatus {
  name: string;
  status: "running" | "idle" | "error";
  task: string | null;
  startedAt: string | null;
}

interface HistoryEntry {
  agentId: string;
  name: string;
  task: string | null;
  status: string;
  startedAt: string | null;
  completedAt: string | null;
}

interface StatusJson {
  updatedAt: string;
  current: Record<string, AgentStatus>;
  history: HistoryEntry[];
}

export async function GET() {
  try {
    const statusRaw = fs.readFileSync(STATUS_PATH, "utf-8");
    const statusData = JSON.parse(statusRaw) as StatusJson;
    return NextResponse.json({
      updatedAt: statusData.updatedAt,
      current: statusData.current,
      history: statusData.history.slice(0, 20),
    });
  } catch {
    return NextResponse.json({ error: "ステータスの取得に失敗しました" }, { status: 500 });
  }
}
