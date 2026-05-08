const STORAGE_KEY = 'stage2-viewed-notifications'

export function getStoredViewedIds() {
  if (typeof localStorage === 'undefined') {
    return new Set()
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return new Set()
    }
    const parsed = JSON.parse(stored)
    return new Set(Array.isArray(parsed) ? parsed : [])
  } catch (error) {
    console.warn('Could not read viewed notifications from local storage.', error)
    return new Set()
  }
}

export function saveStoredViewedIds(ids) {
  if (typeof localStorage === 'undefined') {
    return
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch (error) {
    console.warn('Could not save viewed notifications to local storage.', error)
  }
}
