'use client'

import { format } from 'date-fns'
import { useRouter } from 'next/navigation'
import { MdArrowLeft, MdArrowRight } from 'react-icons/md'

type Props = {
    currentMonth: Date
    onPrev: () => void
    onNext: () => void
}

export default function CalendarHeader({
    currentMonth,
    onPrev,
    onNext,
}: Props) {
    const router = useRouter()

    return (
        <div className="flex items-center justify-between">

            {/* LEFT — Month navigation */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onPrev}
                    className="text-xl text-[#1B48BB] font-bold px-2"
                >
                    <MdArrowLeft size={40} />
                </button>

                <h2 className="text-2xl text-[#303134] uppercase font-semibold">
                    {format(currentMonth, 'MMMM yyyy')}
                </h2>

                <button
                    onClick={onNext}
                    className="text-xl text-[#1B48BB] font-bold px-2"
                >
                    <MdArrowRight size={40} />
                </button>
            </div>

            {/* CENTER — View toggles (UI only for now) */}
            <div className="flex bg-[#EDF1FB] gap-5 rounded-2xl py-2 px-4">
                {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((view) => (
                    <button
                        key={view}
                        className={`px-4 py-1 rounded-full text-[16px]
              ${view === 'Monthly'
                                ? 'bg-[#FFFFFF] shadow font-semibold'
                                : 'text-[#717579]'
                            }`}
                    >
                        {view}
                    </button>
                ))}
            </div>

            {/* RIGHT — Create button */}
            <button
                onClick={() => router.push('/admin/calendar/sessionform')}
                className="bg-[#002582] text-[#FFFFFF] w-45 h-12 px-6 py-2 rounded-2xl text-base"
            >
                + Create
            </button>
        </div>
    )
}
