export function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

export function normalizeAnswer(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

export function checkShortAnswer(answer: string, accepted: string[]) {
  const normalized = normalizeAnswer(answer)
  return accepted.some(value => {
    const acceptedNormalized = normalizeAnswer(value)
    return normalized === acceptedNormalized || normalized.includes(acceptedNormalized)
  })
}

export type ShuffledOptions = {
  options: string[]
  originalIndices: number[]
  answer: number
}

export function shuffleOptions(
  options: readonly string[],
  correctIndex: number,
  random: () => number = Math.random,
): ShuffledOptions {
  const values = options.map((value, index) => ({ value, index }))
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[values[i], values[j]] = [values[j], values[i]]
  }
  return {
    options: values.map(item => item.value),
    originalIndices: values.map(item => item.index),
    answer: values.findIndex(item => item.index === correctIndex),
  }
}
