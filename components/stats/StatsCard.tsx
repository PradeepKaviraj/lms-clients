import Image from "next/image"

type CardVariant = 'batches' | 'courses' | 'teachers' | 'students'

type StatCardProps = {
  title: string
  value: string | number
  variant: CardVariant
}

const styles: Record<CardVariant, string> = {
  batches: 'bg-[#E03D34]',
  courses: 'bg-[#0062C3]',
  teachers: 'bg-[#882DAD]',
  students: 'bg-[#00BB52]',
}

const icons: Record<CardVariant, string> = {
  batches: '/icons/BatchesIcon.svg',
  courses: '/icons/CourseIcon.svg',
  teachers: '/icons/TeacherIcon.svg',
  students: '/icons/StudentIcon.svg',
}

export default function StatCard({ title, value, variant }: StatCardProps) {
  return (
    <div className={`relative w-full min-w-0 rounded-2xl p-5 h-33 md:h-45 lg:h-[214px] overflow-hidden text-white ${styles[variant]} `}>
      <div className="relative h-10  ml-1 mt-3 lg:mt-10  space-y-2 w-5 z-10">
        <h2 className="text-xl md:text-5xl font-bold">{value}</h2>
        <p className="mt-1 text-xl md:text-2xl font-bold">{title}</p>
      </div>

      <div className="absolute right-0 bottom-0 w-20  h-40 md:w-40 lg:w-50 xl:w-38 opacity-80 overflow-hidden">
        <Image
          src={icons[variant]}
          alt=""
          fill
          className="object-contain object-right-bottom"
        />
      </div>
    </div>
  )
}
