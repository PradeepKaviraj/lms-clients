import Image from "next/image"
import calendarIcon from '../../public/icons/calendar.svg'
import { FaClock } from "react-icons/fa6"
import { TbUsers } from "react-icons/tb"

interface ScheduleCardProps {
    title: string
    date: string
    time: string
    teacher: string
    batch: string
    color: string
}

export default function ScheduleCard({
    title,
    date,
    time,
    teacher,
    batch,
    color,
}: ScheduleCardProps) {
    return (
        <div className="flex gap-4  items-center bg-[#FDFDFD] rounded-lg p-4">
            {/* Left color bar */}
            <div className={`w-[16.8px] h-[11.35rem] flex items-center rounded-full ${color}`} />

            <div className="flex-1 text-[#374557] text-xl">
                <h4 className="font-semibold">{title}</h4>

                {/* DATE + TIME */}
                <p className="text-sm text-[#A098AE] mt-3 flex items-center gap-4">
                    <span className="flex flex-row items-center justify-center gap-3">
                        <Image src={calendarIcon} alt="Calendar" width={16} height={16}></Image>
                        {new Date(date).toLocaleDateString('en-US', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                        })}
                    </span>

                    <span className="flex flex-row items-center justify-center gap-3"><FaClock />
                        {time}</span>
                </p>

                <div className="flex items-center justify-between mt-7">
                    <div className="flex items-center gap-2 text-lg text-gray-600">
                        <div className="w-6 h-6 bg-gray-300 rounded-full" />
                        {teacher}
                    </div>

                    <span className="bg-[#E67E22] text-white px-3 py-1 rounded-xl text-[15px] font-semibold flex flex-row items-center justify-center gap-3">
                        <TbUsers size={20} />
                        {batch}
                    </span>
                </div>
            </div>
        </div>
    )
}
