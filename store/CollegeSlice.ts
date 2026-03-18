import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { CalendarEvent, Holiday, Session } from '@/components/calendar/types'

type CollegeState = {
  collegeId: string
  selectedCollegeId: string
  sessions: Session[]
  calendarEvents: CalendarEvent[]
  holidays: Holiday[]
}


const SESSION_COLORS = [
  '#FF9075', // blue
  '#FFD175', // green
  '#C8FF75', // yellow
  '#F87171', // red
  '#A78BFA', // purple
  '#FB923C', // orange
  '#2DD4BF', // teal
  '#F472B6', // pink
  '#818CF8', // indigo
  '#4ADE80', // light green
]


const initialState: CollegeState = {
  collegeId: 'SSMRV',
  selectedCollegeId: 'SSMRV',
  sessions: [],
  calendarEvents: [],
  holidays: [],
}


const collegeSlice = createSlice({
  name: 'college',
  initialState,
  reducers: {
    setCollegeId(state, action: PayloadAction<string>) {
      state.collegeId = action.payload
    },

    addSession(state, action: PayloadAction<Session>) {
      const session = action.payload

      // add session without color
      state.sessions.push(session)

      // 🎨 assign random color per date and map to calendar events
      const usedColorsForDate = state.calendarEvents
        .filter((e) => e.date === session.date)
        .map((e) => e.color)

      const availableColors = SESSION_COLORS.filter(
        (color) => !usedColorsForDate.includes(color)
      )

      const colorPool =
        availableColors.length > 0 ? availableColors : SESSION_COLORS

      const assignedColor =
        colorPool[Math.floor(Math.random() * colorPool.length)]

      // map sessions → calendar events
      state.calendarEvents = state.sessions.map((s) => ({
        id: s.id,
        title: s.title,
        date: s.date,
        startTime: s.startTime,
        endTime: s.endTime,
        staffName: s.staffName,
        type: s.type,
        color:
          s.id === session.id ? assignedColor : state.calendarEvents.find((e) => e.id === s.id)?.color || SESSION_COLORS[0] ,
      }))
    }
  },
})

export const { setCollegeId, addSession } = collegeSlice.actions
export default collegeSlice.reducer
