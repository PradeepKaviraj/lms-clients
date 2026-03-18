import CourseRow from './CourseRow'
import { Course } from './types'

interface RecentlyCreatedCoursesProps {
  courses: Course[]
}

export default function RecentlyCreatedCourses({
  courses,
}: RecentlyCreatedCoursesProps) {
  return (
    <div>
      <h3 className="font-bold text-[#191919] text-xl mb-7">
        Recently Created Courses
      </h3>

      <div className="bg-[white] rounded-xl border border-[#E7E7E7] h-[445px] flex flex-col">
        <div className="bg-[#F4F6F9] rounded-t-xl border-b border-[#E7E7E7]">
          <div className="grid grid-cols-[2fr_1fr_1fr_0.5fr] px-4  py-3 text-[1rem] font-semibold text-[#191919]">
            <span>Courses</span>
            <span className="text-center">Enrolled</span>
            <span className="text-center">Status</span>
            <span className="text-center"></span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {courses.map((course) => (
            <CourseRow key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  )
}
