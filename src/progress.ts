export type ProgressValue = {
  score?: number
  total?: number
  updatedAt?: number
  [key: string]: unknown
}

export type ProgressData = Record<string, unknown> & {
  updatedAt?: number
}

function updatedAt(value: unknown) {
  if (!value || typeof value !== 'object') return 0
  const candidate = (value as ProgressValue).updatedAt
  return typeof candidate === 'number' ? candidate : 0
}

export function mergeProgress(local: ProgressData, remote: ProgressData): ProgressData {
  const merged: ProgressData = { ...local }
  for (const [key, remoteValue] of Object.entries(remote)) {
    if (key === 'updatedAt') continue
    const localValue = local[key]
    if (localValue === undefined || updatedAt(remoteValue) >= updatedAt(localValue)) {
      merged[key] = remoteValue
    }
  }
  merged.updatedAt = Math.max(Number(local.updatedAt || 0), Number(remote.updatedAt || 0))
  return merged
}

export function progressPercentage(data: ProgressData, moduleId: string, day: number, categories: string[]) {
  const complete = categories.filter(category => data[`${moduleId}-day-${day}-${category}`]).length
  return Math.round((complete / categories.length) * 100)
}
