export type ChoiceQuestion = {
  id: string
  moduleId: string
  category: 'reading' | 'technique' | 'spelling'
  day: number
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  tags: string[]
  prompt: string
  options: [string, string, string]
  answer: number
  explanation: string
}

export type ReadingQuestion = ChoiceQuestion & {
  kind: 'multiple' | 'short'
  accepted?: string[]
}

export type WritingPrep = {
  purpose: string
  recipient: string
  points: string[]
  structure: string[]
  example: string
  planningNotes: string
}

export type VocabularyCard = {
  id: string
  word: string
  article?: string
  english: string
  example: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export type PracticeDay = {
  id: string
  moduleId: string
  day: number
  title: string
  level: string
  textType: string
  passage: string
  readingQuestions: ReadingQuestion[]
  technique: ChoiceQuestion[]
  spelling: ChoiceQuestion[]
  prep: WritingPrep
  writingPrompt: string
  modelAnswer: string
  criteria: string[]
  vocabulary: VocabularyCard[]
}
