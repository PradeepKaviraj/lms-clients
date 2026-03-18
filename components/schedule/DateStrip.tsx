interface DateStripProps {
  weekStartDate: Date
  selectedDate: string
  onDateChange: (date: string) => void
}

function toISO(date: Date) {
  return date.toISOString().split('T')[0]
}

export default function DateStrip({
  weekStartDate,
  selectedDate,
  onDateChange,
}: DateStripProps) {
  const days = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date(weekStartDate)
    date.setDate(weekStartDate.getDate() + i)

    return {
      iso: toISO(date),
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
    }
  })

  return (
    <div className="flex justify-between">
      {days.map((d) => {
        const active = d.iso === selectedDate

        return (
          <button
            key={d.iso}
            onClick={() => onDateChange(d.iso)}
            className={`flex flex-col items-center overflow-hidden px-3 my-7 rounded-lg text-sm
              ${active
                ? 'bg-[#E9EEFF] text-[#002582] font-semibold'
                : 'text-gray-500'
              }`}
          >
            <span className="font-semibold text-[#303134]  text-lg">{d.date}</span>
            <span className="font-medium text-[#717579] text-[15px]">{d.day}</span>
          </button>
        )
      })}
    </div>
  )
}
