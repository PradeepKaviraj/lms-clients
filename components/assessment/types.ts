export type AssessmentKind = 'assignment' | 'test'
export type AssessmentStatus = 'published' | 'draft'

export type Assignment = {
  id: string

  // college scope
  collegeId: string

  // type toggle
  kind: AssessmentKind

  // core details
  title: string              // Assignment 1 / Test 1
  topic: string              // Basics of UI
  course: string
  batch: string
  teacher: string

  // scheduling
  date: string               // YYYY-MM-DD
  duration: string           // 30 mins / 2 hrs

  // state
  status: AssessmentStatus

  // placeholders (future)
  uploadFileUrl?: string
}
