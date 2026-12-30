import { describe, expect, it } from 'vitest'
import { checkShortAnswer, shuffleOptions, wordCount } from './utils'
import { selectPracticeDay } from './daily'
import { mergeProgress, progressPercentage } from './progress'
import { nextReview } from './review'
import { readJson, writeJson } from './persistence'
import type { PracticeDay } from './types'

describe('answer correction', () => {
  it('checks transparent short-answer variations', () => {
    expect(checkShortAnswer('København', ['Kobenhavn', 'København'])).toBe(true)
    expect(checkShortAnswer('Aarhus', ['København'])).toBe(false)
  })
  it('shuffles options and keeps the correct answer', () => {
    const result = shuffleOptions(['right', 'wrong A', 'wrong B'], 0, () => 0)
    expect(result.options[result.answer]).toBe('right')
  })
})

describe('daily practice selection', () => {
  const days = [{ day: 1 }, { day: 3 }] as PracticeDay[]
  it('selects a requested day and falls back to the first available day', () => {
    expect(selectPracticeDay(days, 3)?.day).toBe(3)
    expect(selectPracticeDay(days, 2)?.day).toBe(1)
    expect(selectPracticeDay([], 1)).toBeUndefined()
  })
})

describe('spaced repetition', () => {
  it('uses 1, 3, 7, 14 days and incorrect answers return in 1 day', () => {
    const now = 1000
    expect(nextReview(undefined, true, now).interval).toBe(1)
    expect(nextReview({ id: 'x', due: 0, interval: 1 }, true, now).interval).toBe(3)
    expect(nextReview({ id: 'x', due: 0, interval: 3 }, true, now).interval).toBe(7)
    expect(nextReview({ id: 'x', due: 0, interval: 7 }, true, now).interval).toBe(14)
    expect(nextReview({ id: 'x', due: 0, interval: 14 }, false, now).interval).toBe(1)
  })
})

describe('progress calculations and safe merge', () => {
  it('calculates completion percentage', () => {
    const data = {
      'fvu-trin-4-day-1-reading': { score: 5, total: 5, updatedAt: 10 },
      'fvu-trin-4-day-1-technique': { score: 8, total: 10, updatedAt: 10 },
    }
    expect(progressPercentage(data, 'fvu-trin-4', 1, ['reading', 'technique', 'spelling'])).toBe(67)
  })
  it('merges independent module keys and keeps newer values', () => {
    const local = {
      updatedAt: 100,
      'fvu-trin-4-day-1-reading': { score: 5, total: 5, updatedAt: 300 },
      'pd3-day-1-reading': { score: 2, total: 5, updatedAt: 50 },
    }
    const remote = {
      updatedAt: 200,
      'fvu-trin-4-day-1-reading': { score: 4, total: 5, updatedAt: 200 },
      'pd3-day-1-reading': { score: 4, total: 5, updatedAt: 150 },
    }
    const merged = mergeProgress(local, remote)
    expect(merged['fvu-trin-4-day-1-reading']).toEqual(local['fvu-trin-4-day-1-reading'])
    expect(merged['pd3-day-1-reading']).toEqual(remote['pd3-day-1-reading'])
    expect(merged.updatedAt).toBe(200)
  })
})

describe('local persistence and word count', () => {
  it('stores and reads JSON through a storage interface', () => {
    const values = new Map<string, string>()
    const storage = {
      getItem: (key: string) => values.get(key) || null,
      setItem: (key: string, value: string) => { values.set(key, value) },
    }
    writeJson(storage, 'draft', { text: 'Hej' })
    expect(readJson(storage, 'draft', {})).toEqual({ text: 'Hej' })
    expect(wordCount('Hej med dig')).toBe(3)
  })
})
