"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw, Zap, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

// ─── 型定義 ───────────────────────────────────────────────
interface AgentStatus {
  name: string;
  status: "running" | "idle" | "error";
  task: string | null;
  startedAt: string | null;
}

interface StatusData {
  updatedAt: string;
  current: Record<string, AgentStatus>;
}

interface ConfigFile {
  key: string;
  title: string;
  filePath: string;
}

interface ConfigContent {
  key: string;
  title: string;
  content: string;
}

// ─── 設定ファイル定義 ──────────────────────────────────────
const SHARED_FILES: ConfigFile[] = [
  { key: "shared-claude",     title: "Agent Team Charter", filePath: "agent-config/CLAUDE.md" },
  { key: "shared-learnings",  title: "Learnings",          filePath: "agent-config/LEARNINGS.md" },
  { key: "shared-operations", title: "Operations",         filePath: "agent-config/OPERATIONS.md" },
  { key: "shared-finances",   title: "Finances",           filePath: "agent-config/FINANCES.md" },
];

interface RoleGroup {
  label: string;
  color: string;
  files: ConfigFile[];
}

const ROLE_GROUPS: RoleGroup[] = [
  {
    label: "経営・参謀",
    color: "purple",
    files: [
      { key: "role-ceo", title: "AI CEO",        filePath: "agent-config/ceo/CLAUDE.md" },
      { key: "role-cos", title: "Chief of Staff", filePath: "agent-config/chief-of-staff/CLAUDE.md" },
    ],
  },
  {
    label: "Dev Swarm",
    color: "green",
    files: [
      { key: "role-dev",      title: "Dev Lead",  filePath: "agent-config/dev/CLAUDE.md" },
      { key: "role-frontend", title: "Frontend",  filePath: "agent-config/dev/frontend/CLAUDE.md" },
      { key: "role-backend",  title: "Backend",   filePath: "agent-config/dev/backend/CLAUDE.md" },
      { key: "role-devops",   title: "DevOps",    filePath: "agent-config/dev/devops/CLAUDE.md" },
    ],
  },
  {
    label: "Business Swarm",
    color: "orange",
    files: [
      { key: "role-business",  title: "Business Lead", filePath: "agent-config/business/CLAUDE.md" },
      { key: "role-marketing", title: "Marketing",     filePath: "agent-config/business/marketing/CLAUDE.md" },
      { key: "role-finance",   title: "Finance",       filePath: "agent-config/business/finance/CLAUDE.md" },
      { key: "role-content",   title: "Content",       filePath: "agent-config/business/content/CLAUDE.md" },
    ],
  },
  {
    label: "Review Swarm",
    color: "red",
    files: [
      { key: "role-review",            title: "Review Lead",     filePath: "agent-config/review/CLAUDE.md" },
      { key: "role-review-code",       title: "Code Review",     filePath: "agent-config/review/code/CLAUDE.md" },
      { key: "role-review-security",   title: "Security Review", filePath: "agent-config/review/security/CLAUDE.md" },
    ],
  },
  {
    label: "Research",
    color: "teal",
    files: [
      { key: "role-research", title: "Research Agent", filePath: "agent-config/research/CLAUDE.md" },
    ],
  },
];

const HIERARCHY = [
  { id: "ceo",            layer: "経営",          color: "purple", agents: [{ id: "ceo",             label: "AI CEO",          role: "戦略・意思決定" }] },
  { id: "cos",            layer: "参謀",          color: "blue",   agents: [{ id: "cos",             label: "Chief of Staff",  role: "タスク調整・委任" }] },
  { id: "dev-swarm",      layer: "Dev Swarm",     color: "green",  agents: [
    { id: "dev",      label: "Dev Lead",  role: "開発統括" },
    { id: "frontend", label: "Frontend",  role: "UI実装" },
    { id: "backend",  label: "Backend",   role: "API実装" },
    { id: "devops",   label: "DevOps",    role: "インフラ" },
  ]},
  { id: "business-swarm", layer: "Business Swarm", color: "orange", agents: [
    { id: "marketing", label: "Marketing", role: "集客・販促" },
    { id: "finance",   label: "Finance",   role: "財務・コスト" },
    { id: "content",   label: "Content",   role: "コンテンツ制作" },
  ]},
  { id: "review-swarm",   layer: "Review Swarm",  color: "red",    agents: [
    { id: "review",          label: "Review Lead",     role: "品質統括" },
    { id: "review-code",     label: "Code Review",     role: "コードレビュー" },
    { id: "review-security", label: "Security Review", role: "セキュリティ" },
  ]},
  { id: "research",       layer: "Research",      color: "teal",   agents: [{ id: "research", label: "Research Agent", role: "市場・技術調査" }] },
];

const COLOR_MAP: Record<string, string> = {
  purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
  blue:   "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  green:  "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800",
  orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
  red:    "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800",
  teal:   "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800",
};

function formatRelative(iso: string | null): string {
  if (!iso) return "-";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  const hour = Math.floor(diff / 3600000);
  const day = Math.floor(diff / 86400000);
  if (min < 1) return "たった今";
  if (min < 60) return `${min}分前`;
  if (hour < 24) return `${hour}時間前`;
  return `${day}日前`;
}

