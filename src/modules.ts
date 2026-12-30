import { practiceDays } from './content'
import { fvu4Vocabulary } from './data/vocabulary'
import type { PracticeDay, VocabularyCard } from './types'

export type ExamModule = {
  id: string
  name: string
  status: 'active' | 'coming-soon'
  days: PracticeDay[]
  vocabulary: VocabularyCard[]
}

export const examModules: ExamModule[] = [
  {
    id: 'fvu-trin-4',
    name: 'FVU trin 4',
    status: 'active',
    days: practiceDays,
    vocabulary: fvu4Vocabulary,
  },
  {
    id: 'pd3',
    name: 'PD3',
    status: 'coming-soon',
    days: [],
    vocabulary: [],
  },
]

export function getExamModule(id: string) {
  return examModules.find(module => module.id === id) || examModules[0]
}
