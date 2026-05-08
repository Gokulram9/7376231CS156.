const BASE_URL = 'http://4.224.186.213/evaluation-service/notifications'

export async function fetchNotifications({ page = 1, limit = 20, notification_type = '', token = '' }) {
  const params = new URLSearchParams()
  params.set('page', String(page))
  params.set('limit', String(limit))
  if (notification_type) {
    params.set('notification_type', notification_type)
  }

  const url = `${BASE_URL}?${params.toString()}`
  const headers = {
    Accept: 'application/json',
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(url, { headers })
  const text = await response.text()

  if (!response.ok) {
    const message = text || response.statusText
    throw new Error(`Failed to load notifications (${response.status}): ${message}`)
  }

  let result
  try {
    result = JSON.parse(text)
  } catch (error) {
    throw new Error('Invalid JSON response from notification API.')
  }

  if (Array.isArray(result)) {
    return { items: result }
  }
  if (Array.isArray(result.notifications)) {
    return { items: result.notifications }
  }
  if (Array.isArray(result.data)) {
    return { items: result.data }
  }

  throw new Error('Unexpected response format from notification API.')
}
