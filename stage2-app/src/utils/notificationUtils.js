const PRIORITY_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
}

export function parseTimestamp(timestamp) {
  if (!timestamp) {
    return new Date(0)
  }
  const parsed = new Date(timestamp)
  if (Number.isFinite(parsed.getTime())) {
    return parsed
  }
  const normalized = timestamp.replace(/-/g, '/').replace(' ', 'T')
  return new Date(normalized)
}

export function getNotificationWeight(notification) {
  const type = notification.Type || notification.type || ''
  return PRIORITY_WEIGHT[type] ?? 0
}

export function compareNotifications(a, b) {
  const weightA = getNotificationWeight(a)
  const weightB = getNotificationWeight(b)
  if (weightA !== weightB) {
    return weightB - weightA
  }

  const timeA = parseTimestamp(a.Timestamp || a.timestamp || a.timestampUtc)
  const timeB = parseTimestamp(b.Timestamp || b.timestamp || b.timestampUtc)
  if (timeA.getTime() !== timeB.getTime()) {
    return timeB - timeA
  }

  const idA = String(a.ID || a.id || '')
  const idB = String(b.ID || b.id || '')
  return idA.localeCompare(idB)
}

export function sortNotificationsByPriority(notifications) {
  return [...notifications].sort(compareNotifications)
}

export function getNotificationTitle(notification) {
  return notification.message || notification.Message || notification.title || 'Untitled notification'
}

export function formatTimestamp(timestamp) {
  const date = parseTimestamp(timestamp)
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
