'use client'

import { useSelector } from 'react-redux'
import { RootState } from '@/store/Store'

import { useCalendar } from '../../../components/calendar/hooks/useCalendar'
import CalendarHeader from '../../../components/calendar/CalendarHeader'
import CalendarGrid from '../../../components/calendar/CalendarGrid'
import SchedulePanel from '../../../components/calendar/SchedulePanel'

export default function CalendarPage() {
  // 🔗 Redux data (college based)
  const selectedCollegeId = useSelector(
    (state: RootState) => state.college.selectedCollegeId
  )

  const events = useSelector(
    (state: RootState) => state.college.calendarEvents
  )

  const holidays = useSelector(
    (state: RootState) => state.college.holidays
  )

  // 🧠 Calendar logic
  const {
    currentMonth,
    selectedDate,
    today,
    goToPrevMonth,
    goToNextMonth,
    selectDate,
  } = useCalendar()

  // 🛑 Guard — no college selected
  if (!selectedCollegeId) {
    return (
      <div className="p-6 text-gray-500">
        Please select a college to view calendar data.
      </div>
    )
  }

 return (
  <div className="p-9 ">
    <div className="flex  rounded-2xl overflow-hidden">

      {/* LEFT — Calendar */}
      <div className="flex-1 p-6  space-y-6">

        <CalendarHeader
          currentMonth={currentMonth}
          onPrev={goToPrevMonth}
          onNext={goToNextMonth}
        />

        <CalendarGrid
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          today={today}
          events={events}
          holidays={holidays}
          onSelectDate={selectDate}
        />

      </div>

      {/* RIGHT — Schedule Panel */}
      <div className="w-75 border-l">
        <SchedulePanel
          selectedDate={selectedDate}
          events={events}
        />
      </div>

    </div>
  </div>
)

}
