'use client'

import { format } from 'date-fns'
import { CalendarEvent } from './types'

type Props = {
  selectedDate: Date | null
  events: CalendarEvent[]
}

export default function SchedulePanel({
  selectedDate,
  events,
}: Props) {
  if (!selectedDate) {
    return (
      <div className="p-4 text-gray-500">
        Select a date to view schedules
      </div>
    )
  }

  const selectedDateKey = format(selectedDate, 'yyyy-MM-dd')

  const dayEvents = events.filter(
    (event) => event.date === selectedDateKey
  )

  const withOpacity = (hex: string, opacity: number) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }

  return (
    <div className="h-full p-4">
      <h3 className="font-semibold text-[#303134] text-[20px] mb-4">
        Schedules
        <p className="text-sm text-[#717579] font-normal mt-1">{format(selectedDate, 'MMMM dd, EEEE')}</p>
      </h3>

      {dayEvents.length === 0 && (
        <div className="text-gray-500 flex-1 justify-center items-center text-sm">
          No events scheduled
        </div>
      )}

      <div className='space-y-2'>

        {dayEvents.map((event) => (
          <div
            key={event.id}
            className="p-3 rounded"
            style={{ backgroundColor: withOpacity(event.color, 0.15) }}
          >
            <div
              className="font-medium text-sm"
              style={{ color: withOpacity(event.color, 0.95) }}
            >
              {event.title}
            </div>

            {event.staffName && (
              <div
                className="text-xs"
                style={{ color: withOpacity(event.color, 0.75) }}
              >
                {event.staffName}
              </div>
            )}

            {(event.startTime || event.endTime) && (
              <div
                className="text-xs mt-1"
                style={{ color: withOpacity(event.color, 0.6) }}
              >
                {event.startTime} {event.endTime && `– ${event.endTime}`}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  )
}
