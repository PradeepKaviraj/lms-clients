import Image from 'next/image'
import { Course } from './types'

interface CourseRowProps {
  course: Course
}

export default function CourseRow({ course }: CourseRowProps) {
  return (
    <div className="border-b last:border-b-0 border-[#E7E7E7]">
      <div
        className="
          grid
          grid-cols-[2fr_1fr_1fr_0.5fr]
          items-center
          px-4
          py-4
          min-h-[80px]
        "
      >
        {/* COURSE */}
        <div className="flex items-center gap-3">
          {course.icon && (
            <Image
              src={course.icon}
              width={40}
              height={40}
              alt={course.title}
              className="w-10 h-10 object-contain"
            />
          )}

          <span className="font-medium text-sm text-[#191919]">
            {course.title}
          </span>
        </div>

        {/* ENROLLED */}
        <div className="text-center text-[1rem] text-[#6D6D6D]">
          {course.enrolled}
        </div>

        {/* STATUS (ONLY LOGIC FIXED) */}
        <div className="text-center flex flex-col justify-center items-center gap-2 text-[1rem]">
          {course.publishedCount > 0 && (
            <span className="text-[#6D6D6D]">
              Published {course.publishedCount}
            </span>
          )}

          {course.pendingCount > 0 && (
            <span className="text-[#FF2D2D]">
              Pending {course.pendingCount}
            </span>
          )}
        </div>

        {/* EMPTY COLUMN (unchanged) */}
        <div />
      </div>
    </div>
  )
}
