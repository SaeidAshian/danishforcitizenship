export type WritingCorrectionRequest = { text: string; task: string; language?: 'en' }
export type WritingCorrectionResult = { correctedText: string; wordCount: number; feedback: string[] }

export interface WritingCorrectionService {
  correct(request: WritingCorrectionRequest): Promise<WritingCorrectionResult>
}

export class WritingCorrectionNotConfigured implements WritingCorrectionService {
  async correct(): Promise<WritingCorrectionResult> {
    throw new Error('AI writing correction is not configured. Use the copy-prompt button.')
  }
}
