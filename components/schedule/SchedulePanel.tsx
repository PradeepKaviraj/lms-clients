'use client'

import { useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '@/store/Store'
import DateStrip from './DateStrip'
import ScheduleCard from './ScheduleCard'
import { MdArrowLeft, MdArrowRight } from 'react-icons/md'

function toISO(date: Date) {
    return date.toISOString().split('T')[0]
}

function getMonday(date: Date) {
    const d = new Date(date)
    const day = d.getDay() || 7
    d.setDate(d.getDate() - day + 1)
    return d
}

// 🔹 Dummy backend-like data
const SCHEDULES = [
    {
        collegeId: 'SSMRV',
        date: '2026-01-24',
        title: 'Web Design',
        time: '09:00 - 10:00 AM',
        teacher: 'Mr. Sachin',
        batch: 'Batch 2',
        color: 'bg-[#374557]',
    },
    {
        collegeId: 'SSMRV',
        date: '2026-01-24',
        title: 'Interaction Design',
        time: '11:00 - 12:00 PM',
        teacher: 'Mr. Sujith',
        batch: 'Batch 1',
        color: 'bg-[#4CBC9A]',
    },
    {
        collegeId: 'SSMRV',
        date: '2026-01-24',
        title: 'Basic Programming',
        time: '02:00 - 03:00 PM',
        teacher: 'Ms. Sadhana',
        batch: 'Batch 3',
        color: 'bg-[#8800FF]',
    },
]

export default function SchedulePanel() {
    const collegeId = useSelector(
        (state: RootState) => state.college.collegeId
    )

    const today = new Date()
    const [weekStartDate, setWeekStartDate] = useState(
        getMonday(today)
    )
    const [selectedDate, setSelectedDate] = useState(toISO(today))

    const filteredSchedules = SCHEDULES.filter(
        (item) =>
            item.collegeId === collegeId &&
            item.date === selectedDate
    )

    const selectedDateLabel = new Date(selectedDate).toLocaleDateString(
        'en-US',
        {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }
    )

    const monthLabel = new Date(weekStartDate).toLocaleDateString(
        'en-US',
        { month: 'long', year: 'numeric' }
    )

    return (
        <div className="bg-white rounded-xl p-4 border border-[#E7E7E7]">
            {/* MONTH HEADER */}
            <div className="flex items-center justify-center gap-1 font-semibold mb-4">
                <button
                    onClick={() =>
                        setWeekStartDate(
                            new Date(weekStartDate.setDate(weekStartDate.getDate() - 7))
                        )
                    }
                    className='text-[#1B48BB] cursor-pointer'
                >
                    <MdArrowLeft size={40} />

                </button>

                <span className="uppercase text-xl font-semibold">{monthLabel}</span>

                <button
                    onClick={() =>
                        setWeekStartDate(
                            new Date(weekStartDate.setDate(weekStartDate.getDate() + 7))
                        )
                    }
                    className='text-[#1B48BB] text-lg cursor-pointer'
                >
                    <MdArrowRight size={40} />

                </button>
            </div>

            {/* DATE STRIP */}

            <DateStrip
                weekStartDate={weekStartDate}
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}

            />

            {/* UPCOMING HEADER */}
            <div className="flex items-center gap-5 mt-6">
                <h3 className="text-2xl text-[#374557] mb-2 font-semibold">Upcoming Schedule</h3>
                <button className="w-8 h-8 rounded-full bg-[#002582] cursor-pointer text-white text-xl">
                    +
                </button>
            </div>

            <p className="text-sm text-gray-400 mb-4">
                {selectedDateLabel}
            </p>

            {/* SCHEDULE LIST */}
            <div className="space-y-4 flex-1 flex flex-col">
                {filteredSchedules.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-6">
                        Upcoming event will be shown here
                    </p>
                ) : (
                    filteredSchedules.map((item, i) => (
                        <ScheduleCard key={i} {...item} />
                    ))
                )}
            </div>

            {/* FOOTER */}
            <div>
                <button className="w-full mt-6 bg-[#002582] text-white py-3 cursor-pointer cur rounded-lg font-medium">
                    More Schedule
                </button>
            </div>
        </div>
    )
}
