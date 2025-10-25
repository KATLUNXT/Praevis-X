export interface AnalysisData {
  mrs_score: number
  risk_index: number
  verdict: string
  pain_points: string[]
  keywords: string[]
  reddit_posts: Array<{
    title: string
    text: string
  }>
  google_trend: number[]
  monte_carlo_points: Array<[number, number, number]>
}

export interface ClarificationResponse {
  clarification_needed: boolean
  questions: string[]
}
