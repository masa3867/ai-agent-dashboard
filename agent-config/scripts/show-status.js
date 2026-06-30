#!/usr/bin/env node
/**
 * show-status.js — ターミナルにエージェントステータスを表示する
 * watch -n 2 'node scripts/show-status.js' で使う
 */

const fs = require('fs')
const path = require('path')

const STATUS_FILE = path.join(__dirname, '..', 'STATUS.json')

const RESET  = '\x1b[0m'
const BOLD   = '\x1b[1m'
const DIM    = '\x1b[2m'
const GREEN  = '\x1b[32m'
const BLUE   = '\x1b[34m'
const YELLOW = '\x1b[33m'
const RED    = '\x1b[31m'
const CYAN   = '\x1b[36m'
const WHITE  = '\x1b[37m'

function statusColor(s) {
  switch (s) {
    case 'running': return BLUE
    case 'idle':    return GREEN
    case 'error':   return RED
    default:        return DIM
  }
}

function statusIcon(s) {
  switch (s) {
    case 'running': return '⟳ '
    case 'idle':    return '● '
    case 'error':   return '✖ '
    default:        return '  '
  }
}

function elapsed(iso) {
  if (!iso) return ''
  const ms = Date.now() - new Date(iso).getTime()
  const s = Math.floor(ms / 1000)
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m${s % 60}s`
  return `${Math.floor(m / 60)}h${m % 60}m`
}

function dur(startIso, endIso) {
  if (!startIso || !endIso) return '-'
  const ms = new Date(endIso) - new Date(startIso)
  const s = Math.floor(ms / 1000)
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  return `${m}m${s % 60}s`
}

function pad(str, len) {
  const s = String(str ?? '')
  return s.length >= len ? s.slice(0, len - 1) + '…' : s + ' '.repeat(len - s.length)
}

let data
try {
  data = JSON.parse(fs.readFileSync(STATUS_FILE, 'utf8'))
} catch {
  console.log(`${RED}STATUS.json が読み込めません: ${STATUS_FILE}${RESET}`)
  process.exit(1)
}

const now = new Date().toLocaleString('ja-JP')
const updated = data.updatedAt
  ? new Date(data.updatedAt).toLocaleString('ja-JP')
  : 'なし'

console.log()
console.log(`${BOLD}${CYAN} Agent Status Dashboard${RESET}   ${DIM}更新: ${updated}  現在: ${now}${RESET}`)
console.log(`${DIM}${'─'.repeat(72)}${RESET}`)

// Header
console.log(
  `${BOLD}${WHITE}` +
  ` ${pad('エージェント', 16)} ${pad('ステータス', 10)} ${pad('タスク', 30)} ${pad('経過', 8)}` +
  RESET
)
console.log(`${DIM}${'─'.repeat(72)}${RESET}`)

// Rows — running first, then idle, then error
const agents = Object.entries(data.current || {})
const sorted = agents.sort((a, b) => {
  const order = { running: 0, error: 1, idle: 2 }
  return (order[a[1].status] ?? 9) - (order[b[1].status] ?? 9)
})

for (const [id, agent] of sorted) {
  const col = statusColor(agent.status)
  const icon = statusIcon(agent.status)
  const el = agent.status === 'running' ? elapsed(agent.startedAt) : ''
  console.log(
    ` ${col}${icon}${pad(agent.name, 14)}${RESET}` +
    ` ${col}${BOLD}${pad(agent.status, 10)}${RESET}` +
    ` ${DIM}${pad(agent.task || '-', 30)}${RESET}` +
    ` ${YELLOW}${pad(el, 8)}${RESET}`
  )
}

// History
if (data.history && data.history.length > 0) {
  console.log()
  console.log(`${DIM}${'─'.repeat(72)}${RESET}`)
  console.log(`${BOLD}${WHITE} 最近の完了タスク${RESET}`)
  console.log(`${DIM}${'─'.repeat(72)}${RESET}`)

  const recent = data.history.slice(0, 8)
  for (const h of recent) {
    const d = dur(h.startedAt, h.completedAt)
    const time = h.completedAt ? new Date(h.completedAt).toLocaleTimeString('ja-JP') : '-'
    console.log(
      ` ${GREEN}✓${RESET} ${DIM}${pad(time, 10)}${RESET}` +
      ` ${pad(h.name, 16)}` +
      ` ${DIM}${pad(h.task || '-', 28)}${RESET}` +
      ` ${YELLOW}${d}${RESET}`
    )
  }
}

console.log(`${DIM}${'─'.repeat(72)}${RESET}`)
console.log()
