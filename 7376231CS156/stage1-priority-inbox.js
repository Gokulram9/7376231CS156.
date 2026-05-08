import fs from 'fs/promises'

const API_URL = 'http://4.224.186.213/evaluation-service/notifications'
const DEFAULT_TOP_N = 10

const PRIORITY_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

function parseTimestamp(timestamp) {
  const parsed = new Date(timestamp)
  if (!Number.isFinite(parsed.getTime())) {
    return new Date(timestamp.replace(/-/g, '/'))
  }
  return parsed
}

function getNotificationWeight(notification) {
  const type = notification.Type || notification.type || notification.category || ''
  return PRIORITY_WEIGHT[type] ?? 0
}

function compareNotifications(a, b) {
  const weightA = getNotificationWeight(a)
  const weightB = getNotificationWeight(b)

  if (weightA !== weightB) {
    return weightB - weightA
  }

  const timeA = parseTimestamp(a.Timestamp)
  const timeB = parseTimestamp(b.Timestamp)
  if (timeA.getTime() !== timeB.getTime()) {
    return timeB - timeA
  }

  return (a.ID || a.id || '').localeCompare(b.ID || b.id || '')
}

class MinHeap {
  constructor(compare) {
    this.data = []
    this.compare = compare
  }

  size() {
    return this.data.length
  }

  push(value) {
    this.data.push(value)
    this._siftUp(this.data.length - 1)
  }

  pop() {
    if (this.data.length === 0) return undefined
    const top = this.data[0]
    const last = this.data.pop()
    if (this.data.length > 0) {
      this.data[0] = last
      this._siftDown(0)
    }
    return top
  }

  peek() {
    return this.data[0]
  }

  _siftUp(index) {
    const item = this.data[index]
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)
      if (this.compare(this.data[parent], item) <= 0) break
      this.data[index] = this.data[parent]
      index = parent
    }
    this.data[index] = item
  }

  _siftDown(index) {
    const length = this.data.length
    const item = this.data[index]
    while (true) {
      let smallest = index
      const left = 2 * index + 1
      const right = 2 * index + 2
      if (left < length && this.compare(this.data[left], this.data[smallest]) < 0) {
        smallest = left
      }
      if (right < length && this.compare(this.data[right], this.data[smallest]) < 0) {
        smallest = right
      }
      if (smallest === index) break
      this.data[index] = this.data[smallest]
      index = smallest
    }
    this.data[index] = item
  }
}

function getTopNotifications(notifications, n = DEFAULT_TOP_N) {
  const unread = notifications.filter((item) => {
    if (typeof item.unread === 'boolean') return item.unread
    if (typeof item.read === 'boolean') return !item.read
    return true
  })

  const heap = new MinHeap((a, b) => {
    const cmp = compareNotifications(a, b)
    return cmp === 0 ? 0 : cmp > 0 ? 1 : -1
  })

  for (const notification of unread) {
    if (heap.size() < n) {
      heap.push(notification)
      continue
    }

    if (compareNotifications(notification, heap.peek()) > 0) {
      heap.pop()
      heap.push(notification)
    }
  }

  const result = []
  while (heap.size() > 0) {
    result.push(heap.pop())
  }

  return result.sort(compareNotifications)
}

async function fetchNotifications(token) {
  const headers = {
    Accept: 'application/json',
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(API_URL, { headers })
  if (!response.ok) {
    const message = await response.text()
    throw new Error(`Fetch failed ${response.status}: ${message}`)
  }

  return response.json()
}

async function main() {
  const topN = Number(process.argv[2] || process.env.NOTIF_TOP_N || DEFAULT_TOP_N)
  const authHeaderValue = process.env.NOTIF_API_TOKEN || process.env.NOTIF_AUTH_TOKEN || ''

  if (!authHeaderValue) {
    console.warn('WARN: No API token found. Set NOTIF_API_TOKEN or NOTIF_AUTH_TOKEN to fetch the protected route.')
  }

  const data = await fetchNotifications(authHeaderValue)
  const notifications = Array.isArray(data.notifications) ? data.notifications : data

  const topNotifications = getTopNotifications(notifications, topN)
  const output = {
    generatedAt: new Date().toISOString(),
    topN,
    count: topNotifications.length,
    notifications: topNotifications,
  }

  await fs.writeFile('top-notifications.json', JSON.stringify(output, null, 2), 'utf-8')

  console.log(`Top ${topN} notifications saved to top-notifications.json`)
  for (const item of topNotifications) {
    console.log(`- ${item.Type || item.type || 'Unknown'} | ${item.Timestamp} | ${item.message || item.Message || item.title || 'No message'}`)
  }
}

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('Usage: node stage1-priority-inbox.js [topN]')
  console.log('Set NOTIF_API_TOKEN or NOTIF_AUTH_TOKEN to authorize the request.')
  process.exit(0)
}

main().catch((error) => {
  console.error('Error:', error.message)
  process.exit(1)
})
