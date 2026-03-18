// components/calendar/types.ts

// Calendar views (for future, Monthly default)
export type CalendarView = 'daily' | 'weekly' | 'monthly' | 'yearly'

// Single calendar event (backend friendly)
export type CalendarEvent = {
  id: string
  title: string
  date: string        // ISO format: YYYY-MM-DD
  startTime?: string  // "09:30"
  endTime?: string    // "10:30"
  staffName?: string
  type: 'class' | 'assignment' | 'test' | 'session'
  color: string       // hex or tailwind-safe color
}

// Raw session data (from form / table / API)
export type Session = {
  id: string
  title: string
  date: string              // YYYY-MM-DD
  startTime?: string
  endTime?: string
  staffName?: string
  course?: string
  batch?: string
  description?: string
  type: 'class' | 'assignment' | 'test' | 'session'
  sessionMode?: 'Zoom' | 'Offline'
  
}
// Indian government holiday (from backend)
export type Holiday = {
  date: string        // YYYY-MM-DD
  name: string        // "Republic Day"
}
