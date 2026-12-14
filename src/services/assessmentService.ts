import { api, isMockMode } from './api'

export type AssessmentCategory = 'assessment' | 'pretest' | 'posttest'

export interface AssessmentQuestionItem {
  id: number
  category: AssessmentCategory
  text: string
  phase: number
  dimension: string
  order: number
  is_active: boolean
}

export interface AssessmentPhaseInfo {
  phase: number
  title: string
}

export interface AssessmentQuestionsResponse {
  category: AssessmentCategory
  title: string
  description?: string
  scaleMax: number
  totalQuestions: number
  phases: AssessmentPhaseInfo[]
  questions: AssessmentQuestionItem[]
}

export interface AssessmentAnswerPayload {
  answers: Record<string | number, string | number>
  category?: AssessmentCategory
  scaleMax?: number
  userId?: string | number
  schoolCode?: string
  type?: string
}

export interface ConflictStyleDetail {
  key: string
  title: string
  label: string
  description: string
}

export interface AssessmentResultResponse {
  id?: number
  category?: AssessmentCategory
  scaleMax?: number
  score?: number
  dominantStyle?: string
  type?: string
  description?: string
  details?: {
    scores?: Record<string, number>
    rawTotals?: Record<string, number>
    maxScores?: Record<string, number>
    dominantTraits?: Array<{
      type: string
      title: string
      tagline: string
      description: string
      bgBadgeColor?: string
      iconColor?: string
      iconType?: string
    }>
    styleScores?: Record<string, number>
    dominantStyleDetails?: ConflictStyleDetail[]
    summaryTitle?: string
    summaryParagraphs?: string[]
    indicators?: Record<string, number>
  }
  message?: string
}

export interface AssessmentStatusItem {
  id: number
  dominantStyle: string | null
  completedAt: string | null
}

export interface AssessmentStatusResponse {
  assessment: AssessmentStatusItem | null
  pretest: AssessmentStatusItem | null
  posttest: AssessmentStatusItem | null
}

export const assessmentService = {
  /**
   * Endpoint: GET /assessments/questions?category=...
   */
  async getAssessments(
    category: AssessmentCategory = 'assessment',
    includeInactive = false
  ): Promise<AssessmentQuestionsResponse> {
    if (isMockMode()) {
      return {
        category,
        title: 'Assessment Skill Resolusi Konflik',
        scaleMax: category === 'assessment' ? 7 : 5,
        totalQuestions: 0,
        phases: [],
        questions: [],
      }
    }
    const params = new URLSearchParams({ category })
    if (includeInactive) {
      params.set('include_inactive', '1')
    }
    return api.get<AssessmentQuestionsResponse>(`assessments/questions?${params.toString()}`)
  },

  async createQuestion(payload: {
    category: AssessmentCategory
    text: string
    phase: number
    dimension: string
    order?: number
    is_active?: boolean
  }): Promise<{ success: boolean; data: AssessmentQuestionItem }> {
    return api.post('assessments/questions', payload)
  },

  async updateQuestion(
    id: number,
    payload: Partial<{
      category: AssessmentCategory
      text: string
      phase: number
      dimension: string
      order: number
      is_active: boolean
    }>
  ): Promise<{ success: boolean; data: AssessmentQuestionItem }> {
    return api.put(`assessments/questions/${id}`, payload)
  },

  async deleteQuestion(id: number): Promise<{ success: boolean }> {
    return api.delete(`assessments/questions/${id}`)
  },

  async updateSettings(payload: {
    category: AssessmentCategory
    scale_max: number
    title?: string
    description?: string
  }): Promise<{ success: boolean }> {
    return api.put('assessments/settings', payload)
  },

  async copyPretestToPosttest(): Promise<{ success: boolean; copied: number; message: string }> {
    return api.post('assessments/questions/copy-pretest-to-posttest', {})
  },

  async getStatus(): Promise<AssessmentStatusResponse> {
    if (isMockMode()) {
      return { assessment: null, pretest: null, posttest: null }
    }
    return api.get<AssessmentStatusResponse>('assessments/status')
  },

  /**
   * Endpoint: POST /assessments/submit
   */
  async submitAssessment(payload: AssessmentAnswerPayload): Promise<AssessmentResultResponse> {
    if (isMockMode()) {
      return {
        score: 80,
        category: payload.category || 'assessment',
        dominantStyle: 'Melankolis - Koleris',
        message: 'Assessment berhasil diproses secara lokal (Mock Mode)',
      }
    }
    return api.post<AssessmentResultResponse>('assessments/submit', payload)
  },

  /**
   * Endpoint: GET /assessments/results/:id
   */
  async getResultById(id: string | number): Promise<AssessmentResultResponse> {
    if (isMockMode()) {
      return {
        score: 80,
        dominantStyle: 'Melankolis - Koleris',
      }
    }
    return api.get<AssessmentResultResponse>(`assessments/results/${id}`)
  },
}
