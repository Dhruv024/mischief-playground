// Keep this copy separate from other games hosted on the same origin.
const prefix = 'mischief-playground:v1:'
const memory = new Map()

export const store = {
  get(key, fallback) {
    if (memory.has(key)) return memory.get(key)
    try {
      return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback
    } catch {
      return fallback
    }
  },
  save(key, value) {
    try {
      localStorage.setItem(prefix + key, JSON.stringify(value))
      memory.delete(key)
    } catch {
      // Keep the current session playable when the browser blocks storage.
      memory.set(key, value)
    }
  }
}
