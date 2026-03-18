import { useSelector } from 'react-redux'
import type { RootState } from '@/store/Store'

import RecentlyCreatedCourses from '../courses/RecentlyCreatedCourses'
import { Course } from '../courses/types'

const coursesByCollege: Record<string, Course[]> = {
  SSMRV: [
    {
      id: '1',
      title: 'UI/UX design',
      icon: '/icons/UIUXicon.svg',
      enrolled: 1,
      publishedCount: 1,
      pendingCount: 0,
    },
    {
      id: '2',
      title: 'Game design',
      icon: '/icons/GameDesignIcon.svg',
      enrolled: 2,
      publishedCount: 1,
      pendingCount: 1,
    },
    {
      id: '3',
      title: 'Digital marketing',
      icon: '/icons/DigitalMarketingIcon.svg',
      enrolled: 2,
      publishedCount: 2,
      pendingCount: 0,
    },
    {
      id: '4',
      title: '3D Animation',
      icon: '/icons/3DAnimationIcon.svg',
      enrolled: 1,
      publishedCount: 1,
      pendingCount: 0,
    },
    {
      id: '5',
      title: 'Graphic design',
      icon: '/icons/GraphicsDesignIcon.svg',
      enrolled: 1,
      publishedCount: 0,
      pendingCount: 1,
    },
  ],

  RVCE: [
    {
      id: '1',
      title: 'AI Fundamentals',
      icon: '/icons/GraphicsDesignIcon.svg',
      enrolled: 3,
      publishedCount: 2,
      pendingCount: 1,
    },
  ],

  BMS: [
    {
      id: '1',
      title: 'Web Development',
      icon: '/icons/3DAnimationIcon.svg',
      enrolled: 4,
      publishedCount: 4,
      pendingCount: 0,
    },
  ],
}

export default function DashboardMain() {
  const collegeId = useSelector(
    (state: RootState) => state.college.collegeId
  )

  const courses = coursesByCollege[collegeId] || []

  return (
    <div className="space-y-6">
      <RecentlyCreatedCourses courses={courses} />
    </div>
  )
}
