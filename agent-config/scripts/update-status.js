#!/usr/bin/env node
/**
 * update-status.js — エージェントステータスを STATUS.json に書き込む
 *
 * 使い方:
 *   node scripts/update-status.js start    <agentId> "<agentName>" "<taskName>"
 *   node scripts/update-status.js complete <agentId>
 *   node scripts/update-status.js error    <agentId> "<errorMessage>"
 *   node scripts/update-status.js idle     <agentId>
 *   node scripts/update-status.js reset
 */

const fs = require('fs')
const path = require('path')

const STATUS_FILE = path.join(__dirname, '..', 'STATUS.json')
const MAX_HISTORY = 30

const [, , action, agentId, agentName, task] = process.argv

function load() {
  try {
    return JSON.parse(fs.readFileSync(STATUS_FILE, 'utf8'))
  } catch {
    return { updatedAt: null, current: {}, history: [] }
  }
}

function save(data) {
  data.updatedAt = new Date().toISOString()
  fs.writeFileSync(STATUS_FILE, JSON.stringify(data, null, 2))
}

const data = load()
const now = new Date().toISOString()

switch (action) {
  case 'start': {
    data.current[agentId] = {
      name: agentName || agentId,
      status: 'running',
      task: task || null,
      startedAt: now,
    }
    break
  }

  case 'complete': {
    const prev = data.current[agentId]
    if (prev && prev.status === 'running') {
      data.history.unshift({
        agentId,
        name: prev.name,
        task: prev.task,
        status: 'completed',
        startedAt: prev.startedAt,
        completedAt: now,
      })
      if (data.history.length > MAX_HISTORY) data.history = data.history.slice(0, MAX_HISTORY)
    }
    data.current[agentId] = {
      ...( data.current[agentId] || {} ),
      name: (data.current[agentId] || {}).name || agentName || agentId,
      status: 'idle',
      task: null,
      startedAt: null,
    }
    break
  }

  case 'error': {
    const prev = data.current[agentId] || {}
    data.current[agentId] = {
      name: prev.name || agentName || agentId,
      status: 'error',
      task: agentName || prev.task || null, // 3rd arg = error message
      startedAt: prev.startedAt || now,
    }
    break
  }

  case 'idle': {
    const prev = data.current[agentId] || {}
    data.current[agentId] = {
      ...prev,
      name: prev.name || agentName || agentId,
      status: 'idle',
      task: null,
      startedAt: null,
    }
    break
  }

  case 'reset': {
    for (const id of Object.keys(data.current)) {
      data.current[id] = { ...data.current[id], status: 'idle', task: null, startedAt: null }
    }
    data.history = []
    break
  }

  default:
    console.error(`Unknown action: ${action}`)
    console.error('Usage: node update-status.js start|complete|error|idle|reset <agentId> [name] [task]')
    process.exit(1)
}

save(data)
console.log(`[status] ${action} → ${agentId}${task ? ` (${task})` : ''}`)
