export type ChoiceQuestion = {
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
}

export type PracticeDay = {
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
  vocabulary: { word: string; meaning: string }[]
}
