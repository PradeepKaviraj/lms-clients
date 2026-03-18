'use client'

import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    format,
    isSameMonth,
    isSameDay,
    isSunday,
} from 'date-fns'

import { CalendarEvent, Holiday } from './types'
import DayCell from './DayCell'

type Props = {
    currentMonth: Date
    selectedDate: Date | null
    today: Date
    events: CalendarEvent[]
    holidays: Holiday[]
    onSelectDate: (date: Date) => void
}

export default function CalendarGrid({
    currentMonth,
    selectedDate,
    today,
    events,
    holidays,
    onSelectDate,
}: Props) {
    const startDate = startOfWeek(startOfMonth(currentMonth), {
        weekStartsOn: 1,
    })

    const endDate = endOfWeek(endOfMonth(currentMonth), {
        weekStartsOn: 1,
    })

    const days = eachDayOfInterval({
        start: startDate,
        end: endDate,
    })

    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

    // Group days into weeks (7 days per row)
    const weeks: Date[][] = []
    for (let i = 0; i < days.length; i += 7) {
        weeks.push(days.slice(i, i + 7))
    }

    return (
        <div className="mt-6 ">
            <table className="">
                {/* Weekday header */}
                <thead>
                    <tr className="">
                        {weekDays.map((day) => (
                            <th
                                key={day}
                                className="text-center text-lg font-semibold text-[#717579] py-3"
                            >
                                {day}
                            </th>
                        ))}
                    </tr>
                </thead>

                {/* Calendar body */}
                <tbody>
                    {weeks.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                            {week.map((day: Date) => {
                                const dateKey = format(day, 'yyyy-MM-dd')

                                const dayEvents = events.filter(
                                    (event) => event.date === dateKey
                                )

                                const isHoliday = holidays.some(
                                    (holiday) => holiday.date === dateKey
                                )

                                return (
                                    <td
                                        key={dateKey}
                                        className="border border-t-0  border-gray-200 align-top"
                                    >
                                        <DayCell
                                            date={day}
                                            isToday={isSameDay(day, today)}
                                            isSelected={
                                                selectedDate ? isSameDay(day, selectedDate) : false
                                            }
                                            isCurrentMonth={isSameMonth(day, currentMonth)}
                                            isSunday={isSunday(day)}
                                            isHoliday={isHoliday}
                                            events={dayEvents}
                                            onClick={() => onSelectDate(day)}
                                        />
                                    </td>
                                )
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}