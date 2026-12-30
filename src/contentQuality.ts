export type QualityQuestion = {
  id: string
  prompt: string
  options: readonly string[]
  answer: number
}

export function validateExerciseQuality(questions: readonly QualityQuestion[], modelAnswers: readonly string[] = []) {
  const errors: string[] = []
  const prompts = new Set<string>()
  questions.forEach(question => {
    const normalizedPrompt = question.prompt.trim().toLowerCase().replace(/\s+/g,' ')
    if (prompts.has(normalizedPrompt)) errors.push(`Repeated question: ${question.id}`)
    prompts.add(normalizedPrompt)
    if (new Set(question.options.map(option => option.trim().toLowerCase())).size !== question.options.length) errors.push(`Identical options: ${question.id}`)
    const correct = question.options[question.answer]?.trim()
    const longest = Math.max(...question.options.map(option => option.trim().length))
    if (correct && correct.length === longest && question.options.filter(option => option.trim().length === longest).length === 1) errors.push(`Correct answer is the longest option: ${question.id}`)
  })
  modelAnswers.forEach((answer,index) => {
    const count = answer.trim() ? answer.trim().split(/\s+/).length : 0
    if (count < 120 || count > 150) errors.push(`Model answer ${index + 1} has ${count} words`)
  })
  return errors
}