function StatusDot({ status }: { status: "running" | "idle" | "error" }) {
  if (status === "running") return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
    </span>
  );
  if (status === "error") return <span className="h-2.5 w-2.5 rounded-full bg-red-500 inline-block" />;
  return <span className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-600 inline-block" />;
}

function ConfigModal({ config, loading, onClose }: { config: ConfigContent | null; loading: boolean; onClose: () => void }) {
  const allFiles = [...SHARED_FILES, ...ROLE_GROUPS.flatMap((g) => g.files)];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl w-full max-w-3xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <div>
            <div className="text-base font-semibold text-gray-900 dark:text-white">{config?.title ?? "読み込み中..."}</div>
            {config && <div className="text-xs text-gray-400 mt-0.5 font-mono">{allFiles.find((f) => f.key === config.key)?.filePath ?? ""}</div>}
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}><X className="w-4 h-4" /></Button>
        </div>
        <div className="overflow-y-auto" style={{ maxHeight: "60vh" }}>
          {loading
            ? <div className="p-8 flex justify-center"><div className="h-5 w-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" /></div>
            : <pre className="p-5 text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{config?.content}</pre>
          }
        </div>
      </div>
    </div>
  );
}

export default function AgentsPage() {
  const [data, setData] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetched, setLastFetched] = useState<Date | null>(null);
  const [modalConfig, setModalConfig] = useState<ConfigContent | null>(null);
  const [modalLoading, setModalLoading] = useState(false);

  const openConfig = useCallback(async (file: ConfigFile) => {
    setModalLoading(true);
    setModalConfig(null);
    try {
      const res = await fetch(`/api/agents/config?key=${file.key}`);
      if (!res.ok) throw new Error("読み込み失敗");
      setModalConfig(await res.json() as ConfigContent);
    } catch {
      setModalConfig({ key: file.key, title: file.title, content: "ファイルの読み込みに失敗しました。" });
    } finally {
      setModalLoading(false);
    }
  }, []);

  const fetchStatus = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/agents/status");
      if (!res.ok) throw new Error("ステータスの取得に失敗しました");
      setData(await res.json() as StatusData);
      setLastFetched(new Date());
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void fetchStatus(); }, [fetchStatus]);
  useEffect(() => {
    const timer = setInterval(() => { void fetchStatus(); }, 30000);
    return () => clearInterval(timer);
  }, [fetchStatus]);

  const runningCount = data ? Object.values(data.current).filter((a) => a.status === "running").length : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">AI Agent Dashboard</h1>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">マルチエージェント構成のリアルタイム状況</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${runningCount > 0 ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"}`}>
              <Zap className="w-3.5 h-3.5" />
              {runningCount > 0 ? `${runningCount}件 稼働中` : "全エージェント待機中"}
            </div>
            <Button variant="ghost" size="sm" onClick={fetchStatus} loading={loading}>
              <RefreshCw className="w-4 h-4" />更新
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-10">
        {lastFetched && <p className="text-xs text-gray-400 dark:text-gray-600">最終更新: {formatRelative(lastFetched.toISOString())}</p>}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
          </div>
        )}

        <section>
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">エージェント構成 &amp; ステータス</h2>
          <div className="space-y-3">
            {HIERARCHY.map((layer) => (
              <div key={layer.id} className="flex items-start gap-4">
                <div className="w-32 shrink-0 pt-2">
                  <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-md border ${COLOR_MAP[layer.color]}`}>{layer.layer}</span>
                </div>
                <div className="flex flex-wrap gap-2 flex-1">
                  {layer.agents.map((agent) => {
                    const st = data?.current[agent.id];
                    const status = st?.status ?? "idle";
                    return (
                      <div key={agent.id} className={`flex items-start gap-2.5 px-3 py-2.5 rounded-lg border min-w-[160px] ${status === "running" ? "bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800" : status === "error" ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800" : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800"}`}>
                        <div className="mt-0.5"><StatusDot status={status as "running" | "idle" | "error"} /></div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-tight">{agent.label}</div>
                          <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{st?.task ?? agent.role}</div>
                          {st?.startedAt && status === "running" && <div className="text-xs text-green-600 dark:text-green-400 mt-0.5">{formatRelative(st.startedAt)}〜</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">設定ファイル</h2>
          <div className="space-y-5">
            <div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">共有ファイル</p>
              <div className="flex flex-wrap gap-2">
                {SHARED_FILES.map((file) => (
                  <button key={file.key} onClick={() => { void openConfig(file); }} className="flex items-center gap-2 px-3 py-2.5 rounded-lg border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors text-left">
                    <FileText className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{file.title}</span>
                  </button>
                ))}
              </div>
            </div>
            {ROLE_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {group.files.map((file) => (
                    <button key={file.key} onClick={() => { void openConfig(file); }} className="flex items-center gap-2 px-3 py-2.5 rounded-lg border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors text-left">
                      <FileText className="w-4 h-4 text-gray-400 shrink-0" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{file.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {loading && !data && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="h-24 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse" />)}
          </div>
        )}
      </main>

      {(modalConfig || modalLoading) && (
        <ConfigModal config={modalConfig} loading={modalLoading} onClose={() => { setModalConfig(null); setModalLoading(false); }} />
      )}
    </div>
  );
}
