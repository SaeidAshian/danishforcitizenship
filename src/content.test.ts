import { describe, expect, it } from 'vitest'
import { practiceDays } from './content'
import { validateQuestionBank } from './contentValidation'
import { shuffleOptions } from './utils'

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
})
