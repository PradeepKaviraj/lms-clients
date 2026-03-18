'use client'

import { CalendarEvent } from './types'

type Props = {
  events: CalendarEvent[]
}

export default function EventDots({ events }: Props) {
  return (
    <div className="flex gap-1 mt-1">
      {events.slice(0, 3).map((event) => (
        <span
          key={event.id}
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: event.color }}
        />
      ))}
    </div>
  )
}
