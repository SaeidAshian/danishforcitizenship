import { describe, expect, it } from 'vitest'
import { practiceDays } from './content'
import { validateQuestionBank } from './contentValidation'
import { shuffleOptions } from './utils'
import { getFvu4VocabularyForDay } from './data/vocabulary'
import { validateExerciseQuality } from './contentQuality'

describe('FVU trin 4 Day 1 content', () => {
  it('passes question bank validation, word counts, and required fields', () => {
    expect(validateQuestionBank(practiceDays)).toEqual([])
  })

  it('shuffles answer positions instead of leaving the correct answer first', () => {
    const options = ['rigtigt', 'forkert A', 'forkert B']
    const sequence = [0.999, 0.999, 0.999]
    let index = 0
    const first = shuffleOptions(options, 0, () => sequence[index++])
    index = 0
    const second = shuffleOptions(options, 0, () => 0)
    expect(first.answer).toBe(0)
    expect(second.answer).toBe(2)
  })

  it('reports missing required fields', () => {
    const broken = structuredClone(practiceDays)
    broken[0].readingQuestions[0].prompt = ''
    expect(validateQuestionBank(broken).some(error => error.includes('Missing') && error.includes('prompt'))).toBe(true)
  })

  it('reports duplicate question IDs', () => {
    const broken = structuredClone(practiceDays)
    broken[0].readingQuestions[1].id = broken[0].readingQuestions[0].id
    expect(validateQuestionBank(broken).some(error => error.includes('Duplicate question id'))).toBe(true)
  })

  it('uses day-specific vocabulary subsets for Days 1-7', () => {
    const allIds = new Set<string>()
    for (let day = 1; day <= 7; day += 1) {
      const cards = getFvu4VocabularyForDay(day)
      expect(cards).toHaveLength(10)
      expect(new Set(cards.map(card => card.id)).size).toBe(10)
      cards.forEach(card => allIds.add(card.id))
      expect(practiceDays[day - 1].vocabulary).toHaveLength(10)
    }
    expect(allIds.size).toBe(70)
  })

  it('passes exercise quality checks on the real question bank', () => {
    const questions = practiceDays.flatMap(day => [...day.readingQuestions, ...day.technique, ...day.spelling])
    const modelAnswers = practiceDays.map(day => day.modelAnswer)
    expect(validateExerciseQuality(questions, modelAnswers)).toEqual([])
  })

  it('rejects the tilde-on-e typo and unexpected combining accents', () => {
    const content = JSON.stringify(practiceDays)
    const contentWithoutDanishEtOrEn = content.replace(/(?:ét|én)/g, '')
    expect(content).not.toMatch(/\u1EBD/)
    expect(content).not.toMatch(/[\u0300-\u036F]/)
    expect(contentWithoutDanishEtOrEn).not.toMatch(/[àáâäãçéèêëíìîïñóòôöõúùûüýÿ]/)
  })

  it('detects identical options and repeated questions', () => {
    const errors = validateExerciseQuality([
      { id:'a', prompt:'Hvad?', options:['rigtigt','rigtigt','forkert'], answer:0 },
      { id:'b', prompt:'  Hvad? ', options:['kort','mellem','langt'], answer:0 },
    ])
    expect(errors).toContain('Identical options: a')
    expect(errors).toContain('Repeated question: b')
  })

  it('detects a longest correct answer and model answers outside 120-150 words', () => {
    const errors = validateExerciseQuality([
      { id:'a', prompt:'Vælg.', options:['kort','den længste mulighed','mellem'], answer:1 },
    ], ['one two'])
    expect(errors).toContain('Correct answer is the longest option: a')
    expect(errors).toContain('Model answer 1 has 2 words')
  })
})
