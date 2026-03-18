export type CourseStatus = 'Published' | 'Pending'

export interface Course {
  id: string
  title: string
  icon: string
  enrolled: number

  // counts (future backend ready)
  publishedCount: number
  pendingCount: number
}
