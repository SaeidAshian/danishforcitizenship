export type ReviewCard = { id: string; due: number; interval: number }

export function nextReview(old: ReviewCard | undefined, correct: boolean, now = Date.now()) {
  const intervals = [1, 3, 7, 14]
  let interval = 1
  if (correct && old) {
    const index = intervals.indexOf(old.interval)
    interval = intervals[Math.min(index < 0 ? 0 : index + 1, intervals.length - 1)]
  } else if (correct) interval = 1
  return { id: old?.id || '', due: now + interval * 86400000, interval }
}
