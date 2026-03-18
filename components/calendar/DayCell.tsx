'use client'

import { format } from 'date-fns'
import { CalendarEvent } from './types'
import EventDots from './EventDots'

type Props = {
  date: Date
  isToday: boolean
  isSelected: boolean
  isCurrentMonth: boolean
  isSunday: boolean
  isHoliday: boolean
  events: CalendarEvent[]
  onClick: () => void
}

export default function DayCell({
  date,
  isSelected,
  isCurrentMonth,
  isSunday,
  isHoliday,
  events,
  onClick,
}: Props) {
  const showSingleEvent = events.length === 1
  const showDots = events.length > 1

  return (
    <div
      onClick={onClick}
      className={`
        h-33 min-w-43 p-3 cursor-pointer  relative
        ${!isCurrentMonth ? 'bg-[#F6F6F6] text-[#717579]' : 'bg-white text-[#303134]'}
        ${(isSunday || isHoliday) && isCurrentMonth ? 'bg-pink-50' : ''}
        ${isSelected ? 'ring-4 ring-inset ring-[#1B48BB]  rounded-2xl' : ''}
      `}
    >
      {/* Date number */}
      <div className={`text-2xl font-bold mb-2 ${isSelected ? 'text-[#1B48BB]' : ''}`}>
        {format(date, 'd')}
      </div>

      {/* Event display */}
      {showDots && <EventDots events={events} />}

      {showSingleEvent && (
        <>
          <span className="absolute left-2 top-20 bottom-3 w-1 rounded-full"
            style={{ backgroundColor: events[0].color }}></span>
          <div className="text-xs ml-1 mt-10">
            <div className="font-semibold text-gray-800 truncate">
              {events[0].title}
            </div>
            {events[0].staffName && (
              <div className="text-gray-600 truncate">
                {events[0].staffName}
              </div>
            )}
          </div>
        </>
      )}
    </div>

  )
}