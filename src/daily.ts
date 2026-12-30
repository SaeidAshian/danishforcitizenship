import type { PracticeDay } from './types'

export function selectPracticeDay(days: PracticeDay[], requested: number) {
  if (!days.length) return undefined
  return days.find(day => day.day === requested) || days[0]
}
