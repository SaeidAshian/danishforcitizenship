import type { PracticeDay, ReadingQuestion } from './types'
import { wordCount } from './utils'

export function validateQuestionBank(days: PracticeDay[]) {
  const errors: string[] = []
  const ids = new Map<string, string>()
  const addError = (message: string) => errors.push(message)
  const require = (value: unknown, label: string) => {
    if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
      addError(`Missing ${label}`)
    }
  }

  days.forEach(day => {
    require(day.id, `day ${day.day} id`)
    require(day.moduleId, `day ${day.day} moduleId`)
    require(day.title, `day ${day.day} title`)
    require(day.passage, `day ${day.day} passage`)
    require(day.writingPrompt, `day ${day.day} writing prompt`)
    require(day.modelAnswer, `day ${day.day} model answer`)
    const passageCount = wordCount(day.passage)
    if (passageCount < 200 || passageCount > 300) addError(`Day ${day.day} passage has ${passageCount} words; expected 200-300`)
    const modelCount = wordCount(day.modelAnswer)
    if (modelCount < 120 || modelCount > 150) addError(`Day ${day.day} model answer has ${modelCount} words; expected 120-150`)
    if (day.readingQuestions.length !== 5) addError(`Day ${day.day} reading questions: expected 5`)
    if (day.technique.length < 10) addError(`Day ${day.day} technique questions: expected at least 10`)
    if (day.spelling.length < 10) addError(`Day ${day.day} spelling questions: expected at least 10`)

    const questions = [...day.readingQuestions, ...day.technique, ...day.spelling]
    questions.forEach(question => {
      require(question.id, `question id`)
      if (question.id) {
        const previous = ids.get(question.id)
        if (previous) addError(`Duplicate question id ${question.id} (${previous}, ${question.id})`)
        else ids.set(question.id, `day ${day.day}`)
      }
      require(question.moduleId, `${question.id} moduleId`)
      require(question.category, `${question.id} category`)
      require(question.difficulty, `${question.id} difficulty`)
      require(question.prompt, `${question.id} prompt`)
      require(question.explanation, `${question.id} explanation`)
      if (!Array.isArray(question.tags) || question.tags.length === 0) addError(`${question.id} missing tags`)
      if (question.day !== day.day) addError(`${question.id} assigned to day ${question.day}; expected ${day.day}`)
      const readingQuestion = question as ReadingQuestion
      if ('kind' in question && question.kind === 'short') {
        if (!readingQuestion.accepted?.length) addError(`${question.id} short answer missing accepted variations`)
      } else {
        if (!Array.isArray(question.options) || question.options.length !== 3) addError(`${question.id} expected 3 options`)
        else question.options.forEach((option, index) => {
          if (!option.trim()) addError(`${question.id} option ${index + 1} missing`)
        })
        if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 2) {
          addError(`${question.id} invalid answer index`)
        }
      }
    })
  })
  return errors
}
