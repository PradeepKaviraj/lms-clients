// components/calendar/hooks/useCalendar.ts

import { useState } from 'react'

export function useCalendar() {
  // current visible month
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date())

  // selected date in calendar
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())

  // today (fixed reference)
  const today = new Date()

  // go to previous month
  const goToPrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    )
  }

  // go to next month
  const goToNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    )
  }

  // select a date
  const selectDate = (date: Date) => {
    setSelectedDate(date)
  }

  return {
    currentMonth,
    selectedDate,
    today,
    goToPrevMonth,
    goToNextMonth,
    selectDate,
  }
}
